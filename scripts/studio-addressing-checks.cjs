const assert = require('node:assert/strict');

module.exports = [
 ['C01-021','Subnet Picnic','subnet-picnic',verifySubnet],
 ['C01-022','Address Block Fit','address-block-fit',verifyBlockFit],
 ['C01-023','Neighbor Table Trace','neighbor-table-trace',verifyNeighborTrace],
 ['C01-024','IPv6 Shorthand Press','ipv6-shorthand-press',verifyShorthand],
 ['C01-025','Neighbor Discovery Beacon','neighbor-discovery-beacon',verifyBeacon],
 ['C01-026','Lease Pool Planner','lease-pool-planner',verifyLeasePool],
 ['C01-027','Address Collision Clinic','address-collision-clinic',verifyCollisionClinic],
 ['C01-028','Switch Segment Studio','switch-segment-studio',verifySwitchSegments],
 ['C01-029','Loopback Workshop','loopback-workshop',verifyLoopback],
 ['C01-030','Link-Local Interface Map','link-local-interface-map',verifyLinkLocal],
];

async function verifySubnet(page,activate,heading) {
  await activate('192.0.2.63');
  await activate('Check');
  await heading('Check the block');
  await activate('Back to addresses');
  await activate('Reset membership');
  for (const [addresses,detail,next] of [
   [['192.0.2.64','192.0.2.127'],'192.0.2.64 through 192.0.2.127','Next block'],
   [['198.51.100.118','198.51.100.99'],'198.51.100.96 through 198.51.100.127','Next block'],
   [['203.0.113.147','203.0.113.155'],'203.0.113.144 through 203.0.113.159','Replay blocks'],
  ]){
   for (const address of addresses) await activate(address);
   await activate('Check');
   await heading('Block matched');
   assert.ok((await page.locator('#result-detail').textContent()).includes(detail));
   await activate(next);
  }
}

