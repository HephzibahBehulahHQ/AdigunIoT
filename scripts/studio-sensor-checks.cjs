const assert = require('node:assert/strict');

module.exports = [
  ['C05-003','Sensor Sensitivity Desk','sensor-sensitivity-desk',verifySensitivity,'Sensors & Measurement'],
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
