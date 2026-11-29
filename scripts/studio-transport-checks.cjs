const assert = require('node:assert/strict');

module.exports = [
 ['C01-041','Sequence Post Office','sequence-post-office',verifySequence],
 ['C01-042','Acknowledgment Window','acknowledgment-window',verifyAcknowledgment],
 ['C01-043','Retry Timer Bench','retry-timer-bench',verifyRetryTimer],
 ['C01-044','Duplicate Receipt Desk','duplicate-receipt-desk',verifyReceipts],
 ['C01-045','Receive Credit Dock','receive-credit-dock',verifyCredit],
 ['C01-046','Congestion Pacing Track','congestion-pacing-track',verifyPacing],
 ['C01-047','Connection Greeting','connection-greeting',verifyGreeting],
 ['C01-048','Half-Close Relay','half-close-relay',verifyHalfClose],
 ['C01-049','Snapshot Expiry Shelf','snapshot-expiry-shelf',verifySnapshots],
 ['C01-050','Independent Stream Mixer','independent-stream-mixer',verifyMixer],
];

async function verifySequence(page,activate,heading) {
  await activate('Deliver');
  await heading('Stream incomplete');
  await activate('Back to segments');
  await activate('Segment 1, start 22, ND');
  await activate('Deliver');
  await heading('Check the sequence');
  await activate('Back to segments');
  await activate('Reset stream');
  for (const [segments,message,next] of [
    [['Segment 2, start 20, LA','Segment 4, start 22, ND','Segment 3, start 24, ER'],'LANDER','Next stream'],
    [['Segment 3, start 74, PIC','Segment 1, start 77, T','Segment 2, start 78, URE'],'PICTURE','Next stream'],
    [['Segment 4, start 120, NE','Segment 3, start 122, TWORK','Segment 1, start 127, ING'],'NETWORKING','Replay streams'],
  ]) {
    for (const segment of segments) await activate(segment);
    await activate('Deliver');
    await heading('Stream delivered');
    assert.equal(await page.locator('#result-detail').textContent(),message);
    await activate(next);
  }
}

async function verifyAcknowledgment(page,activate,heading) {
  await activate('Send ACK');
  await heading('Choose an ACK');
  await activate('Back to bytes');
  await activate('ACK 115');
  await activate('Send ACK');
  await heading('Check the first gap');
  await activate('Back to bytes');
  await activate('Reset acknowledgment');
  for (const [byte,next] of [[104,'Next window'],[50,'Next window'],[210,'Replay windows']]) {
    await activate('ACK '+byte);
    await activate('Send ACK');
    await heading('ACK sent');
    assert.equal(await page.locator('#result-detail').textContent(),'The first byte still needed is '+byte+'.');
    await activate(next);
  }
}
async function verifyRetryTimer(page,activate,heading) {
  await activate('Retry');
  await heading('Timer still running');
  await activate('Back to timer');
  await activate('Wait 1 tick');
  await activate('Reset timer');
  await activate('Wait 1 tick');
  await activate('Wait 1 tick');
  await heading('Delivery acknowledged');
  assert.equal(await page.locator('#result-detail').textContent(),'The original segment was acknowledged at tick 2.');
  await activate('Next timer');
  for (let tick=0;tick<4;tick++) await activate('Wait 1 tick');
  await heading('Retry was due');
  await activate('Back to timer');
  await activate('Reset timer');
  for (const [expiry,next] of [[3,'Next timer'],[5,'Replay timers']]) {
    for (let tick=0;tick<expiry;tick++) await activate('Wait 1 tick');
    assert.equal(await page.locator('#state').textContent(),'Timer expired');
    await activate('Retry');
    await activate('Wait 1 tick');
    await heading('Delivery acknowledged');
    assert.equal(await page.locator('#result-detail').textContent(),'The retry was acknowledged at tick '+(expiry+1)+'.');
    await activate(next);
  }
}