async function verifyBlockFit(page,activate,heading) {
  const place = async (group,start) => {
    await activate(group);
    await activate(new RegExp('^Start '+start+'(?:,|$)'));
  };
  await activate('Check');
  await heading('Place every group');
  await activate('Back to blocks');
  await place('Art 32',8);
  await place('Lab 8',32);
  await place('Office 8',40);
  await activate('Check');
  await heading('Check alignment');
  await activate('Back to blocks');
  await place('Art 32',0);
  await place('Office 8',48);
  await activate('Check');
  await heading('Blocks overlap');
  await activate('Back to blocks');
  await activate('Reset blocks');
  for (const [placements,next] of [
    [[['Art 32',0],['Lab 8',32],['Office 8',40]],'Next network'],
    [[['Art 16',80],['Lab 32',96],['Office 8',72]],'Next network'],
    [[['Art 16',128],['Lab 16',160],['Office 16',176]],'Replay networks'],
  ]) {
    for (const [group,start] of placements) await place(group,start);
    await activate('Check');
    await heading('Blocks fit');
    assert.match(await page.locator('#result-detail').textContent(),/reserved cells remain free/);
    await activate(next);
  }
}
async function verifyNeighborTrace(page,activate,heading) {
  await activate('Step');
  await activate('Printer, 192.0.2.41');
  await activate('Step');
  await heading('Waiting for the owner');
  await activate('Back to trace');
  await activate('Reset trace');
  for (const [device,octet,next] of [
    ['Display',42,'Next link'],['Printer',41,'Next link'],['Storage',43,'Replay links'],
  ]) {
    await activate('Step');
    assert.match(await page.locator('#frame').textContent(),/^Broadcast/);
    await activate(device+', 192.0.2.'+octet);
    await activate('Step');
    assert.equal(await page.locator('#frame').textContent(),'Learned · 192.0.2.'+octet+' → 02:00:00:00:00:'+octet);
    await activate('Step');
    await heading('Frame delivered');
    assert.match(await page.locator('#result-detail').textContent(),new RegExp(device));
    await activate(next);
  }
}
async function verifyShorthand(page,activate,heading) {
  await activate('Check');
  await heading('Choose a shorthand');
  await activate('Back to choices');
  await activate('2001:db8:0::2a');
  await activate('Check');
  await heading('Same address, noncanonical form');
  await activate('Back to choices');
  await activate('2001:db8::a2');
  await activate('Check');
  await heading('Different address');
  await activate('Back to choices');
  await activate('Reset shorthand');
  for (const [choice,next] of [
    ['2001:db8::2a','Next address'],
    ['2001:db8::7:0:0:9','Next address'],
    ['2001:db8:20:0:ff::','Replay addresses'],
  ]) {
    const original = await page.locator('#original').textContent();
    await activate(choice);
    await activate('Check');
    await heading('Canonical shorthand');
    assert.equal(await page.locator('#expansion').textContent(),original);
    await activate(next);
  }
}
async function verifyBeacon(page,activate,heading) {
  await activate('Send');
  await heading('Check the suffix');
  assert.equal(await page.locator('#result-detail').textContent(),'Received by Lamp.');
  await activate('Back to beacon');
  await activate('Suffix byte: 00');
  await activate('Reset destination');
  for (const [labels,outcome,next] of [
    [['Suffix byte: 00','Suffix word: 0001'],'Received by Map.','Next neighbor'],
    [['Suffix byte: fa','Suffix byte: 00'],'Received by Panel and Meter.','Next neighbor'],
    [['Suffix byte: a0','Suffix word: 0020','Suffix word: 0400'],'Received by Board.','Replay beacons'],
  ]) {
    for (const label of labels) await activate(label);
    await activate('Send');
    await heading('Neighbor heard the beacon');
    assert.equal(await page.locator('#result-detail').textContent(),outcome);
    await activate(next);
  }
}
async function verifyLeasePool(page,activate,heading) {
  await activate('Assign');
  await heading('Pick an address');
  await activate('Back to pool');
  await activate('192.0.2.43, Printer only');
  await activate('Assign');
  await heading('Check the reservation');
  await activate('Back to pool');
  await activate('Reset pool');
  await activate('192.0.2.41, Free');
  await activate('Assign');
  await heading('Camera arrives');
  await activate('192.0.2.41, Tablet until 2');
  await activate('Assign');
  await heading('Lease still active');
  await activate('Back to pool');
  for (const [address,next] of [
    ['192.0.2.42, Free','Printer arrives'],
    ['192.0.2.43, Printer only','Reader arrives'],
    ['192.0.2.41, Free','Sensor arrives'],
    ['192.0.2.41, Free','Pool planned'],
  ]) {
    await activate(address);
    await activate('Assign');
    await heading(next);
  }
  assert.equal(await page.locator('#progress').textContent(),'🗓️ 5/5');
  await activate('Replay arrivals');
  await heading('Tablet arrives');
}
async function verifyCollisionClinic(page,activate,heading) {
  await activate('Check');
  await heading('Collision remains');
  await activate('Back to table');
  await activate(/^Recorder,/);
  await activate(/^Recorder,/);
  await activate(/^Display,/);
  await activate(/^Tablet,/);
  await activate(/^Tablet,/);
  await activate('Check');
  await heading('Fewer changes possible');
  await activate('Back to table');
  await activate('Reset table');
  for (const [devices,outcome,next] of [
    [[/^Recorder,/],'1 changed. The minimum is 1.','Next table'],
    [[/^Display,/],'1 changed. The minimum is 1.','Next table'],
    [[/^Recorder,/,/^Tablet,/],'2 changed. The minimum is 2.','Replay tables'],
  ]) {
    for (const device of devices) await activate(device);
    await activate('Check');
    await heading('Table repaired');
    assert.equal(await page.locator('#result-detail').textContent(),outcome);
    await activate(next);
  }
}
async function verifySwitchSegments(page,activate,heading) {
  await activate('Send');
  await heading('Check the broadcasts');
  assert.match(await page.locator('#result-detail').textContent(),/Console → Bench, Camera, Tablet/);
  await activate('Back to ports');
  await activate('Console, Guest');
  await activate('Reset ports');
  for (const [devices,detail,next] of [
    [['Console','Bench'],'Console → Bench. Camera → Tablet.','Next switch'],
    [['Console','Camera'],'Console → Camera. Bench → Tablet.','Next switch'],
    [['Bench','Tablet'],'Bench → Tablet. Console → Camera.','Replay switches'],
  ]) {
    for (const device of devices) await activate(device+', Guest');
    await activate('Send');
    await heading('Segments matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyLoopback(page,activate,heading) {
  await activate('Test');
  await heading('Choose a destination');
  await activate('Back to routes');
  await activate('192.0.2.50');
  await activate('Test');
  await heading('Check the route');
  await activate('Back to routes');
  await activate('Reset destination');
  for (const [address,route,next] of [
    ['::1','Loopback → local IPv6 listener.','Next test'],
    ['127.0.0.1','Loopback → local IPv4 listener.','Next test'],
    ['192.0.2.50','Ethernet → workshop peer.','Replay tests'],
  ]) {
    await activate(address);
    await activate('Test');
    await heading('Test reached its destination');
    assert.equal(await page.locator('#result-detail').textContent(),route);
    await activate(next);
  }
}

async function verifyLinkLocal(page,activate,heading) {
  await activate('Send');
  await heading('Choose an interface');
  await activate('Back to links');
  await activate('Studio, studio0');
  await activate('Send');
  await heading('Different device reached');
  assert.equal(await page.locator('#result-detail').textContent(),'fe80::21%studio0 reached Mixer.');
  await activate('Back to links');
  await activate('Reset interface');
  for (const [port,address,device,next] of [
    ['Hall, hall0','fe80::21%hall0','Clock','Next device'],
    ['Lab, lab0','fe80::21%lab0','Probe','Next device'],
    ['Studio, studio0','fe80::21%studio0','Mixer','Replay devices'],
  ]) {
    await activate(port);
    assert.equal(await page.locator('#address').textContent(),address);
    await activate('Send');
    await heading('Device reached');
    assert.equal(await page.locator('#result-detail').textContent(),address+' reached '+device+'.');
    await activate(next);
  }
}