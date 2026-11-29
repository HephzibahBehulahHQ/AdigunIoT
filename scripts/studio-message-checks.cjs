const assert = require('node:assert/strict');

module.exports = [
 ['C01-071','Mail Envelope Table','mail-envelope-table',verifyMailEnvelope],
 ['C01-072','Delivery Status Desk','delivery-status-desk',verifyDeliveryStatus],
 ['C01-073','Mail Queue Clock','mail-queue-clock',verifyQueueClock],
 ['C01-074','Delivery Trace Board','delivery-trace-board',verifyTraceBoard],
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

async function verifyQueueClock(page,activate,heading) {
  await activate(/^Notes ·/);
  await heading('Temporary hold');
  await activate('Back to messages');
  await activate('Wait one tick');
  await activate('Wait one tick');
  await heading('Deadline missed');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [steps,next] of [
    [[/^Map ·/,/^Notes ·/],'Next response'],
    [['Wait one tick',/^Receipt ·/,/^Poster ·/],'Next response'],
    [[/^Alert ·/,/^Invite ·/],'Replay responses'],
  ]) {
    for (const step of steps) await activate(step);
    await heading('Queue delivered');
    assert.match(await page.locator('#result-detail').textContent(),/before their deadlines/);
    await activate(next);
  }
}

async function verifyTraceBoard(page,activate,heading) {
  await activate('Inbox · 11');
  await activate('Check');
  await heading('Check the timestamps');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [hops,next] of [
    [['Submission · 3','Relay · 6','Inbox · 11'],'Next response'],
    [['Client · 8','Edge · 14','Relay · 16','Inbox · 19'],'Next response'],
    [['Gateway · 17','Mailbox · 24','Archive · 30'],'Replay responses'],
  ]) {
    for (const hop of hops) await activate(hop);
    await activate('Check');
    await heading('Delivery path matched');
    assert.equal(await page.locator('#result-detail').textContent(),hops.map(hop=>hop.split(' · ')[0]).join(' → ')+'.');
    await activate(next);
  }
}