const assert = require('node:assert/strict');

module.exports = [
 ['C01-007','Resource Waterfall','resource-waterfall',verifyWaterfall],
 ['C01-008','Bookmark Trail','bookmark-trail',verifyBookmark],
 ['C01-009','Address Encoding Desk','address-encoding-desk',verifyEncoding],
 ['C01-010','Request Scope Board','request-scope-board',verifyScope],
];

async function verifyWaterfall(page,activate,heading) {
  await activate('Run');
  await heading('Try a faster queue');
  await activate('Back to queue');
  await activate(/^Photo,/);
  await activate(/^Text,/);
  await activate('Reset order');
  assert.equal(await page.locator('#timing').textContent(),'Usable at 7 ticks');
  for(const [first,second,ready,next] of [
   [/^Photo,/,/^Text,/,4,'Next page'],
   [/^Banner,/,/^Data,/,6,'Next page'],
   [/^Backdrop,/,/^Controls,/,7,'Replay pages'],
  ]){
   await activate(first);
   await activate(second);
   assert.equal(await page.locator('#timing').textContent(),'Usable at '+ready+' ticks');
   await activate('Run');
   await heading('Page ready on time');
   await activate(next);
  }
}

async function verifyBookmark(page,activate,heading) {
  await activate('session=s1');
  await activate('Save');
  await activate('Reopen');
  await heading('Session expired');
  await activate('Back to trail');
  await page.getByRole('button',{name:'Save',exact:true}).waitFor();
  await activate('Reset bookmark');
  assert.match(await page.locator('#address').textContent(),/\/photos$/);
  for(const [parts,suffix,next] of [
   [['subject=moon'],'/photos?subject=moon','Next bookmark'],
   [['#setup'],'/guide#setup','Next bookmark'],
   [['layer=rain','#legend'],'/maps?layer=rain#legend','Replay bookmarks'],
  ]){
   for(const part of parts) await activate(part);
   await activate('Save');
   assert.ok((await page.locator('#address').textContent()).endsWith(suffix));
   await activate('Reopen');
   await heading('Bookmark restored');
   await activate(next);
  }
}

async function verifyEncoding(page,activate,heading) {
  await activate('Send');
  await heading('Choose an encoding');
  await activate('Back to choices');
  await activate('rock & roll');
  await activate('Send');
  await heading('Value changed');
  await activate('Back to choices');
  await activate('Reset choice');
  assert.equal(await page.locator('#address').textContent(),'/search?q=');
  for(const [encoded,decoded,next] of [
   ['rock+%26+roll','rock & roll','Next value'],
   ['field%20notes','field notes','Next value'],
   ['C%2B%2B','C++','Replay values'],
  ]){
   await activate(encoded);
   await activate('Send');
   await heading('Value delivered');
   assert.ok((await page.locator('#result-detail').textContent()).includes(decoded));
   await activate(next);
  }
}

async function verifyScope(page,activate,heading) {
  await activate('Cross-origin');
  await heading('Check the origin');
  await activate('Back to board');
  await activate('Reset sort');
  for(const [index,choice] of ['Same origin','Cross-origin','Cross-origin','Cross-origin','Same origin'].entries()){
   await activate(choice);
   await heading('Resource sorted');
   await activate(index===4?'Replay sorting':'Next resource');
  }
  assert.equal(await page.locator('#progress').textContent(),'🎯 0/5');
}
