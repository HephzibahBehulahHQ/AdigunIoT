from pathlib import Path
from urllib.parse import urlparse
import os, shutil
from playwright.sync_api import sync_playwright
base='https://adiguniot.hephzibahbehulah.com'
root=Path(__file__).resolve().parents[1]
ticket='aa'*12+'.'+'bb'*32
auth='https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adiguniot-accounts'
def handle(route):
 req=route.request
 if req.url==auth:
  d=req.post_data_json
  step=d['step']
  if step=='sign-out':return route.abort()
  if step=='begin':data={'step':'verify','ticketUpdates':{'challenge':ticket}}
  elif step=='verify' or d.get('tickets',{}).get('session'):
   data={'step':'signed-in','userId':'11111111-1111-4111-8111-111111111111','serverNow':10000,'expiresAt':90000,'remainingMs':80000}
   if step=='verify':data['ticketUpdates']={'challenge':None,'session':ticket}
  else:data={'step':'guest','remainingMs':240000}
  return route.fulfill(json=data,headers={'Access-Control-Allow-Origin':base})
 if req.url.startswith(base+'/'):
  f=(root/(urlparse(req.url).path.strip('/') or 'index.html')).resolve()
  if f.is_dir():f=f/'index.html'
  if f.is_relative_to(root) and f.is_file():return route.fulfill(path=f)
 return route.abort()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or shutil.which('chromium'))
 for width in [1280,320]:
  ctx=browser.new_context(viewport={'width':width,'height':750},service_workers='block')
  ctx.route('**/*',handle)
  page=ctx.new_page()
  page.set_default_timeout(7000)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto(base+'/#studio',wait_until='domcontentloaded')
  page.locator('#account-status').click()
  panel=page.locator('#account-availability')
  panel.get_by_role('button',name='Sign in',exact=True).click()
  panel.locator('[type=email]').fill('fixture@example.test')
  panel.locator('[type=password]').fill('synthetic only')
  panel.locator('[type=password]').press('Enter')
  panel.locator('[autocomplete=one-time-code]').fill('123456')
  panel.locator('[autocomplete=one-time-code]').press('Enter')
  panel.wait_for(state='hidden')
  page.wait_for_selector('#account-status .signed-in',state='attached')
  with page.expect_popup() as popup:
   other=page.evaluate("()=>{window.open('/#studio','peer');return true}")
  peer=popup.value
  assert peer!=page
  peer.wait_for_selector('#account-status .signed-in',state='attached',timeout=8000)
  page.bring_to_front()
  page.locator('#account-status').click()
  panel.get_by_role('button',name='Sign out').click()
  page.get_by_text('Server sign-out could not be confirmed.',exact=False).wait_for()
  peer.wait_for_selector('#account-status .signed-in',state='detached',timeout=8000)
  peer.reload(wait_until='domcontentloaded')
  assert peer.evaluate('sessionStorage.getItem("adiguniot.account.session.v2")')==None
  assert page.locator("#studio-account-access").evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  assert not errors,errors
  print('PASS',width,'keyboard OTP, duplicate tab, offline signout, no ticket restored')
  ctx.close()
 browser.close()
