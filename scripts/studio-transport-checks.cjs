const assert = require('node:assert/strict');

module.exports = [
 ['C01-041','Sequence Post Office','sequence-post-office',verifySequence],
 ['C01-042','Acknowledgment Window','acknowledgment-window',verifyAcknowledgment],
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