const assert = require('node:assert/strict');

module.exports = [
 ['C02-002','Signal Strength Bench','signal-strength-bench',verifyStrength,'Signals & Wireless'],
 ['C02-003','Distance Loss Track','distance-loss-track',verifyDistance,'Signals & Wireless'],
];

async function verifyStrength(page,activate,heading) {
  await activate('C · -72 dBm');
  await heading('Compare the readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [reading,power,next] of [
    ['A · -68 dBm',-68,'Next test'],
    ['B · -60 dBm',-60,'Next test'],
    ['C · -63 dBm',-63,'Replay tests'],
  ]) {
    await activate(reading);
    await heading('Signal selected');
    assert.equal(await page.locator('#result-detail').textContent(),'Strongest usable reading: '+power+' dBm.');
    await activate(next);
  }
}

async function verifyDistance(page,activate,heading) {
  await activate('Move farther →');
  await activate('Check position');
  await heading('Check the range');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.match(await page.locator('#state').textContent(),/^2 m/);
  for (const [steps,metres,next] of [
    [2,8,'Next test'],
    [1,4,'Next test'],
    [3,16,'Replay tests'],
  ]) {
    for (let step=0;step<steps;step++) await activate('Move farther →');
    await activate('Check position');
    await heading('Receiver placed');
    assert.equal(await page.locator('#result-detail').textContent(),'Farthest usable point: '+metres+' m.');
    await activate(next);
    assert.match(await page.locator('#state').textContent(),/^2 m/);
  }
}
