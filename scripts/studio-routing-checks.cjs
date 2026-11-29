const assert = require('node:assert/strict');

module.exports = [
 ['C01-031','Prefix Route Bench','prefix-route-bench',verifyPrefixRoute],
 ['C01-032','Hop Limit Trail','hop-limit-trail',verifyHopLimit],
 ['C01-033','Weighted Path Workshop','weighted-path-workshop',verifyWeightedPath],
 ['C01-034','Detour Control Room','detour-control-room',verifyDetour],
 ['C01-035','Loop Stop Board','loop-stop-board',verifyLoopStop],
 ['C01-036','Return Path Sketch','return-path-sketch',verifyReturnPath],
 ['C01-037','Packet Size Gauge','packet-size-gauge',verifyPacketSize],
 ['C01-038','Route Summary Press','route-summary-press',verifyRouteSummary],
 ['C01-039','Flow Lane Balancer','flow-lane-balancer',verifyFlowLanes],
 ['C01-040','Source Route Policy Desk','source-route-policy-desk',verifyPolicy],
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
async function verifyWeightedPath(page,activate,heading) {
  await activate('A to C, cost 5');
  await activate('C to D, cost 2');
  await heading('A cheaper route exists');
  assert.equal(await page.locator('#result-detail').textContent(),'Your route costs 7. The minimum is 5.');
  await activate('Back to links');
  await activate('Undo link');
  assert.equal(await page.locator('#trail').textContent(),'A → C');
  await activate('Reset path');
  for (const [steps,cost,next] of [
    [['A to B, cost 2','B to C, cost 1','C to D, cost 2'],5,'Next map'],
    [['A to B, cost 4','B to D, cost 1'],5,'Next map'],
    [['A to B, cost 1','B to D, cost 2'],3,'Replay maps'],
  ]) {
    for (const step of steps) await activate(step);
    await heading('Least-cost route found');
    assert.equal(await page.locator('#result-detail').textContent(),'Your route costs '+cost+'. The minimum is '+cost+'.');
    await activate(next);
  }
}
async function verifyDetour(page,activate,heading) {
  await activate('Send');
  await heading('Link is down');
  await activate('Back to routers');
  await activate('B via D, down');
  await activate('C via D');
  await activate('Send');
  await heading('Routing loop');
  await activate('Back to routers');
  await activate('Reset detour');
  await activate('A via B');
  await activate('B via D, down');
  await activate('Send');
  await heading('Fewer changes possible');
  await activate('Back to routers');
  await activate('Reset detour');
  for (const [change,trace,next] of [
    ['A via B','A → C → D. 1 change.','Next outage'],
    ['A via C','A → B → D. 1 change.','Next outage'],
    ['C via B','A → B → C → D. 1 change.','Replay outages'],
  ]) {
    await activate(change);
    await activate('Send');
    await heading('Detour restored');
    assert.equal(await page.locator('#result-detail').textContent(),trace);
    await activate(next);
  }
}
async function verifyLoopStop(page,activate,heading) {
  await activate('Visit 2, B');
  await activate('Check');
  await heading('Check the visit');
  await activate('Back to trace');
  await activate('Visit 4, B');
  await activate('Check');
  await heading('Select the forwarding router');
  await activate('Visit 1, A');
  await activate('Repair');
  await heading('Check the forwarding hop');
  await activate('Back to trace');
  await activate('Reset diagnosis');
  for (const [repeat,router,detail,next] of [
    ['Visit 4, B','Visit 3, C','A → B → C → Host.','Next trace'],
    ['Visit 4, A','Visit 3, C','A → B → C → Host.','Next trace'],
    ['Visit 5, C','Visit 4, D','A → B → C → D → Host.','Replay traces'],
  ]) {
    await activate(repeat);
    await activate('Check');
    await heading('Select the forwarding router');
    await activate(router);
    await activate('Repair');
    await heading('Loop broken');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyReturnPath(page,activate,heading) {
  await activate('Run');
  await heading('Choose both paths');
  await activate('Back to lanes');
  await activate('Send via Amber, 2 ticks');
  await activate('Return via Amber, Blocked');
  await activate('Run');
  await heading('Reply blocked');
  await activate('Back to lanes');
  await activate('Send via Green, 4 ticks');
  await activate('Return via Blue, 2 ticks');
  await activate('Run');
  await heading('Round trip too slow');
  await activate('Back to lanes');
  await activate('Reset paths');
  for (const [send,reply,detail,next] of [
    ['Amber, 2 ticks','Blue, 2 ticks','Outbound via Amber. Return via Blue. Total 4 ticks.','Next exchange'],
    ['Blue, 1 tick','Amber, 1 tick','Outbound via Blue. Return via Amber. Total 2 ticks.','Next exchange'],
    ['Amber, 1 tick','Green, 2 ticks','Outbound via Amber. Return via Green. Total 3 ticks.','Replay exchanges'],
  ]) {
    await activate('Send via '+send);
    await activate('Return via '+reply);
    await activate('Run');
    await heading('Round trip complete');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyPacketSize(page,activate,heading) {
  const slider = page.getByRole('slider',{name:'Payload bytes'});
  await activate('Send');
  await heading('Packet did not fit');
  await activate('Back to gauge');
  await slider.press('Home');
  await activate('Send');
  await heading('Room for more payload');
  await activate('Back to gauge');
  await activate('Reset payload');
  assert.equal(await slider.inputValue(),'1512');
  for (const [payload,total,next] of [
    [1232,1280,'Next route'],[1352,1400,'Next route'],[1452,1500,'Replay routes'],
  ]) {
    await slider.fill(String(payload));
    assert.equal(await page.locator('#packet').textContent(),payload+' B + 48 B = '+total+' B');
    await activate('Send');
    await heading('Largest payload delivered');
    assert.match(await page.locator('#result-detail').textContent(),new RegExp('maximum payload is '+payload));
    await activate(next);
  }
}
async function verifyRouteSummary(page,activate,heading) {
  for (const [choice,title,detail] of [
    ['192.0.2.64/27','Coverage differs','32 missing. 0 extra.'],
    ['192.0.2.0/24','Coverage differs','0 missing. 192 extra.'],
    ['Keep separate','A summary is possible','The advertised addresses form one aligned block.'],
  ]) {
    await activate(choice);
    await activate('Check');
    await heading(title);
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate('Back to blocks');
  }
  await activate('Reset summary');
  for (const [choice,detail,next] of [
    ['192.0.2.64/26','0 missing. 0 extra.','Next pair'],
    ['198.51.100.0/27','0 missing. 0 extra.','Next pair'],
    ['Keep separate','The separate blocks preserve the gap.','Replay pairs'],
  ]) {
    await activate(choice);
    await activate('Check');
    await heading('Coverage matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyFlowLanes(page,activate,heading) {
  await activate('Send');
  await heading('Lane overloaded');
  await activate('Back to flows');
  await activate('Audio, 4 units, West');
  await activate('Reset lanes');
  for (const [moves,load,detail,next] of [
    [['Audio, 4 units, West','Photos, 1 unit, West'],5,'Audio ×2 → East. Maps ×2 → West. Notes ×2 → West. Photos ×2 → East.','Next set'],
    [['Audio, 5 units, West','Photos, 1 unit, West'],6,'Audio ×2 → East. Maps ×2 → West. Notes ×2 → West. Photos ×2 → East.','Next set'],
    [['Audio, 6 units, West'],6,'Audio ×2 → East. Maps ×2 → West. Notes ×2 → West. Photos ×2 → West.','Replay sets'],
  ]) {
    for (const move of moves) await activate(move);
    assert.equal(await page.locator('#loads').textContent(),'West '+load+' · East '+load);
    await activate('Send');
    await heading('Lanes balanced');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyPolicy(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an entry');
  await activate('Back to policy');
  await activate('Main, Any source');
  await activate('Apply');
  await heading('Check the source');
  await activate('Back to policy');
  await activate('Lab, 192.0.2.0/24');
  await activate('Apply');
  await activate('Lab uplink, 0.0.0.0/0');
  await activate('Forward');
  await heading('Check the destination');
  await activate('Back to policy');
  await activate('Reset policy');
  for (const [rule,route,detail,next] of [
    ['Lab, 192.0.2.0/24','Lab peer, 203.0.113.0/24','Lab uses Lab peer for 203.0.113.31.','Next packet'],
    ['Main, Any source','Main peer, 203.0.113.0/24','Main uses Main peer for 203.0.113.31.','Next packet'],
    ['Lab, 192.0.2.0/24','Lab uplink, 0.0.0.0/0','Lab uses Lab uplink for 198.51.100.50.','Replay packets'],
  ]) {
    await activate(rule);
    await activate('Apply');
    await activate(route);
    await activate('Forward');
    await heading('Packet forwarded');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}