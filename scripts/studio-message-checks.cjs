const assert = require('node:assert/strict');

module.exports = [
 ['C01-071','Mail Envelope Table','mail-envelope-table',verifyMailEnvelope],
 ['C01-072','Delivery Status Desk','delivery-status-desk',verifyDeliveryStatus],
 ['C01-073','Mail Queue Clock','mail-queue-clock',verifyQueueClock],
 ['C01-074','Delivery Trace Board','delivery-trace-board',verifyTraceBoard],
 ['C01-075','Mailbox Sync Desk','mailbox-sync-desk',verifyMailboxSync],
 ['C01-076','Message Parts Studio','message-parts-studio',verifyMessageParts],
 ['C01-077','Conversation Thread Loom','conversation-thread-loom',verifyThread],
 ['C01-078','Receipt Notice Rack','receipt-notice-rack',verifyNotices],
 ['C01-079','Subscription Lane Planner','subscription-lane-planner',verifySubscriptions],
 ['C01-080','Inbox Delivery Ledger','inbox-delivery-ledger',verifyInboxLedger],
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
async function verifyMailboxSync(page,activate,heading) {
  await activate('Laptop · r3 · unread');
  await heading('Check the revisions');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Phone · r5 · read','Phone and Laptop now show read at revision 5.','Next response'],
    ['Laptop · r8 · unread','Phone and Laptop now show unread at revision 8.','Next response'],
    ['Laptop · r12 · read','Phone and Laptop now show read at revision 12.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Mailbox synchronized');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyMessageParts(page,activate,heading) {
  await activate('image/png · map.png · base64');
  await heading('Check the message part');
  await activate('Back to messages');
  await activate('text/plain · body');
  await activate('image/jpeg · map.jpg · base64');
  await heading('Check the message part');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [part,next] of [
    ['image/png · map.png · base64','Next response'],
    ['application/pdf · guide.pdf · base64','Next response'],
    ['text/csv · log.csv','Replay responses'],
  ]) {
    await activate('text/plain · body');
    await activate(part);
    await heading('Preview assembled');
    assert.equal(await page.locator('#result-detail').textContent(),'text/plain · body → '+part+'.');
    await activate(next);
  }
}
async function verifyThread(page,activate,heading) {
  await activate('A · replies to —');
  await heading('Check the reply reference');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [steps,detail,next] of [
    [['B · replies to A','A · replies to —'],'D → B → A.','Next response'],
    [['L · replies to K','K · replies to J','J · replies to —'],'M → L → K → J.','Next response'],
    [['P · replies to —'],'T → P.','Replay responses'],
  ]) {
    for (const step of steps) await activate(step);
    await heading('Thread rebuilt');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyNotices(page,activate,heading) {
  await activate('desk@example.test · Queued');
  await heading('Check recipient and status');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [address,status,next] of [
    ['desk@example.test','Delayed','Next response'],
    ['team@example.test','Delivered','Next response'],
    ['board@example.test','Failed','Replay responses'],
  ]) {
    await activate(address+' · '+status);
    await heading('Notice filed');
    assert.equal(await page.locator('#result-detail').textContent(),status+' notice filed for '+address+'.');
    await activate(next);
  }
}
async function verifySubscriptions(page,activate,heading) {
  await activate('Pine · Studio');
  await activate('Check');
  await heading('Check the selection');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [rows,next] of [
    [['Atlas · Maps','Ridge · Maps + Studio'],'Next response'],
    [['Pine · Studio'],'Next response'],
    [[],'Replay responses'],
  ]) {
    for (const row of rows) await activate(row);
    await activate('Check');
    await heading('Selection matched');
    assert.equal(await page.locator('#result-detail').textContent(),rows.length?'Matching rows: '+rows.join('; ')+'.':'No rows match this round.');
    await activate(next);
  }
}

async function verifyInboxLedger(page,activate,heading) {
  await activate('Map · 1 copy');
  await activate('Check');
  await heading('Check the selection');
  await activate('Back to messages');
  await activate('Reset activity');
  for (const [rows,ledger,next] of [
    [['Note · 2 copies','Log · 0 copies'],'Map 1 · Note 1 · Log 1','Next response'],
    [['Guide · 0 copies'],'Guide 1 · Card 1 · Invite 1','Next response'],
    [['Photo · 3 copies','Receipt · 2 copies'],'Alert 1 · Photo 1 · Receipt 1','Replay responses'],
  ]) {
    for (const row of rows) await activate(row);
    await activate('Check');
    await heading('Selection matched');
    assert.equal(await page.locator('#state').textContent(),'Corrected · '+ledger);
    await activate(next);
  }
}