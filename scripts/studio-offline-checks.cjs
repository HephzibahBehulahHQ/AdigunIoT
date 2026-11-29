const assert = require('node:assert/strict');

module.exports = [
 ['C01-091','Offline Route Finder','offline-route-finder',verifyOfflineRoute],
 ['C01-092','Offline Draft Queue','offline-draft-queue',verifyOfflineDraft],
];

async function verifyOfflineRoute(page,activate,heading) {
  await activate('Network response');
  await heading('Check availability');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,next] of [['Map cache','Next response'],['Offline fallback','Next response'],['Network response','Replay responses']]) {
    await activate(choice);
    await heading('Route outcome matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Opened: '+choice.toLowerCase()+'.');
    await activate(next);
  }
}

async function verifyOfflineDraft(page,activate,heading) {
  await activate('Send Note');
  await heading('Check queue order');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [drafts,retry,next] of [
    [['Map','Note','Card'],null,'Next response'],
    [['Guide','Log','Image'],'Guide','Next response'],
    [['List','Memo','Poster'],'Memo','Replay responses'],
  ]) {
    for (const draft of drafts) {
      await activate('Send '+draft);
      if (draft===retry) {
        await heading('Temporary failure');
        assert.equal(await page.locator('#result-detail').textContent(),draft+' remains at the front.');
        await activate('Back to desk');
        await activate('Send '+draft);
      }
    }
    await heading('Draft queue sent');
    await activate(next);
  }
}
