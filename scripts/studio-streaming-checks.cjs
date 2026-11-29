const assert = require('node:assert/strict');

module.exports = [
 ['C01-081','Playback Buffer Dock','playback-buffer-dock',verifyPlaybackBuffer],
 ['C01-082','Bitrate Ladder Bench','bitrate-ladder-bench',verifyBitrate],
 ['C01-083','Playlist Live Edge','playlist-live-edge',verifyLiveEdge],
 ['C01-084','Event Cursor Relay','event-cursor-relay',verifyCursor],
 ['C01-085','Live Sequence Inspector','live-sequence-inspector',verifySequenceGap],
 ['C01-086','Update Coalescing Desk','update-coalescing-desk',verifyCoalescing],
 ['C01-087','Subscriber Pace Valve','subscriber-pace-valve',verifySubscriberPace],
 ['C01-088','Clock Skew Mixer','clock-skew-mixer',verifyClockSkew],
 ['C01-089','Replay Window Rack','replay-window-rack',verifyReplayWindow],
 ['C01-090','Caption Cue Track','caption-cue-track',verifyCaptionCues],
];

async function verifyPlaybackBuffer(page,activate,heading) {
  await activate('Start at tick 0');
  await heading('Playback stalled');
  assert.equal(await page.locator('#result-detail').textContent(),'The buffer ran empty at tick 1.');
  await activate('Back to buffer');
  await activate('Start at tick 2');
  await heading('An earlier start works');
  await activate('Back to buffer');
  await activate('Reset activity');
  for (const [start,next] of [[1,'Next response'],[1,'Next response'],[2,'Replay responses']]) {
    await activate('Start at tick '+start);
    await heading('Playback stayed smooth');
    assert.ok((await page.locator('#result-detail').textContent()).endsWith('Earliest smooth start: '+start+'.'));
    await activate(next);
  }
}

async function verifyBitrate(page,activate,heading) {
  await activate('High · 900 kB');
  await heading('Check the playback budget');
  await activate('Back to playback');
  await activate('Reset activity');
  for (const [quality,size,budget,next] of [
    ['Medium',480,500,'Next response'],['High',900,900,'Next response'],['Low',240,240,'Replay responses'],
  ]) {
    await activate(quality+' · '+size+' kB');
    await heading('Playback plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),quality+' uses '+size+' kB out of '+budget+' kB.');
    await activate(next);
  }
}

async function verifyLiveEdge(page,activate,heading) {
  await activate('36 s · Partial');
  await heading('Check the live edge');
  await activate('Back to playback');
  await activate('Reset activity');
  for (const [start,newest,next] of [
    [24,30,'Next response'],[40,48,'Next response'],[55,60,'Replay responses'],
  ]) {
    await activate(start+' s · Complete');
    await heading('Playback plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Start '+start+' s. The newest complete segment starts at '+newest+' s.');
    await activate(next);
  }
}
async function verifyCursor(page,activate,heading) {
  await activate('Cursor 24');
  await heading('Check the cursor');
  assert.equal(await page.locator('#result-detail').textContent(),'Replay: 25.');
  await activate('Back to feed');
  await activate('Reset activity');
  for (const [cursor,detail,next] of [
    [23,'Replay: 24, 25.','Next response'],[42,'Replay: 43, 44.','Next response'],[88,'No events need replay.','Replay responses'],
  ]) {
    await activate('Cursor '+cursor);
    await heading('Resume request matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifySequenceGap(page,activate,heading) {
  await activate('Request 12–14');
  await heading('Check the missing IDs');
  await activate('Back to feed');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Request 13–14','Missing: 13, 14.','Next response'],
    ['Request 23–23','Missing: 23.','Next response'],
    ['No gap','Every expected ID is present.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Gap check matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyCoalescing(page,activate,heading) {
  await activate('Map r2 · blue');
  await activate('Render');
  await heading('Check the selected revisions');
  await activate('Back to updates');
  await activate('Reset activity');
  for (const [choices,detail,next] of [
    [['Map r3 · green','Log r8 · open'],'Batch: Map green · Log open.','Next response'],
    [['Gauge r11 · high','Flag r3 · up'],'Batch: Gauge high · Flag up.','Next response'],
    [['Tile r6 · gold','Note r4 · new'],'Batch: Tile gold · Note new.','Replay responses'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Render');
    await heading('Latest state rendered');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifySubscriberPace(page,activate,heading) {
  await activate('Publish 3 / tick');
  await heading('Subscriber dropped events');
  await activate('Back to updates');
  await activate('Publish 0 / tick');
  await heading('More throughput fits');
  await activate('Back to updates');
  await activate('Reset activity');
  for (const [rate,next] of [[1,'Next response'],[2,'Next response'],[0,'Replay responses']]) {
    await activate('Publish '+rate+' / tick');
    await heading('Pace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Highest safe pace: '+rate+' per tick.');
    await activate(next);
  }
}
async function verifyClockSkew(page,activate,heading) {
  await activate('B first');
  await heading('Check the offsets');
  await activate('Back to feed');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['A first','Shared clock: A 9 · B 11.','Next response'],
    ['Same time','Shared clock: A 30 · B 30.','Next response'],
    ['B first','Shared clock: A 54 · B 51.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Clocks aligned');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyReplayWindow(page,activate,heading) {
  await activate('Load snapshot');
  await heading('Check retention');
  await activate('Back to feed');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Replay retained events','Replay 43–47.','Next response'],
    ['Load snapshot','Event 31 is outside retention.','Next response'],
    ['Already current','No later events exist.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Recovery matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyCaptionCues(page,activate,heading) {
  await activate('0–3 s');
  await heading('Check the cue interval');
  await activate('Back to track');
  await activate('1–4 s');
  await activate('No caption');
  await heading('Check the sample time');
  await activate('Back to track');
  await activate('Reset activity');
  for (const [slot,choice,detail,next] of [
    ['1–4 s','Door opens','Door opens is visible at 2 s.','Next response'],
    ['3–6 s','No caption','The cue has ended at 6 s.','Next response'],
    ['5–7 s','Bell rings','Bell rings is visible at 5 s.','Replay responses'],
  ]) {
    await activate(slot);
    await activate(choice);
    await heading('Caption track matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}