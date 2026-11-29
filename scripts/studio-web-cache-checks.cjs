const assert = require('node:assert/strict');

module.exports = [
 ['C01-051','Freshness Clock','freshness-clock',verifyFreshness],
 ['C01-052','ETag Revalidation Desk','etag-revalidation-desk',verifyEtag],
 ['C01-053','Variant Match Rack','variant-match-rack',verifyVariant],
 ['C01-054','Cache Directive Workshop','cache-directive-workshop',verifyDirective],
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

async function verifyVariant(page,activate,heading) {
  await activate('en / gzip');
  await heading('Check the variant');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [choice,next] of [['en / br','Next response'],['fr / gzip','Next response'],['fr / br','Replay responses']]) {
    await activate(choice);
    await heading('Variant matched');
    await activate(next);
  }
  assert.match(await page.locator('#state').textContent(),/Accept-Encoding/);
}

async function verifyDirective(page,activate,heading) {
  await activate('no-store');
  await heading('Check the directive');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [choice,next] of [
    ['public, max-age=3600','Next response'],['no-store','Next response'],['no-cache','Next response'],['private, max-age=60','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Directive matched');
    assert.ok((await page.locator('#result-detail').textContent()).startsWith(choice));
    await activate(next);
  }
}