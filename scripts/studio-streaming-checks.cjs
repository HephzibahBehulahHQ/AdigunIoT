const assert = require('node:assert/strict');

module.exports = [
 ['C01-081','Playback Buffer Dock','playback-buffer-dock',verifyPlaybackBuffer],
 ['C01-082','Bitrate Ladder Bench','bitrate-ladder-bench',verifyBitrate],
 ['C01-083','Playlist Live Edge','playlist-live-edge',verifyLiveEdge],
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