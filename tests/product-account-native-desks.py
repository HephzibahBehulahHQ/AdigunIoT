"""Run each supported native exercise with no external requests."""
from pathlib import Path
import json, os, shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
source=(root/'sites/play-return.js').read_text()
desks=source.split('const supported=new Set(`')[1].split('`.trim()')[0].split()
assert len(set(desks))==len(desks)==137
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or shutil.which('chromium'))
 page=browser.new_page(service_workers="block")
 def serve(route):
  from urllib.parse import urlparse
  file=(root/urlparse(route.request.url).path.strip('/')).resolve()
  if file.is_relative_to(root/'sites') and file.is_file():return route.fulfill(path=file)
  return route.abort()
 page.route('**/*',serve)
 errors=[]
 page.on('pageerror',lambda error:errors.append(str(error)))
 for desk in desks:
  page.goto('https://fixture.test/sites/'+desk+'/index.html')
  page.evaluate("""desk=>{
    const bridge=window.iotDeskCheckpoint;
    if(!bridge||bridge.read().desk!==desk)throw Error(desk);
    for(let i=0;i<traces.length;i++){
      index=i;restart();
      const last=choices.lastElementChild;
      last.click();
      const saved=bridge.read();
      if(saved.choice<0) throw Error(desk+' selection');
      document.getElementById('reset').click();
      bridge.restore(JSON.parse(JSON.stringify(saved)));
      if(JSON.stringify(bridge.read())!==JSON.stringify(saved))throw Error(desk+' restore');
      for(const invalid of [{desk:'foreign'},{exercise:-1},{choice:127},{trace:'stale'}]){
        let refused=false;
        try{bridge.restore({...saved,...invalid})}catch{refused=true}
        if(!refused||JSON.stringify(bridge.read())!==JSON.stringify(saved))throw Error(desk+' invalid data');
      }
      document.getElementById('check').click();
      if(!document.getElementById('result').open)throw Error(desk+' check');
      result.close();
    }
  }""",desk)
 assert not errors,errors[:3]
 print('PASS native checkpoint, validation, rollback and recalculation for',len(desks),'desks')
 browser.close()
