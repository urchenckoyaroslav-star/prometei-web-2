# Local browser fixture; never loads the live website or uses real data.
import json, subprocess, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent.parent
ORIGIN='http://testswap-preview.invalid'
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
    errors=[]; submitted=[]; state={'guest':True}
    def route(req):
        path=urllib.parse.urlparse(req.request.url)
        if path.netloc!='testswap-preview.invalid':req.abort();return
        if path.path=='/pilot':
            lang=urllib.parse.parse_qs(path.query).get('lang',['en'])[0]
            req.fulfill(status=200,content_type='text/html; charset=utf-8',body=html(lang,state['guest']));return
        if path.path=='/api/public-catalog':req.fulfill(json=PUBLIC);return
        if path.path=='/api/workspace':req.fulfill(json={'user':ME,'apps':[],'requests':[],'own':[OWN],'tests':[]});return
        if path.path=='/api/workspace/version':req.fulfill(json={'version':'fixture'});return
        if path.path=='/api/apps/'+APP1 and req.request.method=='PATCH':
            payload=req.request.post_data_json;submitted.append(payload);OWN['catalog_public']=payload['catalog_public'];req.fulfill(json=OWN);return
        if path.path=='/auth/prometei':req.fulfill(body='<h1>Mock sign in</h1>',content_type='text/html');return
        req.fulfill(status=404,json={'error':'fixture_not_found'})
    page=browser.new_page(viewport={'width':1280,'height':800})
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.route('**/*',route)
    page.goto(ORIGIN+'/pilot?lang=ru')
    expect(page.locator('#guest-catalog-list article')).to_have_count(2)
    expect(page.locator('#guest-catalog-title')).to_have_text('Открытый каталог тестов')
    assert page.locator('#market').is_hidden()
    page.locator('#guest-search').fill('Eco')
    expect(page.locator('#guest-catalog-list article')).to_have_count(1)
    expect(page.locator('#guest-catalog-list h3')).to_have_text('Eco Trail')
    page.locator('#guest-search').fill('')
    page.locator('#durations [data-days="7"]').click()
    expect(page.locator('#guest-catalog-list article')).to_have_count(1)
    expect(page.locator('#guest-catalog-list h3')).to_have_text('Eco Trail')
    page.locator('#durations [data-days="0"]').click()
    expect(page.locator('#guest-catalog-list article')).to_have_count(2)
    page.locator('#language').select_option('es')
    expect(page.locator('#guest-catalog-title')).to_have_text('Catálogo público de pruebas')
    expect(page.locator('#growth-guide-links a').first).to_contain_text('12 testers durante 14 días')
    assert '?lang=es' in page.locator('#growth-guide-links a').first.get_attribute('href')
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+2'), 'mobile overflow'
    page.locator('#guest-catalog-list article').first.locator('a').click()
    expect(page.get_by_role('heading',name='Mock sign in')).to_be_visible()
    assert json.loads(page.evaluate("sessionStorage.getItem('testswap.return')"))['card']==APP1
    state['guest']=False
    page.goto(ORIGIN+'/pilot?lang=en&screen=mine')
    expect(page.locator('#my-apps article')).to_have_count(1)
    expect(page.locator('#guest')).to_be_hidden()
    page.locator('#my-apps article').first.get_by_role('button',name='Manage · Cosmic Garden').click()
    page.get_by_role('button',name='Edit',exact=True).click()
    expect(page.locator('input[name=catalog_public]')).not_to_be_checked()
    page.locator('input[name=catalog_public]').check()
    page.locator('#publish-submit').click()
    expect(page.locator('#my-apps article')).to_have_count(1)
    assert submitted and submitted[-1]['catalog_public'] is True,submitted
    page.locator('#my-apps article').first.get_by_role('button',name='Manage · Cosmic Garden').click()
    page.get_by_role('button',name='Edit',exact=True).click()
    expect(page.locator('input[name=catalog_public]')).to_be_checked()
    page.locator('input[name=catalog_public]').uncheck()
    page.locator('#publish-submit').click()
    expect(page.locator('#my-apps article')).to_have_count(1)
    assert submitted[-1]['catalog_public'] is False
    assert not errors,errors
    browser.close()
print('PASS: isolated headless Edge guest catalog, RU/ES, search, duration, mobile viewport, login return, member catalog opt-in and opt-out.')
