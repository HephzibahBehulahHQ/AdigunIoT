const assert = require('node:assert/strict');

module.exports = [
 ['C01-081','Playback Buffer Dock','playback-buffer-dock',verifyPlaybackBuffer],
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
