# Local browser fixture; never loads the live website or uses real data.
import json, subprocess, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent.parent
ORIGIN='https://testswap-preview.invalid'
APP1='cb39852f-380c-4111-bffb-3cf024db3e98'
APP2='0bd5d604-cd7d-4e47-9fc2-5c302b257500'
USER='2a98f41c-f01b-4a7d-ac00-7773a20d6382'
BASE={'kind':'closed','category':'games','lang':'en','target':20,'assigned_count':3}
PUBLIC=[dict(BASE,id=APP1,name='Cosmic Garden',duration_days=14),dict(BASE,id=APP2,name='Eco Trail',duration_days=7)]
OWN=dict(PUBLIC[0],owner=USER,description='Fixture test description',group_url='https://groups.google.com/g/fixture',opt_url='https://play.google.com/apps/testing/com.fixture.game',play_url='https://play.google.com/store/apps/details?id=com.fixture.game',active=True,catalog_public=False)
ME={'id':USER,'display_name':'Fixture developer','prometei_contact':'0x'+'a'*64,'contact_catalog_visible':False,'contact_verified':True}
def html(lang,guest):
    cmd="import {renderPilotPage} from './page.mjs';process.stdout.write(renderPilotPage("+json.dumps(lang)+",'https://android-app-testers.is-pro.dev'))"
    page=subprocess.check_output(['node','--input-type=module','-e',cmd],cwd=ROOT,encoding='utf-8')
    return page.replace('__PILOT_NONCE__','fixture').replace('__GUEST__','true' if guest else 'false').replace('__GUEST_HIDDEN__','' if guest else 'hidden').replace('__MEMBER_HIDDEN__','hidden' if guest else '')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',headless=True)
    errors=[]; submitted=[]; state={'guest':False}
    leg=dict(OWN,tester=USER,tester_name='Demo Tester',owner=APP2,notes=[],joined_at=None,left_at=None,proof_state='needed',request_id=APP2)
    photo=[]
    def route(req):
        path=urllib.parse.urlparse(req.request.url)
        if path.netloc!='testswap-preview.invalid':req.abort();return
        if path.path.startswith('/fonts/'):
            req.fulfill(path=ROOT/'ui'/path.path[1:],content_type='font/woff2');return
        if path.path=='/pilot':
            lang=urllib.parse.parse_qs(path.query).get('lang',['en'])[0]
            req.fulfill(status=200,content_type='text/html; charset=utf-8',body=html(lang,state['guest']));return
        if path.path=='/api/public-catalog':req.fulfill(json=PUBLIC);return
        if path.path.endswith('/installation'):
            if req.request.method=='PUT':
                photo.append(req.request.post_data_buffer)
                leg.update(proof_state='pending',proof_channel='chat',proof_revision=APP1,proof_sent='2026-12-27T09:00:00Z',joined_at='2026-12-27T09:00:00Z')
                req.fulfill(json={'state':'pending'});return
            req.fulfill(body=photo[0],content_type='image/jpeg');return
        if path.path.endswith('/review'):
            assert req.request.post_data_json['confirmed']
            leg.update(proof_state='approved',proof_reviewed='2026-12-27T10:30:00Z')
            req.fulfill(json={'state':'approved'});return
        if path.path=='/api/swap-chat':
            req.fulfill(json={'user':ME['id'],'rooms':[{'id':APP2,'partner':'Demo Tester','title':'Cosmic Garden','tests':[]}]});return
        if path.path=='/api/swap-chat/'+APP2:
            req.fulfill(json={'user':ME['id'],'messages':[dict(seq=1,body='Cosmic Garden',proof_test=APP1,sent='2026-12-27T09:00:00Z')]});return
        if path.path=='/api/workspace':req.fulfill(json={'user':ME,'apps':[dict(PUBLIC[1],tasks='Test the route',description='Test app',instant_volunteers=True)],'requests':[],'own':[OWN],'tests':[leg]});return
        if path.path=='/api/workspace/version':req.fulfill(json={'version':'fixture'});return
        if path.path=='/api/apps/'+APP1 and req.request.method=='PATCH':
            payload=req.request.post_data_json;submitted.append(payload);OWN['catalog_public']=payload['catalog_public'];req.fulfill(json=OWN);return
        if path.path=='/auth/prometei':req.fulfill(body='<h1>Mock sign in</h1>',content_type='text/html');return
        req.fulfill(status=404,json={'error':'fixture_not_found'})
    page=browser.new_page(viewport={'width':1280,'height':800})
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.route('**/*',route)

    page.set_default_timeout(3500)
    page.set_viewport_size({'width':390,'height':844})
    page.set_content('<body style="background:#1c2351;color:#adeade;font:22px system-ui;text-align:center;padding-top:80px">DEMO<br>Cosmic Garden</body>')
    file=page.screenshot()
    page.goto(ORIGIN+'/pilot?screen=tests&lang=ru')
    page.get_by_text('Отправить в чат TestSwap',exact=True).click()
    page.locator('dialog input[type=file]').set_input_files({'name':'demo.png','mimeType':'image/png','buffer':file})
    page.get_by_text('Отправить скриншот',exact=True).click()
    expect(page.locator('.proof')).to_contain_text('На проверке')
    ME['id']=APP2
    page.goto(ORIGIN+'/pilot?lang=ru&screen=browse#install-'+APP1)
    expect(page.locator('.proof')).to_be_visible()
    page.locator('#tests .proof-queue button').click()
    check=page.locator('.proof input')
    expect(check).to_be_disabled()
    page.get_by_text('Показать скриншот').click()
    expect(check).to_be_enabled()
    expect(page.locator('.proof .primary')).to_be_disabled()
    check.check()
    page.locator('.proof').scroll_into_view_if_needed()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    expect(page.locator('.proof .primary')).to_be_enabled()
    page.locator('.proof .primary').click()
    expect(page.locator('.proof')).to_contain_text('Владелец подтвердил')
    page.locator('button[data-room]').first.click()
    expect(page.locator('#prometei-web .msg button').first).to_contain_text('Cosmic Garden')
    page.locator('#prometei-web .msg button').first.click()
    expect(page.locator('.proof')).to_be_visible()
    assert not errors,errors
    browser.close()
print('PASS local tester upload, owner preview and mandatory checkbox, approval, chat navigation')
