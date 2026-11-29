const assert = require('node:assert/strict');

module.exports = [
  ['C04-001','Ohm’s Law Desk','ohms-law-desk',verifyOhmsLaw,'Electronics & Circuits'],
];

async function verifyOhmsLaw(page,activate,heading) {
  await activate('Power circuit');
  await heading('Choose a resistor');
  await activate('Back to desk');
  for(const [resistance,result] of [[150,'Current too high'],[600,'Current too low']]){
    await activate(resistance+' Ω');
    await activate('Power circuit');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [voltage,resistance,current,next] of [[6,300,20,'Next test'],[9,900,10,'Next test'],[12,300,40,'Replay tests']]){
    await activate(resistance+' Ω');
    await activate('Power circuit');
    await heading('Target current reached');
    assert.equal(await page.locator('#result-detail').textContent(),voltage+' V across '+resistance+' Ω gives '+current+' mA.');
    await activate(next);
  }
}
