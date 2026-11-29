const assert = require('node:assert/strict');

module.exports = [
 ['C02-002','Signal Strength Bench','signal-strength-bench',verifyStrength,'Signals & Wireless'],
 ['C02-003','Distance Loss Track','distance-loss-track',verifyDistance,'Signals & Wireless'],
 ['C02-004','Wall Loss Mapper','wall-loss-mapper',verifyWalls,'Signals & Wireless'],
 ['C02-005','Link Margin Meter','link-margin-meter',verifyMargin,'Signals & Wireless'],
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

async function verifyWalls(page,activate,heading) {
  await activate('North path');
  await heading('Compare the wall losses');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [route,loss,next] of [
    ['East',8,'Next test'],
    ['South',7,'Next test'],
    ['North',6,'Replay tests'],
  ]) {
    await activate(route+' path');
    await heading('Path mapped');
    assert.equal(await page.locator('#result-detail').textContent(),route+' loses '+loss+' dB. Lowest path loss: '+loss+' dB.');
    await activate(next);
  }
}

async function verifyMargin(page,activate,heading) {
  await activate('C · -72 / -76');
  await activate('Check links');
  await heading('Check the link margins');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choices,detail,next] of [
    [['A · -64 / -71','B · -69 / -75'],'Usable links: A, B.','Next test'],
    [['C · -63 / -75'],'Usable links: C.','Next test'],
    [[], 'No link meets its limit.','Replay tests'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Check links');
    await heading('Margin set matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
