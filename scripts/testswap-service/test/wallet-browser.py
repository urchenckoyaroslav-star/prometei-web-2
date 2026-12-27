# Local browser fixture; never loads the live website or uses real data.
import json, subprocess, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent.parent
ORIGIN='https://testswap-preview.invalid'
def html(lang,guest):
    cmd="import {renderPilotPage} from './page.mjs';process.stdout.write(renderPilotPage("+json.dumps(lang)+",'https://android-app-testers.is-pro.dev'))"
    page=subprocess.check_output(['node','--input-type=module','-e',cmd],cwd=ROOT,encoding='utf-8')
    return page.replace('__PILOT_NONCE__','fixture').replace('__GUEST__','true' if guest else 'false').replace('__GUEST_HIDDEN__','' if guest else 'hidden').replace('__MEMBER_HIDDEN__','hidden' if guest else '')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',headless=True)
    errors=[]
    def route(req):
        path=urllib.parse.urlparse(req.request.url)
        if path.netloc!='testswap-preview.invalid':req.abort();return
        if path.path.startswith('/fonts/'):
            req.fulfill(path=ROOT/'ui'/path.path[1:],content_type='font/woff2');return
        if path.path=='/pilot':
            lang=urllib.parse.parse_qs(path.query).get('lang',['en'])[0]
            req.fulfill(status=200,content_type='text/html; charset=utf-8',body=html(lang,True));return
        if path.path=='/api/public-catalog':req.fulfill(json=[]);return
        req.fulfill(status=404,json={'error':'fixture_not_found'})
    page=browser.new_page(viewport={'width':1280,'height':800})
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.route('**/*',route)

    import cv2, numpy as np
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>window.copied=x}})")
    page.set_default_timeout(3000)
    page.goto(ORIGIN+'/pilot?lang=ru#support')
    page.evaluate('document.fonts.ready')
    wallets=json.loads((ROOT/'ui/wallets.json').read_text(encoding='utf8'))
    page.locator('#paypal-copy').click()
    assert page.evaluate('window.copied')=='yuryar38@gmail.com'
    for width in (390,320,768,1280):
        page.set_viewport_size(dict(width=width,height=860))
        for idx,item in enumerate(wallets):
            page.locator('#coin-picker button').nth(idx).click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(idx,width)
            page.locator('#donation-copy').click()
            assert page.evaluate('window.copied')==item['address']
            expect(page.locator('#donation-feedback')).to_contain_text(item['network'])
            if width==390:
                page.locator('#coin-zoom').click()
                expect(page.locator('#coin-dialog code')).to_have_text(item['address'])
                buf=page.locator('#coin-dialog img').screenshot()
                qr=cv2.imdecode(np.frombuffer(buf,dtype=np.uint8),cv2.IMREAD_COLOR)
                assert cv2.QRCodeDetector().detectAndDecode(qr)[0]==item['address'],idx
                page.keyboard.press('Escape')
    page.locator('#coin-next').click()
    expect(page.locator('#coin-network')).to_have_text('TRON (TRC20)')
    page.keyboard.press('ArrowLeft')
    expect(page.locator('#coin-network')).to_have_text('Dogecoin')
    page.locator('#theme').click()
    page.locator('#language').select_option('es')
    expect(page.locator('#coin-copy-label')).to_have_text('Copiar dirección')
    assert not errors,errors
    browser.close()
print('PASS: QR scans and address copies, 4 widths, theme, language, wrap, keys')
