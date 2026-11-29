const assert = require('node:assert/strict');

const navigationStudios = [
 ['C01-004','URL Assembly Desk','url-assembly-desk',verifyAddress],
 ['C01-005','Relative Link Compass','relative-link-compass',verifyRelative],
 ['C01-006','Back and Forward Tracks','back-and-forward-tracks',verifyHistory],
];

async function verifyNavigationStudios(page, frame, name, checkStrictHUD, studios = navigationStudios) {
 const originalSize = page.viewportSize();
 const origin = new URL(page.url()).origin;
 const exact = name => ({ name, exact: typeof name === 'string' });
 const button = name => page.getByRole('button', exact(name));
 const activate = label => name === 'phone' ? button(label).tap() : button(label).press('Enter');
 const heading = name => page.getByRole('heading', exact(name)).waitFor();


 for (const [slot,title,slug,verify,category='Internet & Protocols'] of studios) {
  await page.goto(origin + '/#slot/' + slot);
  await heading(title);
  await page.getByRole('link',{name:slot.endsWith('-001')?'↗ Open preview':'↗ Open site',exact:true}).click();
  await page.waitForURL('**/sites/' + slug + '/');
  await activate('Menu');
  await page.getByRole('link',{name:'Return to '+category,exact:true}).click();
  await page.waitForURL(url=>url.hash==='#slot/' + slot);
  await heading(title);

  await page.goto(origin + '/#demo/home/play-now');
  await frame.getByRole('link',{name:title,exact:true}).click();
  await page.waitForURL('**/sites/' + slug + '/');
  for (const size of [originalSize,{width:320,height:360}]) {
   await page.setViewportSize(size);
   await checkStrictHUD();
   await activate('Help');
   await page.getByRole('dialog',{name:title}).waitFor();
   await page.keyboard.press('Escape');
   assert.equal(await button('Help').evaluate(el=>el===document.activeElement),true);
   await verify(page,activate,heading);
  }
  await page.setViewportSize(originalSize);
  await activate('Menu');
  await page.getByRole('link',{name:'Back to results',exact:true}).click();
  await page.waitForURL(url=>url.hash==='#demo/home/play-now');
  await frame.getByRole('heading',{name:/Play Now/}).waitFor();
 }
}

async function verifyAddress(page,activate,heading) {
  await activate(/^Scheme:/);
  await activate('Reset address');
  assert.equal(await page.locator('#address').textContent(),'https://docs.example/');
  await activate('Inspect');
  await heading('Adjust the address');
  await activate('Back to desk');
  const parts = [/^Scheme:/,/^Host:/,/^Path:/,/^Query:/,/^Fragment:/];
  for(const [options,connection,request,fragment,next] of [
   [[0,0,1,0,1],'https://docs.example','/guides','#setup','Next address'],
   [[0,1,2,1,0],'https://library.example','/search?q=maps','None','Next address'],
   [[1,0,1,2,2],'http://docs.example','/guides?sort=new','#index','Replay addresses'],
  ]){
   for(const [index,count] of options.entries()) {
    for(let tick=0; tick<count; tick++) await activate(parts[index]);
   }
   await activate('Inspect');
   await heading('Address matched');
   assert.equal(await page.locator('#connection').textContent(),connection);
   assert.equal(await page.locator('#request').textContent(),request);
   assert.equal(await page.locator('#fragment').textContent(),fragment);
   await activate(next);
  }
}

async function verifyRelative(page,activate,heading) {
  await activate('Open');
  await heading('Choose a file');
  await activate('Back to tree');
  await activate('install.html');
  await activate('Open');
  await heading('Try another path');
  await activate('Back to tree');
  await activate('Up');
  await activate('Reset walk');
  assert.equal(await page.locator('#folder').textContent(),'/guides/setup/');
  for(const [path,file,next] of [
   [['Up'],'guide.html','Next link'],
   [['setup/'],'notes.html','Next link'],
   [['Up','Up','media/'],'map.html','Replay links'],
  ]){
   for(const folder of path) await activate(folder);
   await activate(file);
   await activate('Open');
   await heading('File found');
   await activate(next);
  }
}

async function verifyHistory(page,activate,heading) {
  await activate('↗ Weather');
  await heading('Choose the starting page');
  await activate('Back to track');
  await activate('← Back');
  await activate('Reset track');
  assert.equal(await page.locator('.stop-list [aria-current]').textContent(),'Trails');
  for(const [steps,destination,prediction,outcome,discarded,next] of [
   [['← Back'],'Weather','It is discarded','Prediction matched','Trails','Next track'],
   [['Forward →','Forward →'],'Schedule','No entries are discarded','Track updated','Tickets','Next track'],
   [['Forward →'],'Drafts','No entries are discarded','Prediction matched','', 'Replay tracks'],
  ]){
   for(const step of steps) await activate(step);
   await activate('↗ '+destination);
   await activate(prediction);
   await heading(outcome);
   const detail = await page.locator('#detail').textContent();
   assert.ok(detail.includes(discarded || 'no forward history'));
   await activate(next);
  }
}

module.exports = verifyNavigationStudios;
