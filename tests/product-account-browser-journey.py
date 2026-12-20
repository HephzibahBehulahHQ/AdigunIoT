from pathlib import Path
from urllib.parse import urlparse
import os, shutil, json, subprocess
from playwright.sync_api import sync_playwright
base='https://adiguniot.hephzibahbehulah.com'
root=Path(__file__).resolve().parents[1]
ticket='aa'*12+'.'+'bb'*32
auth='https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adiguniot-accounts'
owner='11111111-1111-4111-8111-111111111111'
db=None
if os.environ.get('PGLITE_MODULE'):
 db=subprocess.Popen(['node','tests/product-account-lease-pg.mjs','--exercise-bridge'],cwd=root,stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
def handle(route):
 global throttle
 req=route.request
 if req.url==auth:
  d=req.post_data_json
  step=d['step']
  if step=='sign-out' or (offline and step=='guest'):return route.abort()
  if step=='begin' and throttle:
   throttle=False
   return route.fulfill(status=429,json={'error':'wait-and-retry','retryAfterSeconds':37},headers={'Access-Control-Allow-Origin':base})
  if step=='workspace':
   if not cloud:return route.fulfill(status=503,json={'error':'private-storage-unavailable'},headers={'Access-Control-Allow-Origin':base})
   assert d['tickets']['session']==ticket
   print(json.dumps({'user':int(owner[0])-1,'payload':d['payload']}),file=db.stdin,flush=True)
   data={'step':'workspace','data':json.loads(db.stdout.readline()),'ticketUpdates':{}}
  elif step=='begin':data={'step':'verify','ticketUpdates':{'challenge':ticket}}
  elif step=='verify' or d.get('tickets',{}).get('session'):
   data={'step':'signed-in','userId':owner,'serverNow':10000,'expiresAt':90000,'remainingMs':80000}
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
 for width,height in [(1280,750),(320,568),(568,320)]:
  offline=False
  throttle=width==320
  cloud=db is not None and width==320
  ctx=browser.new_context(viewport={'width':width,'height':height},service_workers='block')
  ctx.route('**/*',handle)
  page=ctx.new_page()
  page.set_default_timeout(7000)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  owner='11111111-1111-4111-8111-111111111111'
  page.goto(base+'/#studio',wait_until='domcontentloaded')
  native=page.frame_locator('#native-tool')
  selected=lambda:native.locator('.choices [aria-pressed=true]').count()
  native.locator('.choices button').first.click()
  page.on('dialog',lambda d:d.accept(d.default_value+' renamed') if d.type=='prompt' else d.accept())
  projects=page.get_by_role('button',name='Projects',exact=True)
  dialog=page.locator('#iot-projects')
  def open_projects():
   projects.click()
   dialog.wait_for(state='visible')
   assert dialog.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
   assert page.locator('.studio-bar').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  def close_projects():
   dialog.get_by_role('button',name='Close').click()
  open_projects()
  assert not dialog.get_by_text('Save in this browser',exact=True).count()
  page.evaluate('()=>Object.defineProperty(window,"showSaveFilePicker",{configurable:true,value:undefined})')
  close_projects()
  open_projects()
  with page.expect_download() as downloaded:
   dialog.get_by_text('Download a copy').click()
  raw=downloaded.value.path().read_bytes()
  assert json.loads(raw)['checkpoint']['choice']==0
  close_projects()
  page.locator('#account-status').click()
  panel=page.locator('#account-availability')
  panel.get_by_role('button',name='Sign in',exact=True).click()
  panel.locator('[type=email]').fill('fixture@example.test')
  panel.locator('[type=password]').fill('synthetic only')
  if width==1280:panel.get_by_role('checkbox').check()
  panel.get_by_role('button',name='Show password').click()
  assert panel.locator('[autocomplete=current-password]').get_attribute('type')=='text'
  panel.get_by_role('button',name='Hide password').click()
  if throttle:
   panel.locator('[type=password]').press('Enter')
   panel.get_by_text('Try again in 37 s.',exact=True).wait_for()
  panel.locator('[type=password]').press('Enter')
  panel.locator('[autocomplete=one-time-code]').wait_for()
  if width==320:
   panel.locator('[autocomplete=one-time-code]').press('Escape')
   panel.wait_for(state='hidden')
   page.locator('#account-status').click()
   panel.locator('[autocomplete=one-time-code]').wait_for()

  panel.locator('[autocomplete=one-time-code]').fill('123456')
  panel.locator('[autocomplete=one-time-code]').press('Enter')
  panel.wait_for(state='hidden')
  page.wait_for_selector('#account-status .signed-in',state='attached')
  native.locator('.choices button').first.wait_for()
  projects.wait_for()
  assert selected()==int(width==1280), (width,selected())
  native.locator('.choices button').last.click()
  open_projects()
  dialog.get_by_label('Project name').fill('A private exercise')
  dialog.get_by_text('Save in this browser',exact=True).click()
  dialog.get_by_text('Saved in this browser.',exact=True).wait_for()
  first=dialog.locator('section').filter(has_text='A private exercise')
  first.get_by_text('Rename',exact=True).click()
  dialog.get_by_text('A private exercise renamed',exact=True).wait_for()
  assert dialog.get_by_label('Project name').input_value()=='A private exercise renamed'
  dialog.get_by_label('Project name').fill('Extra copy')
  dialog.get_by_text('Save as a separate copy',exact=True).click()
  extra=dialog.locator('section').filter(has_text='Extra copy')
  extra.get_by_text('Delete',exact=True).click()
  extra.wait_for(state='detached')
  assert first.count()==1
  cloud_row=dialog.locator('section').filter(has_text='Remote A')
  if cloud:
   dialog.get_by_label('Project name').fill('Remote A')
   dialog.get_by_text('Save new cloud copy',exact=True).click()
   cloud_row.wait_for()
   dialog.get_by_label('Project name').fill('Remote A revised')
   cloud_row.get_by_text('Update',exact=True).click()
   dialog.get_by_text('Remote A revised',exact=True).wait_for()
   cloud_row.get_by_text('Rename',exact=True).click()
   dialog.get_by_text('Remote A revised renamed',exact=True).wait_for()
   assert dialog.get_by_label('Project name').input_value()=='Remote A revised renamed'
   assert dialog.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  close_projects()
  def show_profile(expected):
   page.locator('#account-status').click()
   panel.get_by_role('button',name='Profile',exact=True).click()
   display=panel.get_by_label('Display name')
   assert display.input_value()==expected
   return display
  if cloud:
   show_profile('').fill('First owner')
   panel.get_by_text('Save name',exact=True).click()
   panel.get_by_text('Profile saved.',exact=True).wait_for()
   panel.get_by_text('Back',exact=True).click()
   panel.get_by_text('My projects',exact=True).click()
   dialog.wait_for(state='visible')
   close_projects()
  for control in [page.locator('#native-tool'),native.locator('#reset'),native.locator('#check')]:
   bounds=control.bounding_box()
   assert bounds and bounds['x']>=0 and bounds['x']+bounds['width']<=width+1 and bounds['y']>=0 and bounds['y']+bounds['height']<=height+1,bounds
  native.locator('#reset').click()
  assert selected()==0
  open_projects()
  dialog.locator('section').filter(has_text='A private exercise').get_by_role('button',name='Open',exact=True).click()
  dialog.wait_for(state='hidden')
  assert native.locator('.choices button').last.get_attribute('aria-pressed')=='true'
  open_projects()
  assert dialog.get_by_label('Project name').input_value()=='A private exercise renamed'
  close_projects()
  with page.expect_popup() as popup:
   other=page.evaluate("()=>{window.open('/#studio','peer');return true}")
  peer=popup.value
  assert peer!=page
  peer.wait_for_selector('#account-status .signed-in',state='attached',timeout=8000)
  page.bring_to_front()
  offline=True
  page.locator('#account-status').click()
  panel.get_by_role('button',name='Sign out').click()
  page.get_by_text('Server sign-out could not be confirmed.',exact=False).wait_for()
  peer.wait_for_selector('#account-status .signed-in',state='detached',timeout=8000)
  peer.reload(wait_until='domcontentloaded')
  assert peer.evaluate('sessionStorage.getItem("adiguniot.account.session.v2")')==None
  assert page.locator("#studio-account-access").evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  offline=False
  owner='22222222-2222-4222-8222-222222222222'
  locked=page.locator('#studio-account-access')
  locked.get_by_role('button',name='Sign in',exact=True).click()
  locked.locator('[type=email]').fill('second@example.test')
  locked.locator('[type=password]').fill('synthetic only')
  locked.locator('[type=password]').press('Enter')
  locked.locator('[autocomplete=one-time-code]').fill('123456')
  locked.locator('[autocomplete=one-time-code]').press('Enter')
  locked.wait_for(state='hidden')
  if cloud:
   show_profile('' if owner[0]=='2' else 'First owner').press('Escape')
   panel.wait_for(state='hidden')
  open_projects()
  dialog.locator('h3').first.wait_for()
  if cloud:
   dialog.get_by_text('Cloud exercises for this desk').wait_for()
   assert not cloud_row.count()
  assert selected()==0
  assert 'A private exercise' not in dialog.inner_text()
  dialog.locator('[type=file]').set_input_files({'name':'test.iot.json','mimeType':'application/json','buffer':raw})
  dialog.wait_for(state='hidden')
  assert native.locator('.choices button').first.get_attribute('aria-pressed')=='true'
  page.evaluate("""()=>Object.defineProperty(window,"showSaveFilePicker",{configurable:true,value:async()=>({createWritable:async()=>({
    write:async text=>{window.written=JSON.parse(text)},close:async()=>{window.closedWrite=true}
  })})})""")
  open_projects()
  dialog.get_by_label('Project name').fill('B desktop')
  dialog.get_by_text('Save on this device…',exact=True).click()
  dialog.get_by_text('Saved to file.',exact=True).wait_for()
  assert page.evaluate('window.closedWrite && window.written.name==="B desktop" && window.written.checkpoint.choice===0')
  page.evaluate("""()=>Object.defineProperty(window,'showSaveFilePicker',{configurable:true,value:async()=>{window.cancelled=true; throw new DOMException('Cancel','AbortError')}})""")
  dialog.get_by_text('Save on this device…',exact=True).click()
  page.wait_for_function('window.cancelled === true')
  assert 'Saved to file.' not in dialog.inner_text()
  close_projects()
  page.locator('#account-status').click()
  panel.get_by_role('button',name='Sign out').click()
  locked.get_by_text('Server sign-out could not be confirmed.',exact=False).wait_for()
  owner='11111111-1111-4111-8111-111111111111'
  locked.get_by_role('button',name='Sign in',exact=True).click()
  locked.locator('[type=email]').fill('fixture@example.test')
  locked.locator('[type=password]').fill('synthetic only')
  locked.locator('[type=password]').press('Enter')
  locked.locator('[autocomplete=one-time-code]').fill('123456')
  locked.locator('[autocomplete=one-time-code]').press('Enter')
  locked.wait_for(state='hidden')
  if cloud:
   show_profile('' if owner[0]=='2' else 'First owner').press('Escape')
   panel.wait_for(state='hidden')
  open_projects()
  dialog.get_by_text('A private exercise renamed',exact=True).wait_for()
  assert 'B desktop' not in dialog.inner_text()
  if cloud:
   cloud_row.get_by_text('Open',exact=True).click()
   dialog.wait_for(state='hidden')
   assert native.locator('.choices button').last.get_attribute('aria-pressed')=='true'
   open_projects()
   cloud_row.get_by_text('Delete',exact=True).click()
   cloud_row.wait_for(state='detached')
   print('PASS PostgreSQL cloud create/update/list/reopen/delete and profile isolation')
  dialog.locator('section').filter(has_text='A private exercise').get_by_role('button',name='Delete',exact=True).click()
  dialog.get_by_text('A private exercise renamed',exact=True).wait_for(state='detached')
  assert not errors,errors
  print('PASS',width,'keyboard OTP, A/B/A ownership, guest consent, named save/rename/copy/open/delete, file picker, cancellation, offline peer logout')
  ctx.close()
 browser.close()
if db:
 db.stdin.close()
 assert db.wait(timeout=10)==0
