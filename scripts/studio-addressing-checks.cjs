const assert = require('node:assert/strict');

module.exports = [
 ['C01-021','Subnet Picnic','subnet-picnic',verifySubnet],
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
