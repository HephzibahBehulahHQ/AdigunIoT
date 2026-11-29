const assert = require('node:assert/strict');

module.exports = [
 ['C01-061','Certificate Name Desk','certificate-name-desk',verifyCertificateName],
 ['C01-062','Trust Chain Assembly','trust-chain-assembly',verifyChain],
 ['C01-063','Certificate Calendar','certificate-calendar',verifyCalendar],
 ['C01-064','Trust Store Switchboard','trust-store-switchboard',verifyTrustStores],
 ['C01-065','Protocol Offer Rack','protocol-offer-rack',verifyOffers],
 ['C01-066','Identity Role Sorter','identity-role-sorter',verifyIdentityRoles],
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
async function verifyCalendar(page,activate,heading) {
  await activate('Expired');
  await heading('Check the dates');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [answer,next] of [
    ['Not yet valid','Next response'],['Valid at this time','Next response'],
    ['Valid at this time','Next response'],['Expired','Replay responses'],
  ]) {
    await activate(answer);
    await heading('Validity matched');
    assert.ok((await page.locator('#result-detail').textContent()).endsWith(answer.toLowerCase()+'.'));
    await activate(next);
  }
}

async function verifyTrustStores(page,activate,heading) {
  await activate('Check');
  await heading('Check the trust stores');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [clients,detail,next] of [
    [[/^Tablet ·/],'Tablet: trusts. Laptop: rejects.','Next response'],
    [[/^Tablet ·/,/^Laptop ·/],'Tablet: trusts. Laptop: trusts.','Next response'],
    [[],'Tablet: rejects. Laptop: rejects.','Replay responses'],
  ]) {
    for (const client of clients) await activate(client);
    await activate('Check');
    await heading('Trust decisions matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyOffers(page,activate,heading) {
  await activate('h2');
  await heading('Check both offers');
  await activate('Back to cards');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['http/1.1','The first shared protocol in server order is http/1.1.','Next response'],
    ['h2','The first shared protocol in server order is h2.','Next response'],
    ['No agreement','The lists have no protocol in common.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Offer matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyIdentityRoles(page,activate,heading) {
  await activate('Client · Tablet A');
  await heading('Check the identity role');
  await activate('Back to cards');
  await activate('Server · maps.example');
  await heading('Choose client identity');
  await activate('Reset activity');
  for (const [service,device,next] of [
    ['maps.example','Tablet A','Next response'],
    ['notes.example','Kiosk B','Next response'],
    ['studio.example','Panel C','Replay responses'],
  ]) {
    await activate('Server · '+service);
    await heading('Choose client identity');
    await activate('Client · '+device);
    await heading('Both identities matched');
    assert.equal(await page.locator('#result-detail').textContent(),service+' authenticated as server. '+device+' authenticated as client.');
    await activate(next);
  }
}