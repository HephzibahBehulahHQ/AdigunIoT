const assert = require('node:assert/strict');
module.exports = [
  ['C03-001','Process Dispatch Desk','process-dispatch-desk',verifyProcessDispatch,'Computers & Operating Systems'],
];

async function verifyProcessDispatch(page,activate,heading) {
  await activate('Dispatch');
  await heading('Choose a process');
  await activate('Back to desk');
  assert.equal(await page.getByRole('button',{name:/^A ·/}).isDisabled(),true);
  await activate(/^B ·/);
  await activate('Dispatch');
  await activate(/^A ·/);
  await activate('Dispatch');
  await heading('An earlier job is ready');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [order,timeline,next] of [
    ['BCA','B T0–4 → C T4–6 → A T6–9','Next test'],
    ['ZYX','Z T0–3 → Y T3–5 → X T5–6','Next test'],
    ['MKL','M T0–3 → K T3–5 → L T5–6','Replay tests'],
  ]) {
    for (const id of order) {
      await activate(new RegExp('^'+id+' ·'));
      await activate('Dispatch');
    }
    await heading('Dispatch complete');
    assert.equal(await page.locator('#result-detail').textContent(),timeline);
    await activate(next);
  }
}
