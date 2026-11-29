const assert = require('node:assert/strict');

module.exports = [
 ['C01-091','Offline Route Finder','offline-route-finder',verifyOfflineRoute],
 ['C01-092','Offline Draft Queue','offline-draft-queue',verifyOfflineDraft],
 ['C01-093','Reconnect Conflict Desk','reconnect-conflict-desk',verifyConflictDesk],
 ['C01-094','Download Resume Marker','download-resume-marker',verifyResumeMarker],
 ['C01-095','Offline Pack Selector','offline-pack-selector',verifyPack],
 ['C01-096','Connection Backoff Track','connection-backoff-track',verifyBackoff],
 ['C01-097','Outbox Receipt Recovery','outbox-receipt-recovery',verifyOutbox],
 ['C01-098','Saved State Checkpoint','saved-state-checkpoint',verifyCheckpoint],
 ['C01-099','Deferred Action Review','deferred-action-review',verifyDeferred],
 ['C01-100','Recovery Readiness Lab','recovery-readiness-lab',verifyReadiness],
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

async function verifyConflictDesk(page,activate,heading) {
  await activate('Map A · trail · field');
  await heading('Check the recovery choice');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [merge,next] of [
    ['Map B · trail · field','Next response'],
    ['Guide A · draft · team','Next response'],
    ['Notes B · draft · print','Replay responses'],
  ]) {
    await activate(merge);
    await heading('Recovery choice matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Merged: '+merge+'.');
    await activate(next);
  }
}

async function verifyResumeMarker(page,activate,heading) {
  await activate('Restart from byte 0');
  await heading('Check the recovery choice');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Resume at byte 256','Request Range: bytes=256- with the matching version validator.','Next response'],
    ['Restart from byte 0','Discard the partial copy and request the new representation.','Next response'],
    ['Keep complete copy','The saved representation is complete.','Replay responses'],
  ]) {
    await activate(choice);
    await heading('Recovery choice matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
async function verifyPack(page,activate,heading) {
  for (const [choice,detail] of [
    ['Map · 5 MB','The pack omits a required resource.'],
    ['Map + Guide + Photos · 12 MB','The pack exceeds the storage limit.'],
  ]) {
    await activate(choice);
    await heading('Check the pack');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for (const [choice,next] of [['Map + Guide · 8 MB','Next response'],['Notes + Index · 6 MB','Next response'],['Guide + Index · 5 MB','Replay responses']]) {
    await activate(choice);
    await heading('Offline pack ready');
    await activate(next);
  }
}

async function verifyBackoff(page,activate,heading) {
  await activate('1 → 3 → 7');
  await heading('Check the retry delays');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [timeline,next] of [['1 → 3','Next response'],['3 → 5 → 9','Next response'],['11','Replay responses']]) {
    await activate(timeline);
    await heading('Backoff schedule matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Retry at '+timeline+', then stop.');
    await activate(next);
  }
}
async function verifyOutbox(page,activate,heading) {
  await activate('Draft 102');
  await activate('Check');
  await heading('Check the recovery set');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [drafts,detail,next] of [
    [[101,103],'Resend: 101, 103.','Next response'],
    [[73],'Resend: 73.','Next response'],
    [[],'All drafts acknowledged.','Replay responses'],
  ]) {
    for (const draft of drafts) await activate('Draft '+draft);
    await activate('Check');
    await heading('Recovery set matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyCheckpoint(page,activate,heading) {
  await activate('Checkpoint 7 · Incomplete');
  await activate('Check');
  await heading('Check the recovery set');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [entries,next] of [
    [['Checkpoint 4','Change 8'],'Next response'],
    [['Checkpoint 5','Change 6'],'Next response'],
    [['Checkpoint 9','Change 11','Change 12'],'Replay responses'],
  ]) {
    for (const entry of entries) await activate(entry+' · Saved');
    await activate('Check');
    await heading('Recovery set matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Restore: '+entries.join(' → ')+'.');
    await activate(next);
  }
}
async function verifyDeferred(page,activate,heading) {
  await activate('Send note · T12 / R3');
  await activate('Check');
  await heading('Check the recovery set');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [actions,detail,next] of [
    [['Pin guide · T15 / R3','Save list · T14 / R3'],'Keep: Pin guide, Save list.','Next response'],
    [['Share card · T21 / R5'],'Keep: Share card.','Next response'],
    [[], 'Discard all actions.','Replay responses'],
  ]) {
    for (const action of actions) await activate(action);
    await activate('Check');
    await heading('Recovery set matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyReadiness(page,activate,heading) {
  await activate('Incomplete view R5');
  await activate('Check');
  await heading('Check this step');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choices,title,next] of [
    [['Saved view R4'],'Step cleared','Next step'],
    [['Server copy R6'],'Step cleared','Next step'],
    [['Sync note R6 · T18','Save map R6 · T25'],'Handoff complete','Replay lab'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Check');
    await heading(title);
    assert.equal(await page.locator('#result-detail').textContent(),choices.join(', ')+'.');
    await activate(next);
  }
}
