const assert = require('node:assert/strict');

module.exports = [
 ['C01-061','Certificate Name Desk','certificate-name-desk',verifyCertificateName],
 ['C01-062','Trust Chain Assembly','trust-chain-assembly',verifyChain],
];

async function verifyCertificateName(page,activate,heading) {
  await activate('orchard.example');
  await heading('Name mismatch');
  await activate('Back to names');
  await activate('Reset activity');
  for (const [name,host,next] of [
    ['maps.orchard.example','maps.orchard.example','Next response'],
    ['*.orchard.example','lab.orchard.example','Next response'],
    ['*.lab.orchard.example','north.lab.orchard.example','Next response'],
    ['orchard.example','orchard.example','Replay responses'],
  ]) {
    if (host==='north.lab.orchard.example' || host==='orchard.example') {
      await activate('*.orchard.example');
      await heading('Name mismatch');
      await activate('Back to names');
    }
    await activate(name);
    await heading('Certificate name matched');
    assert.equal(await page.locator('#result-detail').textContent(),name+' matches '+host+'.');
    await activate(next);
  }
}

async function verifyChain(page,activate,heading) {
  await activate('North Root → North Root');
  await activate('Check');
  await heading('Chain mismatch');
  await activate('Back to chain');
  await activate('Reset activity');
  for (const [issuer,anchor,detail,next] of [
    ['Atlas → North Root','North Root → North Root','map.example → Atlas → North Root.','Next response'],
    ['Pine → Cedar Root','Cedar Root → Cedar Root','notes.example → Pine → Cedar Root.','Next response'],
    ['Hill → Ridge Root','Ridge Root → Ridge Root','studio.example → Hill → Ridge Root.','Replay responses'],
  ]) {
    await activate(issuer);
    await activate(anchor);
    await activate('Check');
    await heading('Trust path assembled');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}