const assert = require('node:assert/strict');

module.exports = [
 ['C01-031','Prefix Route Bench','prefix-route-bench',verifyPrefixRoute],
 ['C01-032','Hop Limit Trail','hop-limit-trail',verifyHopLimit],
];

async function verifyPrefixRoute(page,activate,heading) {
  await activate('Forward');
  await heading('Choose a route');
  await activate('Back to routes');
  await activate('192.0.2.0/24 via West');
  await activate('Forward');
  await heading('Check the prefix');
  assert.match(await page.locator('#result-detail').textContent(),/more specific/);
  await activate('Back to routes');
  await activate('Reset route');
  for (const [route,detail,next] of [
    ['192.0.2.96/27 via Studio','192.0.2.96/27 sends this packet via Studio.','Next packet'],
    ['192.0.2.64/26 via Gallery','192.0.2.64/26 sends this packet via Gallery.','Next packet'],
    ['192.0.2.0/24 via West','192.0.2.0/24 sends this packet via West.','Next packet'],
    ['0.0.0.0/0 via Uplink','0.0.0.0/0 sends this packet via Uplink.','Replay packets'],
  ]) {
    await activate(route);
    await activate('Forward');
    await heading('Packet forwarded');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyHopLimit(page,activate,heading) {
  await activate('Step');
  await heading('Packet expired');
  assert.equal(await page.locator('.trail [aria-current]').textContent(),'A');
  await activate('Back to trail');
  await activate('Reset trail');
  for (let limit=1;limit<4;limit++) await activate('Hop Limit '+limit);
  for (let step=0;step<3;step++) await activate('Step');
  await heading('Smaller limit works');
  await activate('Back to trail');
  await activate('Reset trail');
  for (const [minimum,next] of [[3,'Next trail'],[4,'Next trail'],[5,'Replay trails']]) {
    for (let limit=1;limit<minimum;limit++) await activate('Hop Limit '+limit);
    for (let step=0;step<minimum;step++) await activate('Step');
    await heading('Minimum limit found');
    assert.equal(await page.locator('.trail [aria-current]').textContent(),'Host');
    assert.equal(await page.locator('#result-detail').textContent(),'This path needs a starting limit of '+minimum+'.');
    await activate(next);
  }
}