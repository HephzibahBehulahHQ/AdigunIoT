const assert = require('node:assert/strict');

module.exports = [
 ['C01-011','DNS Record Sorter','dns-record-sorter',verifyRecords],
 ['C01-012','Negative Cache Clock','negative-cache-clock',verifyCache],
];

async function verifyRecords(page,activate,heading) {
  await activate('TXT');
  await heading('Try another type');
  await activate('Back to records');
  await activate('Reset records');
  for(const [index,type] of ['A','MX','AAAA','TXT','A'].entries()){
   await activate(type);
   await heading('Record matched');
   await activate(index===4?'Replay records':'Next record');
  }
}

async function verifyCache(page,activate,heading) {
  await activate('+1 tick');
  await activate('Query');
  await heading('Cached NXDOMAIN');
  await activate('Back to clock');
  assert.equal(await page.locator('#cache').textContent(),'Cached NXDOMAIN · 2 left');
  for(let i=0;i<3;i++) await activate('+1 tick');
  await activate('Query');
  await heading('Address found late');
  await activate('Back to clock');
  await activate('Reset clock');
  assert.equal(await page.locator('#clock').textContent(),'Tick 0');
  for(const [index,ttl] of [3,5,4].entries()){
   for(let i=0;i<ttl;i++) await activate('+1 tick');
   await activate('Query');
   await heading('Address found on time');
   await activate(index===2?'Replay clocks':'Next clock');
  }
}
