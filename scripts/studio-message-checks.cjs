const assert = require('node:assert/strict');

module.exports = [
 ['C01-071','Mail Envelope Table','mail-envelope-table',verifyMailEnvelope],
 ['C01-072','Delivery Status Desk','delivery-status-desk',verifyDeliveryStatus],
];

async function verifyMailEnvelope(page,activate,heading) {
  await activate('team@example.test');
  await heading('Check the envelope');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [address,next] of [['desk@example.test','Next response'],['archive@example.test','Next response'],['board@example.test','Replay responses']]) {
    await activate(address);
    await heading('Message routed');
    assert.equal(await page.locator('#result-detail').textContent(),'The simulated server delivered to '+address+'.');
    await activate(next);
  }
}

async function verifyDeliveryStatus(page,activate,heading) {
  await activate('Keep for retry');
  await heading('Check the reply class');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [code,outcome,next] of [
    [250,'Mark accepted','Next response'],[451,'Keep for retry','Next response'],
    [550,'Record permanent failure','Next response'],[452,'Keep for retry','Replay responses'],
  ]) {
    await activate(outcome);
    await heading('Status filed');
    assert.equal(await page.locator('#result-detail').textContent(),'For '+code+': '+outcome.toLowerCase()+'.');
    await activate(next);
  }
}
