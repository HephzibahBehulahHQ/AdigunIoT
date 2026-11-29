const assert = require('node:assert/strict');

module.exports = [
 ['C01-021','Subnet Picnic','subnet-picnic',verifySubnet],
 ['C01-022','Address Block Fit','address-block-fit',verifyBlockFit],
 ['C01-023','Neighbor Table Trace','neighbor-table-trace',verifyNeighborTrace],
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