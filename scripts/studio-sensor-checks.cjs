const assert = require('node:assert/strict');

module.exports = [
  ['C05-003','Sensor Sensitivity Desk','sensor-sensitivity-desk',verifySensitivity,'Sensors & Measurement'],
  ['C05-004','Sensor Display Resolution Desk','sensor-display-resolution-desk',verifyDisplayResolution,'Sensors & Measurement'],
];

async function verifySensitivity(page,activate,heading) {
  await activate('Check sensitivity');
  await heading('Choose a sensitivity');
  await activate('Back to desk');
  await activate('2 mV/°C');
  await activate('Check sensitivity');
  await heading('Check the output change');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,interval,value,next] of [[60,20,3,'Next test'],[-50,10,-5,'Next test'],[20,40,0.5,'Replay tests']]){
    await activate(value+' mV/°C');
    await activate('Check sensitivity');
    await heading('Sensitivity matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' mV ÷ '+interval+' °C = '+value+' mV/°C.');
    await activate(next);
  }
}

async function verifyDisplayResolution(page,activate,heading) {
  await activate('Check display');
  await heading('Choose a display change');
  await activate('Back to desk');
  await activate('0.3 °C');
  await activate('Check display');
  await heading('Round each reading first');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,display,next] of [[0,'20 → 20','Next test'],[1,'20 → 21','Next test'],[-0.5,'21.5 → 21','Replay tests']]){
    await activate(change+' °C');
    await activate('Check display');
    await heading('Display change matched');
    assert.equal(await page.locator('#result-detail').textContent(),display+' °C displayed.');
    await activate(next);
  }
}
