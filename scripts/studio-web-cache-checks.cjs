const assert = require('node:assert/strict');

module.exports = [
 ['C01-051','Freshness Clock','freshness-clock',verifyFreshness],
 ['C01-052','ETag Revalidation Desk','etag-revalidation-desk',verifyEtag],
 ['C01-053','Variant Match Rack','variant-match-rack',verifyVariant],
 ['C01-054','Cache Directive Workshop','cache-directive-workshop',verifyDirective],
 ['C01-055','Shared Cache Border','shared-cache-border',verifySharedBorder],
 ['C01-056','Byte Range Splicer','byte-range-splicer',verifyByteRanges],
 ['C01-057','Retry-After Switchboard','retry-after-switchboard',verifyRetryAfter],
 ['C01-058','Cache Eviction Shelf','cache-eviction-shelf',verifyEviction],
 ['C01-059','Stale Response Relay','stale-response-relay',verifyStale],
 ['C01-060','Asset Version Trail','asset-version-trail',verifyAssetVersions],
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
async function verifySharedBorder(page,activate,heading) {
  await activate('Check');
  await heading('Check the storage policy');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [caches,detail,next] of [
    [['Browser cache','Shared cache'],'Both caches may store this response.','Next response'],
    [['Browser cache'],'Only the browser cache may store this response.','Next response'],
    [[],'Neither cache may store this response.','Replay responses'],
  ]) {
    for (const cache of caches) await activate(cache);
    await activate('Check');
    await heading('Storage policy matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyByteRanges(page,activate,heading) {
  await activate('Check');
  await heading('Excerpt incomplete');
  await activate('Back to cache');
  await activate('206 · 15–19');
  await activate('Check');
  await heading('Check the range');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [spans,size,next] of [
    [['10–14','15–19'],10,'Next response'],
    [['100–105','106–111'],12,'Next response'],
    [['20–26','27–28','29–34'],15,'Replay responses'],
  ]) {
    for (const span of spans) await activate('206 · '+span);
    await activate('Check');
    await heading('Excerpt assembled');
    assert.equal(await page.locator('#result-detail').textContent(),size+' bytes assembled in order.');
    await activate(next);
  }
}
async function verifyRetryAfter(page,activate,heading) {
  await activate('Retry at 11');
  await heading('Retry too early');
  await activate('Back to cache');
  await activate('Retry at 15');
  await heading('An earlier retry fits');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [tick,next] of [[14,'Next response'],[30,'Next response'],[40,'Replay responses']]) {
    await activate('Retry at '+tick);
    await heading('Retry scheduled');
    assert.equal(await page.locator('#result-detail').textContent(),'The earliest retry is tick '+tick+'.');
    await activate(next);
  }
}

async function verifyEviction(page,activate,heading) {
  await activate('Install');
  await heading('Shelf is full');
  await activate('Back to cache');
  await activate(/^Map ·/);
  await activate('Install');
  await heading('More hits are possible');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [items,hits,next] of [
    [[/^Badge ·/,/^List ·/],6,'Next response'],
    [[/^Guide ·/],6,'Next response'],
    [[/^Notes ·/,/^Photo ·/],7,'Replay responses'],
  ]) {
    for (const item of items) await activate(item);
    await activate('Install');
    await heading('Shelf optimized');
    assert.equal(await page.locator('#result-detail').textContent(),'Retained '+hits+' expected hits. Maximum '+hits+'.');
    await activate(next);
  }
}
async function verifyStale(page,activate,heading) {
  await activate('Stale after error');
  await heading('Check the stale window');
  await activate('Back to cache');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Fresh copy','Still fresh.','Next response'],
    ['Stale + background refresh','Stale by 4 ticks.','Next response'],
    ['Stale after error','Stale by 15 ticks.','Next response'],
    ['Upstream outcome','Stale by 26 ticks.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Response use matched');
    assert.ok((await page.locator('#result-detail').textContent()).startsWith(detail));
    await activate(next);
  }
}

async function verifyAssetVersions(page,activate,heading) {
  await activate('Publish');
  await heading('Check the references');
  await activate('Back to cache');
  await activate('style-v1.css');
  await activate('Reset activity');
  for (const [css,script,next] of [
    ['style-v2.css','app-v1.js','Next response'],
    ['style-v1.css','app-v2.js','Next response'],
    ['style-v2.css','app-v2.js','Replay responses'],
  ]) {
    await activate(css);
    await activate(script);
    await activate('Publish');
    await heading('Asset references published');
    assert.equal(await page.locator('#result-detail').textContent(),'New page: '+css+' + '+script+'. The archive still points to both v1 files.');
    await activate(next);
  }
}