async function verifyReceipts(page,activate,heading) {
  await activate('Skip duplicate');
  await heading('New delivery ID');
  await activate('Back to ledger');
  await activate('Deliver');
  await activate('Deliver');
  await activate('Deliver');
  await heading('Already delivered');
  await activate('Back to ledger');
  await activate('Reset receipts');
  for (const choice of ['Deliver','Deliver','Skip duplicate','Deliver','Skip duplicate','Deliver','Skip duplicate']) {
    await activate(choice);
  }
  await heading('Queue processed');
  assert.equal(await page.locator('#receipts').textContent(),'Delivered · 31 · 42 · 43 · 51');
  assert.equal(await page.locator('#result-detail').textContent(),'4 unique messages delivered.');
  await activate('Replay receipts');
  assert.equal(await page.locator('#progress').textContent(),'🧾 0/7');
}
async function verifyCredit(page,activate,heading) {
  await activate('Burst 5');
  await activate('Send');
  await heading('Burst exceeds credit');
  await activate('Back to buffer');
  await activate('Burst 1');
  await activate('Send');
  await heading('Credit remains');
  await activate('Back to buffer');
  await activate('Reset burst');
  for (const [burst,outcome,next] of [
    [3,'Burst accepted','Next credit'],[0,'Sender waits','Next credit'],[4,'Burst accepted','Replay credits'],
  ]) {
    await activate('Burst '+burst);
    await activate('Send');
    await heading(outcome);
    assert.equal(await page.locator('.buffer [data-held]').count(),5);
    assert.equal(await page.locator('#credit').textContent(),'Advertised credit 0');
    await activate(next);
  }
}

async function verifyPacing(page,activate,heading) {
  const fill = async plan => {
    for (const [tick,count] of plan.entries()) {
      for (let sent=0;sent<count;sent++) await activate(new RegExp('^Tick '+(tick+1)+', send '+sent+','));
    }
  };
  await activate('Run');
  await heading('Schedule incomplete');
  await activate('Back to ticks');
  await fill([3]);
  await activate('Run');
  await heading('Queue overflow');
  await activate('Back to ticks');
  await activate('Reset schedule');
  for (const [plan,goal,next] of [
    [[1,2,0,1],4,'Next track'],[[2,0,1,1],4,'Next track'],[[2,1,1,1],5,'Replay tracks'],
  ]) {
    await fill(plan);
    await activate('Run');
    await heading('Schedule delivered');
    assert.equal(await page.locator('#result-detail').textContent(),goal+' delivered. 0 dropped. 0 queued.');
    await activate(next);
  }
}
async function verifyGreeting(page,activate,heading) {
  await activate('Server ACK 100');
  await activate('Send');
  await heading('Check the greeting');
  await activate('Back to connection');
  await activate('Reset connection');
  for (const message of ['Client SYN 100','Server SYN-ACK 500 / 101','Client ACK 501']) {
    await activate(message);
    await activate('Send');
  }
  await heading('Connection ready');
  assert.equal(await page.locator('#progress').textContent(),'🤝 3/3');
  await activate('Replay connection');
  await heading('Open a connection');
}

async function verifyHalfClose(page,activate,heading) {
  await activate('Server sends FIN');
  await heading('Check event order');
  await activate('Back to connection');
  await activate('Reset connection');
  await activate('Client sends request');
  await activate('Client sends FIN');
  await activate('Client sends request');
  await heading('Client send direction closed');
  await activate('Back to connection');
  await activate('Server sends reply');
  await heading('Finish the server’s send');
  await activate('Server sends FIN');
  await heading('Relay complete');
  assert.equal(await page.locator('#progress').textContent(),'↔️ 4/4');
  await activate('Replay connection');
  await heading('Send the request');
}
async function verifySnapshots(page,activate,heading) {
  for (const [choice,title] of [
    [/^North,/,'Snapshot expired'],[/^South,/,'Snapshot incomplete'],[/^West,/,'Newer snapshot available'],
  ]) {
    await activate(choice);
    await activate('Display');
    await heading(title);
    await activate('Back to delivery');
  }
  await activate('Reset delivery');
  for (const [choice,detail,next] of [
    [/^East,/,'East · captured 7 · valid at 10.','Next set'],
    [/^South,/,'South · captured 17 · valid at 19.','Next set'],
    [/^South,/,'South · captured 23 · valid at 24.','Replay sets'],
  ]) {
    await activate(choice);
    await activate('Display');
    await heading('Position displayed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyMixer(page,activate,heading) {
  await activate('Finish');
  await heading('More chunks are ready');
  await activate('Back to delivery');
  await activate('Audio 2');
  await heading('Chunk stays buffered');
  await activate('Back to delivery');
  await activate('Reset delivery');
  for (const [chunks,buffered,next] of [
    [['Captions 1','Captions 2'],2,'Next set'],
    [['Audio 1','Audio 2','Captions 1'],1,'Next set'],
    [['Captions 1','Audio 1','Captions 2'],1,'Replay sets'],
  ]) {
    for (const chunk of chunks) await activate(chunk);
    await activate('Finish');
    await heading('Streams delivered');
    assert.equal(await page.locator('#result-detail').textContent(),chunks.length+' delivered. '+buffered+' buffered behind a gap.');
    await activate(next);
  }
}