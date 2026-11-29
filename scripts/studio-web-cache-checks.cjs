const assert = require('node:assert/strict');

module.exports = [
 ['C01-051','Freshness Clock','freshness-clock',verifyFreshness],
 ['C01-052','ETag Revalidation Desk','etag-revalidation-desk',verifyEtag],
];

async function verifyFreshness(page,activate,heading) {
  await activate('Revalidate');
  await heading('Check freshness');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [choice,next] of [
    ['Reuse response','Next response'],['Revalidate','Next response'],['Revalidate','Next response'],['Revalidate','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Cache decision matched');
    assert.match(await page.locator('#result-detail').textContent(),choice==='Revalidate'?/Revalidate the stored response/:/response is fresh/);
    await activate(next);
  }
}

async function verifyEtag(page,activate,heading) {
  await activate('200 · Current body');
  await heading('Check the tags');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['304 · No body','304. Retain the cached body tagged "map-2".','Next response'],
    ['200 · Current body','200. Store the returned body tagged "notes-2".','Next response'],
    ['304 · No body','304. Retain the cached body tagged "report-5".','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Response matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
