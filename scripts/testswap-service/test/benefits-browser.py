# Isolated headless browser, all requests intercepted; no live records.
import json, subprocess, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent.parent
ORIGIN='https://testswap-preview.invalid'
def html(lang):
    cmd="import {renderPilotPage} from './page.mjs';process.stdout.write(renderPilotPage("+json.dumps(lang)+",'https://android-app-testers.is-pro.dev'))"
    page=subprocess.check_output(['node','--input-type=module','-e',cmd],cwd=ROOT,encoding='utf-8')
    return page.replace('__PILOT_NONCE__','fixture').replace('__GUEST__','true').replace('__GUEST_HIDDEN__','').replace('__MEMBER_HIDDEN__','hidden')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',headless=True)
    page=browser.new_page(viewport={'width':1280,'height':800},reduced_motion='no-preference')
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    def route(req):
        path=urllib.parse.urlparse(req.request.url)
        if path.netloc!='testswap-preview.invalid':req.abort();return
        if path.path.startswith('/fonts/'):req.fulfill(path=ROOT/'ui'/path.path[1:],content_type='font/woff2');return
        if path.path=='/pilot':
            lang=urllib.parse.parse_qs(path.query).get('lang',['en'])[0]
            req.fulfill(status=200,content_type='text/html; charset=utf-8',body=html(lang));return
        if path.path=='/api/public-catalog':req.fulfill(json=[]);return
        req.fulfill(status=404,json={'error':'fixture_not_found'})
    page.route('**/*',route)
    page.goto(ORIGIN+'/pilot?lang=ru')
    expect(page.locator('#benefits-title')).to_have_text('Почему TestSwap?')
    expect(page.locator('[data-benefit="1"]')).to_contain_text('Без ежедневных скриншотов')
    btn=page.locator('.utilities .give')
    assert 'supportRainbow' in btn.evaluate('n=>getComputedStyle(n).animationName')
    assert 'supportPulse' in btn.evaluate('n=>getComputedStyle(n).animationName')
    page.emulate_media(reduced_motion='reduce')
    assert btn.evaluate('n=>getComputedStyle(n).animationName')=='none'
    for lang,title in [('en','Why choose TestSwap?'),('es','¿Por qué TestSwap?'),('ru','Почему TestSwap?')]:
        page.locator('#language').select_option(lang)
        expect(page.locator('#benefits-title')).to_have_text(title)
        assert page.locator('#benefits-guide').get_attribute('href')=='/guides/ai-agents?lang='+lang
        assert page.locator('#benefits-md').get_attribute('href')=='/agents.md?lang='+lang
    for width in (320,390,768,1280):
        page.set_viewport_size({'width':width,'height':860})
        page.evaluate('document.fonts.ready')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),width
        assert page.locator('#benefits').bounding_box()['y']<250
        assert btn.is_visible()
    btn.click()
    assert page.evaluate('location.hash')=='#support'
    expect(page.locator('#support')).to_be_visible()
    assert not errors,errors
    browser.close()
print('PASS localized live UI fixture, mobile widths, top placement, responsive support action, reduced motion, no JS errors')
