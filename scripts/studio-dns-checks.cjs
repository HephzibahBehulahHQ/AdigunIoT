const assert = require('node:assert/strict');

module.exports = [
 ['C01-011','DNS Record Sorter','dns-record-sorter',verifyRecords],
 ['C01-012','Negative Cache Clock','negative-cache-clock',verifyCache],
 ['C01-013','Mail Preference Queue','mail-preference-queue',verifyMail],
 ['C01-014','Delegation Boundary Map','delegation-boundary-map',verifyDelegation],
 ['C01-015','Zone Revision Ledger','zone-revision-ledger',verifyLedger],
 ['C01-016','TXT Joinery','txt-joinery',verifyJoinery],
 ['C01-017','Wildcard Orchard','wildcard-orchard',verifyWildcard],
 ['C01-018','Resolver Refresh Budget','resolver-refresh-budget',verifyBudget],
 ['C01-019','Two Resolver Timelines','two-resolver-timelines',verifyTimelines],
 ['C01-020','DNS Views Desk','dns-views-desk',verifyViews],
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

async function verifyMail(page,activate,heading) {
  await activate('Test');
  await heading('Preference tie');
  await activate('Back to queue');
  await activate('North, preference 20');
  await activate('Reset preferences');
  for (const [primary,backup,last,next] of [
    ['North','East','West','Next zone'],
    ['West','North','East','Next zone'],
    ['East','West','North','Replay zones'],
  ]) {
    await activate(primary + ', preference 20');
    await activate(primary + ', preference 30');
    await activate(last + ', preference 20');
    await activate('Test');
    await heading('Delivery plan passed');
    assert.equal(await page.locator('#result-detail').textContent(),
      'Delivery first reaches ' + primary + '. If it is unavailable, the sender tries ' + backup + '.');
    await activate(next);
  }
}
async function verifyDelegation(page,activate,heading) {
  await activate('Test');
  await heading('Choose a boundary');
  await activate('Back to tree');
  await activate('orchard.example');
  await activate('Test');
  await heading('Check the boundary');
  assert.match(await page.locator('#result-detail').textContent(),/inbox\.mail → Child/);
  await activate('Back to tree');
  await activate('Reset delegation');
  for (const [cut,detail,next] of [
    ['maps','tiles.maps → Child. inbox.mail → Parent.','Next delegation'],
    ['mail','inbox.mail → Child. tiles.maps → Parent.','Next delegation'],
    ['tiles.maps','tiles.maps → Child. maps → Parent.','Replay delegations'],
  ]) {
    await activate(cut);
    await activate('Test');
    await heading('Delegation matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyLedger(page,activate,heading) {
  await activate('Sync');
  await heading('Check the revisions');
  await activate('Back to ledger');
  await activate('North serial 123');
  await activate('Reset selection');
  for (const [choices,detail,next] of [
    [['North serial 123'],'North updated to serial 124.','Next ledger'],
    [['South serial 4294967295'],'South updated to serial 0.','Next ledger'],
    [['North serial 4294967295','South serial 0'],'North and South updated to serial 1.','Replay ledgers'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Sync');
    await heading('Copies in sync');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    const serial = detail.match(/(\d+)\.$/)[1];
    assert.deepEqual(await page.locator('.replicas span').allTextContents(),[serial,serial]);
    await activate(next);
  }
}
async function verifyJoinery(page,activate,heading) {
  await activate('green, 5 bytes');
  await activate('orchard=, 8 bytes');
  await activate('Read');
  await heading('Check the pieces');
  await activate('Back to pieces');
  await activate('Reset text pieces');
  await activate('orchard=, 8 bytes');
  await activate('blue, 4 bytes');
  await activate('blue, 4 bytes');
  await activate('green, 5 bytes');
  await activate('Read');
  await heading('Record matched');
  await activate('Next record');
  for (const part of ['note=, 5 bytes','ca, 2 bytes','fé, 3 bytes']) await activate(part);
  await activate('Read');
  await heading('Record matched');
  await activate('Next record');
  await activate('256 × a, 256 bytes');
  await activate('Read');
  await heading('String too large');
  await activate('Back to pieces');
  await activate('Reset text pieces');
  await activate('255 × a, 255 bytes');
  await activate('é, 2 bytes');
  await activate('Read');
  await heading('Record matched');
  assert.match(await page.locator('#result-detail').textContent(),/255 B.*2 B/);
  await activate('Replay records');
}
async function verifyWildcard(page,activate,heading) {
  await activate('Wildcard');
  await heading('Check the zone');
  await activate('Back to zone');
  await activate('Reset lookups');
  for (const [choice,detail,next] of [
    ['Exact record',/own A record/,'Next lookup'],
    ['Wildcard',/synthesized address/,'Next lookup'],
    ['No A record',/exists but has no A record/,'Next lookup'],
    ['No A record',/lab\.orchard\.example has no wildcard/,'Next lookup'],
    ['Wildcard',/synthesized address/,'Replay lookups'],
  ]) {
    await activate(choice);
    await heading('Source matched');
    assert.match(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyBudget(page,activate,heading) {
  await activate('Run');
  await heading('Over budget');
  await activate('Back to lifetimes');
  await activate('Changing record, 1 tick');
  await activate('Changing record, 2 ticks');
  await activate('Run');
  await heading('Outdated reply');
  await activate('Back to lifetimes');
  await activate('Reset lifetimes');
  for (const [steps,count,next] of [[1,5,'Next budget'],[2,3,'Next budget'],[0,9,'Replay budgets']]) {
    for (const ttl of ['1 tick','2 ticks','4 ticks']) await activate('Fixed record, '+ttl);
    for (const ttl of ['1 tick','2 ticks'].slice(0,steps)) await activate('Changing record, '+ttl);
    await activate('Run');
    await heading('Budget met');
    assert.equal(await page.locator('#result-detail').textContent(),count+' fresh lookups. 0 stale replies.');
    await activate(next);
  }
}
async function verifyTimelines(page,activate,heading) {
  await activate('Query');
  await heading('Check the clocks');
  await activate('Back to timelines');
  await activate('North, cached at 0, predicts Old');
  await activate('Reset predictions');
  for (const [choices,detail,next] of [
    [['North, cached at 0, predicts Old'],'North returned new (expiry 4). South returned old (expiry 6).','Next comparison'],
    [['South, cached at 1, predicts Old'],'North returned old (expiry 8). South returned new (expiry 6).','Next comparison'],
    [['North, cached at 1, predicts Old','South, cached at 2, predicts Old'],'North returned new (expiry 4). South returned new (expiry 5).','Replay comparisons'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Query');
    await heading('Timelines matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyViews(page,activate,heading) {
  await activate('Lobby, Visitor view');
  await activate('Test');
  await heading('Check assignments');
  await activate('Back to desk');
  await activate('Reset assignments');
  for (const [clients,answers,next] of [
    [['Bench'],['192.0.2.31','198.51.100.31','198.51.100.31'],'Next setup'],
    [['Classroom'],['198.51.100.32','198.51.100.32','192.0.2.32'],'Next setup'],
    [['Bench','Classroom'],['192.0.2.33','198.51.100.33','192.0.2.33'],'Replay setups'],
  ]) {
    for (const client of clients) await activate(client+', Visitor view');
    await activate('Test');
    await heading('Views match');
    assert.deepEqual(await page.locator('#result-detail li').allTextContents(),
      ['Bench','Lobby','Classroom'].map((client,i)=>client+' → '+answers[i]));
    await activate(next);
  }
}