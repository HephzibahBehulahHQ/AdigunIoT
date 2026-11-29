const assert = require('node:assert/strict');
module.exports = [
  ['C03-001','Process Dispatch Desk','process-dispatch-desk',verifyProcessDispatch,'Computers & Operating Systems'],
  ['C03-002','Short Job Scheduler','short-job-scheduler',verifyShortJob,'Computers & Operating Systems'],
  ['C03-003','Round Robin Queue','round-robin-queue',verifyRoundRobin,'Computers & Operating Systems'],
  ['C03-004','Priority Dispatch Desk','priority-dispatch-desk',verifyPriorityDispatch,'Computers & Operating Systems'],
  ['C03-005','Preemption Timeline','preemption-timeline',verifyPreemption,'Computers & Operating Systems'],
  ['C03-006','Waiting Time Meter','waiting-time-meter',verifyWaitingTime,'Computers & Operating Systems'],
  ['C03-007','CPU Utilization Trace','cpu-utilization-trace',verifyCpuUtilization,'Computers & Operating Systems'],
  ['C03-008','Priority Aging Desk','priority-aging-desk',verifyPriorityAging,'Computers & Operating Systems'],
  ['C03-009','Time Slice Tuner','time-slice-tuner',verifyTimeSlice,'Computers & Operating Systems'],
  ['C03-010','Scheduling Policy Lab','scheduling-policy-lab',verifySchedulingPolicy,'Computers & Operating Systems'],
  ['C03-011','Virtual Address Split','virtual-address-split',verifyAddressSplit,'Computers & Operating Systems'],
  ['C03-012','Page Table Lookup','page-table-lookup',verifyPageTable,'Computers & Operating Systems'],
  ['C03-013','Physical Address Builder','physical-address-builder',verifyPhysicalAddress,'Computers & Operating Systems'],
  ['C03-014','Translation Cache Desk','translation-cache-desk',verifyTranslationCache,'Computers & Operating Systems'],
  ['C03-015','Least Recently Used Desk','least-recently-used-desk',verifyLeastRecentlyUsed,'Computers & Operating Systems'],
  ['C03-016','Clock Replacement Desk','clock-replacement-desk',verifyClockReplacement,'Computers & Operating Systems'],
  ['C03-017','Contiguous Allocation Desk','contiguous-allocation-desk',verifyContiguousAllocation,'Computers & Operating Systems'],
  ['C03-018','Page Write-Back Desk','page-write-back-desk',verifyWriteBack,'Computers & Operating Systems'],
  ['C03-019','Working Set Desk','working-set-desk',verifyWorkingSet,'Computers & Operating Systems'],
  ['C03-020','Page Fault Budget Lab','page-fault-budget-lab',verifyPageFaultBudget,'Computers & Operating Systems'],
  ['C03-021','File Block Map','file-block-map',verifyFileBlockMap,'Computers & Operating Systems'],
  ['C03-022','File Allocation Chain','file-allocation-chain',verifyAllocationChain,'Computers & Operating Systems'],
  ['C03-023','Directory Lookup Desk','directory-lookup-desk',verifyDirectoryLookup,'Computers & Operating Systems'],
  ['C03-024','Hard Link Lifetime Desk','hard-link-lifetime-desk',verifyHardLinkLifetime,'Computers & Operating Systems'],
  ['C03-025','Symbolic Link Resolver','symbolic-link-resolver',verifySymbolicLink,'Computers & Operating Systems'],
  ['C03-026','Journal Replay Desk','journal-replay-desk',verifyJournalReplay,'Computers & Operating Systems'],
  ['C03-027','Free Space Bitmap','free-space-bitmap',verifyFreeSpaceBitmap,'Computers & Operating Systems'],
  ['C03-028','Disk Seek Scheduler','disk-seek-scheduler',verifyDiskSeek,'Computers & Operating Systems'],
  ['C03-029','Snapshot Block Desk','snapshot-block-desk',verifySnapshotBlocks,'Computers & Operating Systems'],
  ['C03-030','Filesystem Recovery Lab','filesystem-recovery-lab',verifyFilesystemRecovery,'Computers & Operating Systems'],
  ['C03-031','Boot Sequence Desk','boot-sequence-desk',verifyBootSequence,'Computers & Operating Systems'],
  ['C03-032','Service Dependency Desk','service-dependency-desk',verifyServiceDependencies,'Computers & Operating Systems'],
  ['C03-033','Service Restart Desk','service-restart-desk',verifyServiceRestart,'Computers & Operating Systems'],
  ['C03-034','Service Startup Timing','service-startup-timing',verifyStartupTiming,'Computers & Operating Systems'],
  ['C03-035','Service Watchdog Desk','service-watchdog-desk',verifyWatchdog,'Computers & Operating Systems'],
  ['C03-036','Service Shutdown Desk','service-shutdown-desk',verifyShutdown,'Computers & Operating Systems'],
  ['C03-037','Boot Log Triage','boot-log-triage',verifyBootTriage,'Computers & Operating Systems'],
  ['C03-038','Boot Target Desk','boot-target-desk',verifyBootTarget,'Computers & Operating Systems'],
  ['C03-039','Restart Backoff Desk','restart-backoff-desk',verifyBackoff,'Computers & Operating Systems'],
  ['C03-040','Boot Recovery Lab','boot-recovery-lab',verifyBootRecovery,'Computers & Operating Systems'],
  ['C03-041','Input Polling Desk','input-polling-desk',verifyInputPolling,'Computers & Operating Systems'],
  ['C03-042','Interrupt Queue Desk','interrupt-queue-desk',verifyInterruptQueue,'Computers & Operating Systems'],
  ['C03-043','Interrupt Mask Desk','interrupt-mask-desk',verifyInterruptMask,'Computers & Operating Systems'],
  ['C03-044','DMA Transfer Desk','dma-transfer-desk',verifyDmaTransfer,'Computers & Operating Systems'],
  ['C03-045','Input Buffer Desk','input-buffer-desk',verifyInputBuffer,'Computers & Operating Systems'],
  ['C03-046','Output Batch Desk','output-batch-desk',verifyOutputBatch,'Computers & Operating Systems'],
  ['C03-047','Device Register Desk','device-register-desk',verifyDeviceRegister,'Computers & Operating Systems'],
  ['C03-048','Interrupt Latency Trace','interrupt-latency-trace',verifyInterruptLatency,'Computers & Operating Systems'],
  ['C03-049','Interrupt Coalescing Desk','interrupt-coalescing-desk',verifyInterruptCoalescing,'Computers & Operating Systems'],
  ['C03-050','Device I/O Lab','device-io-lab',verifyDeviceIo,'Computers & Operating Systems'],
  ['C03-051','Thread Interleaving Desk','thread-interleaving-desk',verifyThreadInterleaving,'Computers & Operating Systems'],
  ['C03-052','Mutex Lock Desk','mutex-lock-desk',verifyMutexLock,'Computers & Operating Systems'],
  ['C03-053','Semaphore Permit Desk','semaphore-permit-desk',verifySemaphore,'Computers & Operating Systems'],
  ['C03-054','Deadlock Order Desk','deadlock-order-desk',verifyDeadlockOrder,'Computers & Operating Systems'],
  ['C03-055','Producer Consumer Desk','producer-consumer-desk',verifyProducerConsumer,'Computers & Operating Systems'],
  ['C03-056','Barrier Sync Desk','barrier-sync-desk',verifyBarrier,'Computers & Operating Systems'],
  ['C03-057','Thread Join Desk','thread-join-desk',verifyThreadJoin,'Computers & Operating Systems'],
  ['C03-058','Reader Writer Desk','reader-writer-desk',verifyReaderWriter,'Computers & Operating Systems'],
  ['C03-059','Condition Wait Desk','condition-wait-desk',verifyConditionWait,'Computers & Operating Systems'],
  ['C03-060','Synchronization Pipeline Lab','synchronization-pipeline-lab',verifySyncPipeline,'Computers & Operating Systems'],
  ['C03-061','File Permission Desk','file-permission-desk',verifyFilePermission,'Computers & Operating Systems'],
  ['C03-062','Storage Quota Desk','storage-quota-desk',verifyStorageQuota,'Computers & Operating Systems'],
  ['C03-063','Owner Group Desk','owner-group-desk',verifyOwnerGroup,'Computers & Operating Systems'],
  ['C03-064','Memory Budget Desk','memory-budget-desk',verifyMemoryBudget,'Computers & Operating Systems'],
  ['C03-065','Read-Only Mount Desk','read-only-mount-desk',verifyReadOnlyMount,'Computers & Operating Systems'],
  ['C03-066','CPU Quota Desk','cpu-quota-desk',verifyCpuQuota,'Computers & Operating Systems'],
  ['C03-067','Process Limit Desk','process-limit-desk',verifyProcessLimit,'Computers & Operating Systems'],
  ['C03-068','Mount Namespace Desk','mount-namespace-desk',verifyMountNamespace,'Computers & Operating Systems'],
  ['C03-069','File Descriptor Desk','file-descriptor-desk',verifyFileDescriptors,'Computers & Operating Systems'],
  ['C03-070','Workspace Policy Lab','workspace-policy-lab',verifyWorkspacePolicy,'Computers & Operating Systems'],
  ['C03-071','Shell Pipeline Desk','shell-pipeline-desk',verifyShellPipeline,'Computers & Operating Systems'],
  ['C03-072','Stream Redirection Desk','stream-redirection-desk',verifyStreamRedirection,'Computers & Operating Systems'],
  ['C03-073','Exit Status Desk','exit-status-desk',verifyExitStatus,'Computers & Operating Systems'],
  ['C03-074','Shell Job Control Desk','shell-job-control-desk',verifyShellJobControl,'Computers & Operating Systems'],
  ['C03-075','Environment Export Desk','environment-export-desk',verifyEnvironmentExport,'Computers & Operating Systems'],
  ['C03-076','Filename Glob Desk','filename-glob-desk',verifyFilenameGlob,'Computers & Operating Systems'],
  ['C03-077','Shell Quoting Desk','shell-quoting-desk',verifyShellQuoting,'Computers & Operating Systems'],
  ['C03-078','Command Lookup Desk','command-lookup-desk',verifyCommandLookup,'Computers & Operating Systems'],
  ['C03-079','Background Wait Desk','background-wait-desk',verifyBackgroundWait,'Computers & Operating Systems'],
  ['C03-080','Shell Workflow Lab','shell-workflow-lab',verifyShellWorkflow,'Computers & Operating Systems'],
  ['C03-081','Bottleneck Trace Desk','bottleneck-trace-desk',verifyBottleneckTrace,'Computers & Operating Systems'],
  ['C03-082','Throughput Window Desk','throughput-window-desk',verifyThroughputWindow,'Computers & Operating Systems'],
  ['C03-083','Tail Latency Desk','tail-latency-desk',verifyTailLatency,'Computers & Operating Systems'],
  ['C03-084','Cache Hit Rate Desk','cache-hit-rate-desk',verifyCacheHitRate,'Computers & Operating Systems'],
  ['C03-085','Profiler Sample Desk','profiler-sample-desk',verifyProfilerSample,'Computers & Operating Systems'],
  ['C03-086','Memory Retention Desk','memory-retention-desk',verifyMemoryRetention,'Computers & Operating Systems'],
  ['C03-087','Benchmark Speedup Desk','benchmark-speedup-desk',verifyBenchmarkSpeedup,'Computers & Operating Systems'],
  ['C03-088','Error Budget Desk','error-budget-desk',verifyErrorBudget,'Computers & Operating Systems'],
  ['C03-089','Queue Capacity Desk','queue-capacity-desk',verifyQueueCapacity,'Computers & Operating Systems'],
  ['C03-090','Performance Diagnosis Lab','performance-diagnosis-lab',verifyPerformanceDiagnosis,'Computers & Operating Systems'],
  ['C03-091','Restore Point Desk','restore-point-desk',verifyRestorePoint,'Computers & Operating Systems'],
  ['C03-092','Replica Failover Desk','replica-failover-desk',verifyReplicaFailover,'Computers & Operating Systems'],
  ['C03-093','Recovery Objective Desk','recovery-objective-desk',verifyRecoveryObjectives,'Computers & Operating Systems'],
  ['C03-094','Safe Retry Desk','safe-retry-desk',verifySafeRetry,'Computers & Operating Systems'],
  ['C03-095','Backup Chain Desk','backup-chain-desk',verifyBackupChain,'Computers & Operating Systems'],
  ['C03-096','Write Quorum Desk','write-quorum-desk',verifyWriteQuorum,'Computers & Operating Systems'],
  ['C03-097','Circuit Breaker Desk','circuit-breaker-desk',verifyCircuitBreaker,'Computers & Operating Systems'],
  ['C03-098','Checkpoint Recovery Desk','checkpoint-recovery-desk',verifyCheckpointRecovery,'Computers & Operating Systems'],
  ['C03-099','Canary Rollout Desk','canary-rollout-desk',verifyCanaryRollout,'Computers & Operating Systems'],
  ['C03-100','Service Recovery Lab','service-recovery-lab',verifyServiceRecovery,'Computers & Operating Systems'],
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

async function verifyShortJob(page,activate,heading) {
  assert.equal(await page.getByRole('button',{name:/^A ·/}).isDisabled(),true);
  await activate(/^B ·/);
  await activate('Dispatch');
  await activate(/^C ·/);
  await activate('Dispatch');
  await heading('Check the ready queue');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [order,timeline,next] of [
    ['BAC','B T0–4 → A T4–5 → C T5–8','Next test'],
    ['ZYX','Z T0–3 → Y T3–5 → X T5–7','Next test'],
    ['MLK','M T0–2 → L T2–3 → K T3–6','Replay tests'],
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

async function verifyRoundRobin(page,activate,heading) {
  await activate(/^A ·/);
  await activate('Dispatch');
  await heading('Check queue order');
  await activate('Back to desk');
  await activate(/^B ·/);
  await activate('Dispatch');
  assert.equal(await page.locator('#state').textContent(),'Queue A → C → B');
  assert.equal(await page.getByRole('button',{name:'B · 1 ticks left'}).count(),1);
  await activate('Reset activity');
  for (const [order,timeline,next] of [
    ['BACB','B 2 → A 2 → C 1 → B 1 ticks.','Next test'],
    ['YXY','Y 1 → X 1 → Y 1 ticks.','Next test'],
    ['MKLM','M 3 → K 2 → L 3 → M 1 ticks.','Replay tests'],
  ]) {
    for (const id of order) {
      await activate(new RegExp('^'+id+' ·'));
      await activate('Dispatch');
    }
    await heading('Queue complete');
    assert.equal(await page.locator('#result-detail').textContent(),timeline);
    await activate(next);
  }
}

async function verifyPriorityDispatch(page,activate,heading) {
  assert.equal(await page.getByRole('button',{name:/^C ·/}).isDisabled(),true);
  await activate(/^B ·/);
  await activate('Dispatch');
  await activate(/^A ·/);
  await activate('Dispatch');
  await heading('Check dispatch priority');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [order,timeline,next] of [
    ['BCA','B T0–4 → C T4–7 → A T7–8','Next test'],
    ['ZYX','Z T0–3 → Y T3–6 → X T6–8','Next test'],
    ['MLK','M T0–2 → L T2–3 → K T3–6','Replay tests'],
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

async function verifyPreemption(page,activate,heading) {
  await activate(/^A ·/);
  await activate('Run segment');
  assert.equal(await page.locator('#task').textContent(),'CPU · T2');
  await activate('A · T0 / 2t · P1');
  await activate('Run segment');
  await heading('Recheck priority');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [order,timeline,next] of [
    ['ABA','A T0–2 → B T2–3 → A T3–5','Next test'],
    ['CCD','C T0–1 → C T1–3 → D T3–5','Next test'],
    ['EFGFE','E T0–1 → F T1–2 → G T2–3 → F T3–4 → E T4–7','Replay tests'],
  ]) {
    for (const id of order) {
      await activate(new RegExp('^'+id+' ·'));
      await activate('Run segment');
    }
    await heading('Timeline complete');
    assert.equal(await page.locator('#result-detail').textContent(),timeline);
    await activate(next);
  }
}

async function verifyWaitingTime(page,activate,heading) {
  await activate('T5 · B');
  await activate('Check wait');
  await heading('Check the ready intervals');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,detail,next] of [
    [['T0 · B','T3 · C'],'A waits 2 ticks at T0, T3.','Next test'],
    [['T1 · C','T3 · A'],'B waits 2 ticks at T1, T3.','Next test'],
    [['T3 · B','T4 · B'],'C waits 2 ticks at T3, T4.','Replay tests'],
  ]) {
    for (const tick of ticks) await activate(tick);
    await activate('Check wait');
    await heading('Waiting time matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyCpuUtilization(page,activate,heading) {
  await activate('T2 · Idle');
  await activate('Check usage');
  await heading('Check busy and idle ticks');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,usage,next] of [
    [[0,1,4,5,6],62.5,'Next test'],
    [[1,2,6],37.5,'Next test'],
    [[0,1,2,4,5,6,7],87.5,'Replay tests'],
  ]) {
    for (const tick of ticks) await activate(new RegExp('^T'+tick+' ·'));
    await activate('Check usage');
    await heading('Utilization matched');
    assert.equal(await page.locator('#result-detail').textContent(),ticks.length+' of 8 ticks busy · '+usage+'% utilization.');
    await activate(next);
  }
}

async function verifyPriorityAging(page,activate,heading) {
  await activate(/^A ·/);
  await activate('Dispatch');
  await heading('Check the aging boost');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [job,priority,wait,next] of [['B',6,8,'Next test'],['D',5,6,'Next test'],['G',4,7,'Replay tests']]) {
    await activate(new RegExp('^'+job+' ·'));
    await activate('Dispatch');
    await heading('Dispatch matched');
    assert.equal(await page.locator('#result-detail').textContent(),job+' has adjusted priority '+priority+'. Best: '+priority+' with '+wait+' ticks waiting.');
    await activate(next);
  }
}

async function verifyTimeSlice(page,activate,heading) {
  await activate('Run test');
  await heading('Choose a slice');
  await activate('Back to desk');
  await activate('1 tick');
  await activate('Run test');
  await heading('Check both limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [slice,response,switches,next] of [
    ['2 ticks',4,4,'Next test'],
    ['1 tick',2,8,'Next test'],
    ['3 ticks',6,3,'Replay tests'],
  ]) {
    await activate(slice);
    await activate('Run test');
    await heading('Time slice matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Max response '+response+'t · '+switches+' switches.');
    await activate(next);
  }
}

async function verifySchedulingPolicy(page,activate,heading) {
  await activate('Run test');
  await heading('Choose a policy');
  await activate('Back to desk');
  await activate('Arrival order');
  await activate('Run test');
  await heading('Compare all three limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [policy,detail,next] of [
    ['Round robin','Response 2t · Total 16t · A ends T8.','Next test'],
    ['Shortest job','Response 3t · Total 12t · A ends T8.','Next test'],
    ['Arrival order','Response 7t · Total 20t · A ends T5.','Replay tests'],
  ]) {
    await activate(policy);
    await activate('Run test');
    await heading('Policy matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyAddressSplit(page,activate,heading) {
  await activate('Check address');
  await heading('Choose an address split');
  await activate('Back to desk');
  await activate('Page 3 · Offset 2');
  await activate('Check address');
  await heading('Check the quotient and remainder');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [answer,detail,next] of [
    ['Page 2 · Offset 3','19 = 2 × 8 + 3.','Next test'],
    ['Page 2 · Offset 0','32 = 2 × 16 + 0.','Next test'],
    ['Page 0 · Offset 7','7 = 0 × 16 + 7.','Replay tests'],
  ]) {
    await activate(answer);
    await activate('Check address');
    await heading('Address split matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyPageTable(page,activate,heading) {
  await activate('Check lookup');
  await heading('Choose a lookup result');
  await activate('Back to desk');
  await activate('Frame 4');
  await activate('Check lookup');
  await heading('Check the page table');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [answer,detail,next] of [
    ['Frame 6','Page 2 maps to frame 6.','Next test'],
    ['Page fault','Page 1 is absent. Access raises a page fault.','Next test'],
    ['Frame 0','Page 0 maps to frame 0.','Replay tests'],
  ]) {
    await activate(answer);
    await activate('Check lookup');
    await heading('Lookup matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyPhysicalAddress(page,activate,heading) {
  await activate('Check address');
  await heading('Choose an address');
  await activate('Back to desk');
  await activate('Address 48');
  await activate('Check address');
  await heading('Check the frame and offset');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [address,detail,next] of [
    [51,'Frame 6: 6 × 8 + 3 = 51.','Next test'],
    [48,'Frame 3: 3 × 16 + 0 = 48.','Next test'],
    [7,'Frame 0: 0 × 8 + 7 = 7.','Replay tests'],
  ]) {
    await activate('Address '+address);
    await activate('Check address');
    await heading('Physical address matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTranslationCache(page,activate,heading) {
  const [hit,lookup,fault]=['TLB hit','Page-table lookup','Page fault'];
  await activate('Check access');
  await heading('Choose an outcome');
  await activate('Back to desk');
  await activate(hit);
  await activate('Check access');
  await heading('Check cache and residency');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [outcomes,next] of [
    [[lookup,lookup,hit,lookup,lookup,fault],'Next test'],
    [[lookup,fault,hit,lookup],'Next test'],
    [[fault,lookup,lookup,hit],'Replay tests'],
  ]) {
    for (const outcome of outcomes) {
      await activate(outcome);
      await activate('Check access');
    }
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),outcomes.length+' accesses resolved.');
    await activate(next);
  }
}


async function verifyLeastRecentlyUsed(page,activate,heading) {
  await activate('Replace page');
  await heading('Choose a page');
  await activate('Back to desk');
  await activate('Page 1');
  await activate('Replace page');
  await heading('Compare last access times');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [victim,tick,incoming,next] of [
    [2,1,4,'Next test'],
    [6,2,7,'Next test'],
    [9,0,0,'Replay tests'],
  ]) {
    await activate('Page '+victim);
    await activate('Replace page');
    await heading('Page replaced');
    assert.equal(await page.locator('#result-detail').textContent(),'Page '+victim+' was last used at T'+tick+'. Load page '+incoming+' into its frame.');
    await activate(next);
  }
}


async function verifyClockReplacement(page,activate,heading) {
  await activate('Frame 2 · R0');
  await activate('Give second chance');
  await heading('Follow the clock hand');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [clears,victim,next] of [
    [[1],2,'Next test'],
    [[3],1,'Next test'],
    [[2,3,1],2,'Replay tests'],
  ]) {
    for (const frame of clears) {
      await activate('Frame '+frame+' · R1');
      await activate('Give second chance');
      assert.equal(await page.getByRole('button',{name:'Frame '+frame+' · R0',exact:true}).count(),1);
    }
    await activate('Frame '+victim+' · R0');
    await activate('Replace page');
    await heading('Frame replaced');
    assert.equal(await page.locator('#result-detail').textContent(),'Frame '+victim+' had reference bit 0.');
    await activate(next);
  }
}


async function verifyContiguousAllocation(page,activate,heading) {
  await activate('Check allocation');
  await heading('Choose a start');
  await activate('Back to desk');
  await activate('0 · Free');
  await activate('Check allocation');
  await heading('Check the free runs');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['4 · Free','Blocks 4–6 can hold the request.','Next test'],
    ['No fit','No free run holds 3 blocks.','Next test'],
    ['6 · Free','Blocks 6–7 can hold the request.','Replay tests'],
  ]) {
    await activate(choice);
    await activate('Check allocation');
    await heading('Allocation matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifyWriteBack(page,activate,heading) {
  await activate('Check eviction');
  await heading('Choose an eviction action');
  await activate('Back to desk');
  await activate('Evict directly');
  await activate('Check eviction');
  await heading('Check the last write and sync');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Write back','Page A has unsaved changes. Write it back first.','Next test'],
    ['Evict directly','Page B is clean. Evict it directly.','Next test'],
    ['Write back','Page C has unsaved changes. Write it back first.','Next test'],
    ['Evict directly','Page D is clean. Evict it directly.','Replay tests'],
  ]) {
    await activate(choice);
    await activate('Check eviction');
    await heading('Eviction matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifyWorkingSet(page,activate,heading) {
  await activate('Page A');
  await activate('Check set');
  await heading('Check the recent window');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [pages,next] of [['BCD','Next test'],['AB','Next test'],['AD','Replay tests']]) {
    for (const pageName of pages) await activate('Page '+pageName);
    await activate('Check set');
    await heading('Working set matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Pages '+Array.from(pages).join(', ')+' · '+pages.length+' distinct pages.');
    await activate(next);
  }
}


async function verifyPageFaultBudget(page,activate,heading) {
  await activate('Run trace');
  await heading('Choose a frame budget');
  await activate('Back to desk');
  for (const [frames,title] of [[2,'Fault budget exceeded'],[4,'A smaller allocation fits']]) {
    await activate(frames+' frames');
    await activate('Run trace');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for (const [frames,count,limit,next] of [[3,3,3,'Next test'],[2,4,4,'Next test'],[4,4,4,'Replay tests']]) {
    await activate(frames+' frames');
    await activate('Run trace');
    await heading('Frame budget matched');
    assert.equal(await page.locator('#result-detail').textContent(),count+' faults with '+frames+' frames · Limit '+limit+'.');
    await activate(next);
  }
}


async function verifyFileBlockMap(page,activate,heading) {
  await activate('Check block');
  await heading('Choose a block');
  await activate('Back to desk');
  await activate('Disk block 7');
  await activate('Check block');
  await heading('Check the file block map');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [disk,logical,offset,next] of [[2,1,6,'Next test'],[0,2,0,'Next test'],[5,1,15,'Replay tests']]) {
    await activate('Disk block '+disk);
    await activate('Check block');
    await heading('Block found');
    assert.equal(await page.locator('#result-detail').textContent(),'Logical block '+logical+' maps to disk block '+disk+' at byte '+offset+'.');
    await activate(next);
  }
}


async function verifyAllocationChain(page,activate,heading) {
  await activate('2 → 9');
  await activate('Read block');
  await heading('Follow the block chain');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [blocks,next] of [[[7,2,9],'Next test'],[[6,0,4],'Next test'],[[8,2,5,10],'Replay tests']]) {
    for (const block of blocks) {
      await activate(new RegExp('^'+block+' →'));
      await activate('Read block');
    }
    await heading('File chain complete');
    assert.equal(await page.locator('#result-detail').textContent(),blocks.join(' → ')+' · End of file.');
    await activate(next);
  }
}


async function verifyDirectoryLookup(page,activate,heading) {
  await activate('shared/');
  await heading('Check the next path component');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [folders,file,inode,next] of [
    [['home','art'],'draft.txt',21,'Next test'],
    [['shared','logs'],'day.txt',51,'Next test'],
    [['shared','art'],'draft.txt',42,'Replay tests'],
  ]) {
    for (const folder of folders) await activate(folder+'/');
    await activate(file);
    await heading('File located');
    assert.equal(await page.locator('#result-detail').textContent(),'/'+folders.join('/')+'/'+file+' → inode '+inode+'.');
    await activate(next);
  }
}


async function verifyHardLinkLifetime(page,activate,heading) {
  await activate('Check unlink');
  await heading('Choose an outcome');
  await activate('Back to desk');
  await activate('Free storage');
  await activate('Check unlink');
  await heading('Check links and handles');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['Keep storage','Links 1 · Open handles 0 · Storage retained.','Next test'],
    ['Keep storage','Links 0 · Open handles 1 · Storage retained.','Next test'],
    ['Free storage','Links 0 · Open handles 0 · Storage freed.','Replay tests'],
  ]) {
    await activate(choice);
    await activate('Check unlink');
    await heading('Lifetime matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifySymbolicLink(page,activate,heading) {
  await activate('Resolve link');
  await heading('Choose a target');
  await activate('Back to desk');
  await activate('/home/art/draft.txt');
  await activate('Resolve link');
  await heading('Check the starting directory');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [path,next] of [['/home/draft.txt','Next test'],['/shared/report','Next test'],['/data/logs/today','Replay tests']]) {
    await activate(path);
    await activate('Resolve link');
    await heading('Target resolved');
    assert.equal(await page.locator('#result-detail').textContent(),'Resolved path '+path+'.');
    await activate(next);
  }
}


async function verifyJournalReplay(page,activate,heading) {
  await activate('Tx 2 · Prepare');
  await activate('Replay journal');
  await heading('Check transaction states');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [transactions,detail,next] of [
    [[1],'Replay Tx 1.','Next test'],
    [[2,3],'Replay Tx 2, Tx 3.','Next test'],
    [[],'No transactions need replay.','Replay tests'],
  ]) {
    for (const tx of transactions) await activate('Tx '+tx+' · Commit');
    await activate('Replay journal');
    await heading('Journal recovered');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifyFreeSpaceBitmap(page,activate,heading) {
  for (const block of [0,1,2]) await activate('Block '+block);
  await activate('Reserve blocks');
  await heading('Check the free bits');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [blocks,bitmap,next] of [
    [[0,2,7],'11111001','Next test'],
    [[3,7],'11111011','Next test'],
    [[1,4],'11111111','Replay tests'],
  ]) {
    for(const block of blocks) await activate('Block '+block);
    await activate('Reserve blocks');
    await heading('Blocks reserved');
    assert.equal(await page.locator('#result-detail').textContent(),'Updated bitmap '+bitmap+'.');
    await activate(next);
  }
}


async function verifyDiskSeek(page,activate,heading) {
  await activate('Track 13');
  await activate('Serve track');
  await heading('Check seek distance');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [tracks,distance,next] of [[[7,2,13],19,'Next test'],[[29,27,20,36],26,'Next test'],[[14,19,5,0],26,'Replay tests']]) {
    for(const track of tracks) {
      await activate('Track '+track);
      await activate('Serve track');
    }
    await heading('Queue served');
    assert.equal(await page.locator('#result-detail').textContent(),'Head moved '+distance+' tracks.');
    await activate(next);
  }
}


async function verifySnapshotBlocks(page,activate,heading) {
  await activate('Block C');
  await activate('Check snapshot');
  await heading('Check the first writes');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [copied,next] of [['AB','Next test'],['C','Next test'],['ABC','Replay tests']]){
    for(const block of copied) await activate('Block '+block);
    await activate('Check snapshot');
    await heading('Snapshot preserved');
    assert.equal(await page.locator('#result-detail').textContent(),copied.length+' new blocks · '+(3+copied.length)+' physical blocks total.');
    await activate(next);
  }
}


async function verifyFilesystemRecovery(page,activate,heading) {
  await activate('Block C');
  await activate('Check recovery');
  await heading('Check the recovered block map');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [blocks,detail,next] of [
    ['BD','File uses A, C · Reclaim B, D.','Next test'],
    ['A','File uses B, D · Reclaim A.','Next test'],
    ['AB','File uses C, D · Reclaim A, B.','Replay tests'],
  ]){
    for(const block of blocks) await activate('Block '+block);
    await activate('Check recovery');
    await heading('Filesystem reconciled');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifyBootSequence(page,activate,heading) {
  await activate('Kernel');
  await heading('Check the boot order');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [stages,next] of [
    [['Firmware','Bootloader','Kernel','Service manager'],'Next test'],
    [['Bootloader','Kernel','Initramfs','Root filesystem'],'Next test'],
    [['Kernel','Root filesystem','Service manager','Login service'],'Replay tests'],
  ]){
    for(const stage of stages) await activate(stage);
    await heading('Boot sequence matched');
    assert.equal(await page.locator('#result-detail').textContent(),stages.join(' → ')+'.');
    await activate(next);
  }
}


async function verifyServiceDependencies(page,activate,heading) {
  await activate(/^Dashboard ·/);
  await heading('Dependency offline');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [sequence,next] of [
    [['Network','Disk','Database','Dashboard'],'Next test'],
    [['Disk','Network','Backup'],'Next test'],
    [['Disk','Accounts','Login'],'Replay tests'],
  ]){
    for(const service of sequence) await activate(new RegExp('^'+service+' ·'));
    await heading('Services online');
    assert.equal(await page.locator('#result-detail').textContent(),sequence.join(' → ')+'.');
    await activate(next);
  }
}


async function verifyServiceRestart(page,activate,heading) {
  await activate('Check action');
  await heading('Choose an action');
  await activate('Back to desk');
  await activate('Leave stopped');
  await activate('Check action');
  await heading('Check the exit and retry budget');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [action,detail,next] of [
    ['Retry','Failure detected. Retry 1 of 2.','Next test'],
    ['Leave stopped','Clean exit. Leave the service stopped.','Next test'],
    ['Retry','Failure detected. Retry 2 of 2.','Next test'],
    ['Leave stopped','Retry limit reached. Leave the service stopped.','Replay tests'],
  ]){
    await activate(action);
    await activate('Check action');
    await heading('Restart policy matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}


async function verifyStartupTiming(page,activate,heading) {
  await activate('Check timing');
  await heading('Choose a finish time');
  await activate('Back to desk');
  await activate('Ready at T10');
  await activate('Check timing');
  await heading('Check the last dependency');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [start,finish,next] of [[5,8,'Next test'],[6,8,'Next test'],[4,5,'Replay tests']]){
    await activate('Ready at T'+finish);
    await activate('Check timing');
    await heading('Startup time matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Start T'+start+' · Finish T'+finish+'.');
    await activate(next);
  }
}


async function verifyWatchdog(page,activate,heading) {
  await activate('Check action');
  await heading('Choose an action');
  await activate('Back to desk');
  await activate('Restart service');
  await activate('Check action');
  await heading('Check the heartbeat age');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [action,age,timeout,next] of [
    ['Keep running',3,4,'Next test'],
    ['Restart service',4,4,'Next test'],
    ['Restart service',8,5,'Replay tests'],
  ]){
    await activate(action);
    await activate('Check action');
    await heading('Watchdog response matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Heartbeat age '+age+'t · Timeout '+timeout+'t · '+action+'.');
    await activate(next);
  }
}


async function verifyShutdown(page,activate,heading) {
  await activate(/^Disk ·/);
  await heading('A dependent is still online');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [sequence,next] of [
    [['Dashboard','Database','Disk','Network'],'Next test'],
    [['Backup','Network','Disk'],'Next test'],
    [['Login','Accounts','Disk'],'Replay tests'],
  ]){
    for(const service of sequence) await activate(new RegExp('^'+service+' ·'));
    await heading('Shutdown complete');
    assert.equal(await page.locator('#result-detail').textContent(),sequence.join(' → ')+'.');
    await activate(next);
  }
}


async function verifyBootTriage(page,activate,heading) {
  await activate('Check event');
  await heading('Choose an event');
  await activate('Back to desk');
  await activate('T2 · Services skipped');
  await activate('Check event');
  await heading('Check events in order');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [tick,event,next] of [[1,'Root mount refused','Next test'],[1,'Network timeout','Next test'],[2,'Login config invalid','Replay tests']]){
    await activate('T'+tick+' · '+event);
    await activate('Check event');
    await heading('Failure isolated');
    assert.equal(await page.locator('#result-detail').textContent(),'First failure at T'+tick+' · '+event+'.');
    await activate(next);
  }
}

async function verifyBootTarget(page,activate,heading) {
  await activate('Boot target');
  await heading('Choose a target');
  await activate('Back to desk');
  await activate('Rescue · Console');
  await activate('Boot target');
  await heading('Required service missing');
  assert.equal(await page.locator('#result-detail').textContent(),'Disk would stay offline.');
  await activate('Back to desk');
  await activate('Desktop · Console, Disk, Link, Display');
  await activate('Boot target');
  await heading('Extra services online');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [profile,next] of [['Local · Console, Disk','Next test'],['Rescue · Console','Next test'],['Network · Console, Disk, Link','Replay tests']]){
    await activate(profile);
    await activate('Boot target');
    await heading('Target ready');
    await activate(next);
  }
}

async function verifyBackoff(page,activate,heading) {
  await activate('Check retry');
  await heading('Choose a retry time');
  await activate('Back to desk');
  for(const [choice,title] of [['16 s','Too early'],['28 s','Retry could start sooner']]){
    await activate(choice);
    await activate('Check retry');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [choice,wait,next] of [['20 s',8,'Next test'],['40 s',10,'Next test'],['59 s',4,'Replay tests']]){
    await activate(choice);
    await activate('Check retry');
    await heading('Retry scheduled');
    assert.match(await page.locator('#result-detail').textContent(),new RegExp('^Wait '+wait+' s'));
    await activate(next);
  }
}

async function verifyBootRecovery(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('Link skipped');
  await activate('Apply');
  await heading('Review your choice');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [event,profile,time,next] of [
    ['Disk mount failed','Local · Disk','14 s','Next test'],
    ['Link timed out','Network · Disk, Link','27 s','Next test'],
    ['Display config failed','Desktop · Disk, Link, Display','41 s','Replay tests']
  ]){
    for(const choice of [event,profile,time]){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Service recovered');
    assert.match(await page.locator('#result-detail').textContent(),new RegExp('at '+time));
    await activate(next);
  }
}

async function verifyInputPolling(page,activate,heading) {
  await activate('Check poll');
  await heading('Choose a poll');
  await activate('Back to desk');
  for(const [choice,title] of [['4 ms','Input has not arrived'],['12 ms','An earlier poll can read it']]){
    await activate(choice);
    await activate('Check poll');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [time,wait,next] of [['8 ms',1,'Next test'],['10 ms',0,'Next test'],['15 ms',2,'Replay tests']]){
    await activate(time);
    await activate('Check poll');
    await heading('Input read');
    assert.equal(await page.locator('#result-detail').textContent(),'First read at '+time+' · Input waited '+wait+' ms.');
    await activate(next);
  }
}

async function verifyInterruptQueue(page,activate,heading) {
  await activate('Dispatch');
  await heading('Choose an interrupt');
  await activate('Back to desk');
  await activate('Storage · P2 · T1');
  await activate('Dispatch');
  await heading('Another interrupt goes first');
  await activate('Back to desk');
  await activate('Reset activity');
  const rounds=[
    ['Timer · P3 · T4','Storage · P2 · T1','Keyboard · P1 · T2'],
    ['Network · P2 · T2','Display · P2 · T4','Audio · P1 · T1'],
    ['Storage · P3 · T2','Timer · P3 · T5','Network · P2 · T1','Keyboard · P1 · T3']
  ];
  for(const [index,round] of rounds.entries()){
    for(const [position,choice] of round.entries()){
      await activate(choice);
      await activate('Dispatch');
      assert.equal(await page.locator('#state').textContent(),(round.length-position-1)+' of '+round.length+' pending');
    }
    await heading('Queue drained');
    await activate(index===rounds.length-1?'Replay tests':'Next test');
  }
}

async function verifyInterruptMask(page,activate,heading) {
  await activate('Apply mask');
  await heading('Adjust the mask');
  assert.equal(await page.locator('#result-detail').textContent(),'Unmask Keyboard. Mask Network.');
  await activate('Back to desk');
  await activate('Timer');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Timer',exact:true}).getAttribute('aria-pressed'),'true');
  for(const [toggles,next] of [
    [['Keyboard','Network'],'Next test'],
    [['Network','Keyboard'],'Next test'],
    [['Timer','Storage'],'Replay tests']
  ]){
    for(const line of toggles) await activate(line);
    await activate('Apply mask');
    await heading('Mask applied');
    await activate(next);
  }
}

async function verifyDmaTransfer(page,activate,heading) {
  await activate('Start DMA');
  await heading('Descriptor incomplete');
  await activate('Back to desk');
  for(const choice of ['Source · —','Destination · —','Destination · Buffer','Length · —']) await activate(choice);
  await activate('Start DMA');
  await heading('Descriptor mismatch');
  assert.equal(await page.locator('#result-detail').textContent(),'Check the destination against the requested transfer.');
  await activate('Back to desk');
  await activate('Reset activity');
  const cases=[
    [['Source · —','Destination · —','Length · —'],'16 bytes copied from Input to Buffer.','Next test'],
    [['Source · —','Source · Input','Destination · —','Destination · Buffer','Length · —','Length · 16'],'32 bytes copied from Buffer to Display.','Next test'],
    [['Source · —','Source · Input','Source · Buffer','Destination · —','Length · —','Length · 16','Length · 32'],'64 bytes copied from Audio to Buffer.','Replay tests']
  ];
  for(const [choices,message,next] of cases){
    for(const choice of choices) await activate(choice);
    await activate('Start DMA');
    await heading('Transfer complete');
    assert.equal(await page.locator('#result-detail').textContent(),message+' Completion interrupt raised.');
    await activate(next);
  }
}

async function verifyInputBuffer(page,activate,heading) {
  await activate('Check buffer');
  await heading('Choose the buffer contents');
  await activate('Back to desk');
  await activate('D B');
  await activate('Check buffer');
  await heading('Check the buffer order');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [remaining,dropped,next] of [['B D','C','Next test'],['Empty','B','Next test'],['B C D','E','Replay tests']]){
    await activate(remaining);
    await activate('Check buffer');
    await heading('Buffer traced');
    assert.equal(await page.locator('#result-detail').textContent(),'Remaining · '+remaining+'. Dropped · '+dropped+'.');
    await activate(next);
  }
}

async function verifyOutputBatch(page,activate,heading) {
  await activate('Flush');
  await heading('Choose a batch');
  await activate('Back to desk');
  for(const size of [1,1,3]){
    await activate('Send '+size);
    await activate('Flush');
  }
  await heading('Deadline missed');
  await activate('Back to desk');
  assert.equal(await page.locator('#task').textContent(),'4 records queued');
  await activate('Reset activity');
  for(const [batches,elapsed,next] of [
    [[4,2],10,'Next test'],
    [[3,3,1],10,'Next test'],
    [[4,1],11,'Replay tests']
  ]){
    for(const size of batches){
      await activate('Send '+size);
      await activate('Flush');
    }
    await heading('Output delivered');
    assert.equal(await page.locator('#result-detail').textContent(),'All records sent in '+elapsed+' ms.');
    await activate(next);
  }
}

async function verifyDeviceRegister(page,activate,heading) {
  await activate('Access register');
  await heading('Choose a register');
  await activate('Back to desk');
  await activate('0x28 · Output · Write');
  await activate('Access register');
  await heading('Check the register map');
  assert.equal(await page.locator('#result-detail').textContent(),'Use read access at 0x20 for Status.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,result,next] of [
    ['0x20 · Status · Read','Status returned Ready.','Next test'],
    ['0x24 · Input · Read','Input returned sample 42.','Next test'],
    ['0x28 · Output · Write','Output accepted value 7.','Next test'],
    ['0x2C · Control · Write','Control enabled the device.','Replay tests']
  ]){
    await activate(choice);
    await activate('Access register');
    await heading('Device access complete');
    assert.equal(await page.locator('#result-detail').textContent(),result);
    await activate(next);
  }
}

async function verifyInterruptLatency(page,activate,heading) {
  await activate('Measure');
  await heading('Choose two markers');
  await activate('Back to desk');
  await activate('2 μs · IRQ raised');
  await activate('9 μs · Handler returns');
  await activate('Measure');
  await heading('Check the event markers');
  await activate('Back to desk');
  await activate('9 μs · Handler returns');
  assert.equal(await page.locator('#state').textContent(),'1 / 2 events selected');
  await activate('Reset activity');
  for(const [raised,started,delay,next] of [[2,7,5,'Next test'],[6,8,2,'Next test'],[12,12,0,'Replay tests']]){
    await activate(started+' μs · Handler starts');
    await activate(raised+' μs · IRQ raised');
    await activate('Measure');
    await heading('Latency measured');
    assert.equal(await page.locator('#result-detail').textContent(),'Interrupt latency · '+delay+' μs.');
    await activate(next);
  }
}

async function verifyInterruptCoalescing(page,activate,heading) {
  await activate('Run trace');
  await heading('Choose a window');
  await activate('Back to desk');
  for(const [window,result] of [[6,'Latency limit exceeded'],[0,'Fewer interrupts possible']]){
    await activate(window+' ms window');
    await activate('Run trace');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [window,count,times,next] of [
    [4,2,'4, 12','Next test'],[2,2,'3, 7','Next test'],[6,1,'6','Replay tests']
  ]){
    await activate(window+' ms window');
    await activate('Run trace');
    await heading('Coalescing tuned');
    assert.equal(await page.locator('#result-detail').textContent(),count+' interrupts at '+times+' ms. Longest wait '+window+' ms.');
    await activate(next);
  }
}

async function verifyDeviceIo(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  for(const [wrong,right] of [['16 bytes','64 bytes'],['IRQ 4','IRQ 2'],['Storage','Display']]){
    await activate(wrong);
    await activate('Apply');
    await heading('Review your choice');
    await activate('Back to desk');
    await activate(right);
    await activate('Apply');
  }
  await heading('Sample delivered');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [length,line,output,next] of [
    ['64 bytes','IRQ 2','Display','Next test'],
    ['32 bytes','IRQ 4','Speaker','Next test'],
    ['16 bytes','IRQ 6','Storage','Replay tests']
  ]){
    for(const choice of [length,line,output]){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Sample delivered');
    assert.equal(await page.locator('#result-detail').textContent(),length+' delivered to '+output+' after '+line+' signaled completion.');
    await activate(next);
  }
}

async function verifyThreadInterleaving(page,activate,heading) {
  for(const move of ['A · Read','B · Read','A · Write 1','B · Write 1']) await activate(move);
  await heading('Target missed');
  assert.equal(await page.locator('#result-detail').textContent(),'Final counter 1. One increment was lost.');
  await activate('Retry round');
  for(const [moves,counter,next] of [
    [['A · Read','A · Write 1','B · Read','B · Write 2'],2,'Next test'],
    [['B · Read','A · Read','B · Write 5','A · Write 5'],5,'Next test'],
    [['B · Read','B · Write 9','A · Read','A · Write 10'],10,'Replay tests']
  ]){
    for(const move of moves) await activate(move);
    await heading('Target reached');
    assert.equal(await page.locator('#state').textContent(),'Shared counter · '+counter);
    await activate(next);
  }
  await activate('Reset activity');
  assert.equal(await page.locator('#state').textContent(),'Shared counter · 0');
}

async function verifyMutexLock(page,activate,heading) {
  for(const move of ['B · Acquire','B · Write','B · Release','A · Acquire','A · Write','A · Release']) await activate(move);
  await heading('Schedule missed');
  await activate('Retry round');
  for(const [first,second,next] of [['A','B','Next test'],['B','A','Next test'],['A','B','Replay tests']]){
    await activate(first+' · Acquire');
    await activate(second+' · Acquire');
    assert.equal(await page.getByRole('button',{name:second+' · Waiting',exact:true}).isDisabled(),true);
    await activate(first+' · Write');
    await activate(first+' · Release');
    assert.equal(await page.locator('#state').textContent(),'Lock · '+second+' | Writes · '+first);
    await activate(second+' · Write');
    await activate(second+' · Release');
    await heading('Schedule complete');
    await activate(next);
  }
}

async function verifySemaphore(page,activate,heading) {
  for(const move of ['A · Start','A · Finish','B · Start','B · Finish','C · Start','C · Finish']) await activate(move);
  await heading('Permit schedule missed');
  await activate('Retry round');
  for(const move of ['A · Start','B · Start','C · Start']) await activate(move);
  assert.equal(await page.getByRole('button',{name:'C · Waiting',exact:true}).isDisabled(),true);
  for(const move of ['A · Finish','C · Finish','B · Finish']) await activate(move);
  await heading('Permit schedule complete');
  await activate('Next test');
  for(const move of ['A · Start','B · Start','C · Start','A · Finish']) await activate(move);
  assert.equal(await page.locator('#state').textContent(),'Free · 0 | Waiting · C');
  for(const move of ['B · Finish','C · Finish']) await activate(move);
  await heading('Permit schedule complete');
  await activate('Next test');
  for(const move of ['A · Start','B · Start','A · Finish','C · Start','C · Finish','B · Finish']) await activate(move);
  await heading('Permit schedule complete');
  assert.equal(await page.locator('#result-detail').textContent(),'Peak permits in use · 2/2. No worker waited.');
  await activate('Replay tests');
}

async function verifyDeadlockOrder(page,activate,heading) {
  await activate('Run');
  await heading('Choose a lock order');
  await activate('Retry round');
  await activate('Y → X');
  await activate('Run');
  await heading('Deadlock detected');
  assert.equal(await page.locator('#result-detail').textContent(),'A holds X and waits for Y. B holds Y and waits for X.');
  await activate('Retry round');
  for(const [order,next] of [['X → Y','Next test'],['Cache → Log','Next test'],['Disk → Bus','Replay tests']]){
    await activate(order);
    await activate('Run');
    await heading('Both threads finished');
    await activate(next);
  }
}

async function verifyProducerConsumer(page,activate,heading) {
  await activate('Consume');
  await heading('Consumer blocked');
  await activate('Back to desk');
  await activate('Produce');
  await activate('Produce');
  await heading('Producer blocked');
  await activate('Back to desk');
  assert.equal(await page.locator('#state').textContent(),'Queue · A');
  await activate('Reset activity');
  for(const [moves,records,next] of [
    ['PCPCPC','A → B → C','Next test'],
    ['CCPPCC','A → B → C → D','Next test'],
    ['PPCPCPCCC','A → B → C → D → E','Replay tests']
  ]){
    for(const move of moves) await activate(move==='P'?'Produce':'Consume');
    await heading('Queue drained');
    assert.equal(await page.locator('#result-detail').textContent(),'Consumed · '+records+'.');
    await activate(next);
  }
}

async function verifyBarrier(page,activate,heading) {
  await activate('B · 2 left');
  await activate('B · 1 left');
  await heading('Worker arrived early');
  await activate('Retry round');
  for(const [moves,next] of [
    [['A1','C1','B2','B1'],'Next test'],
    [['B1','C1','A2','A1','A1','B1','C2','C1'],'Next test'],
    [['A2','B2','A1','B1','C1','A1','C2','C1','B2','B1'],'Replay tests']
  ]){
    for(const [index,[worker,work]] of moves.entries()){
      await activate(worker+' · '+work+' left');
      if(index===0&&moves.length===4){
        assert.equal(await page.getByRole('button',{name:'A · Waiting',exact:true}).isDisabled(),true);
        assert.equal(await page.locator('#state').textContent(),'Barrier · 1/3 arrived');
      }
    }
    await heading('Barrier cleared');
    await activate(next);
  }
}

async function verifyThreadJoin(page,activate,heading) {
  await activate('Publish');
  await heading('Results missing');
  await activate('Back to desk');
  await activate('Join A');
  assert.equal(await page.locator('#state').textContent(),'Coordinator waits for A');
  assert.equal(await page.getByRole('button',{name:'Publish',exact:true}).isDisabled(),true);
  await activate('B · 1 left');
  assert.equal(await page.locator('#state').textContent(),'Coordinator waits for A');
  await activate('A · 1 left');
  await activate('Join B');
  await activate('Publish');
  await heading('Report published');
  await activate('Next test');
  for(const [steps,result,next] of [
    [['Join C','C · 1 left','A · 2 left','A · 1 left','Join A'],'A, C','Next test'],
    [['Join A','A · 1 left','Join B','B · 2 left','B · 1 left','Join C','C · 2 left','C · 1 left'],'A, B, C','Replay tests']
  ]){
    for(const step of steps) await activate(step);
    await activate('Publish');
    await heading('Report published');
    assert.equal(await page.locator('#result-detail').textContent(),'Collected '+result+'.');
    await activate(next);
  }
}

async function verifyReaderWriter(page,activate,heading) {
  for(const move of ['A · Read','A · Release','B · Read','B · Release','W · Write','W · Release']) await activate(move);
  await heading('Access pattern missed');
  await activate('Retry round');
  for(const move of ['A · Read','B · Read','A · Release','B · Release','W · Write','W · Release']) await activate(move);
  await heading('Access pattern complete');
  await activate('Next test');
  for(const move of ['A · Read','B · Read','W · Write','A · Release']) await activate(move);
  assert.equal(await page.getByRole('button',{name:'W · Waiting',exact:true}).isDisabled(),true);
  await activate('B · Release');
  assert.equal(await page.locator('#state').textContent(),'Readers · 0 | Writer · Active');
  await activate('W · Release');
  await heading('Access pattern complete');
  await activate('Next test');
  await activate('W · Write');
  assert.equal(await page.getByRole('button',{name:'A · Read',exact:true}).isDisabled(),true);
  for(const move of ['W · Release','A · Read','A · Release','B · Read','B · Release']) await activate(move);
  await heading('Access pattern complete');
  await activate('Replay tests');
}

async function verifyConditionWait(page,activate,heading) {
  await activate('Consume');
  await heading('Queue is empty');
  await activate('Back to desk');
  await activate('Wait again');
  await activate('Wait again');
  await heading('An item is ready');
  await activate('Retry round');
  for(const [wait,remaining,next] of [[true,0,'Next test'],[true,1,'Next test'],[false,0,'Replay tests']]){
    if(wait) await activate('Wait again');
    await activate('Consume');
    await heading('Item consumed');
    assert.equal(await page.locator('#state').textContent(),'Queue · '+remaining+' | Mutex released');
    await activate(next);
  }
}

async function verifySyncPipeline(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('Barrier');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Protect the shared counter');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['Mutex','Barrier','Join'],'Next test'],
    [['Semaphore','Condition variable','Mutex'],'Next test'],
    [['Barrier','Semaphore','Join'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Pipeline synchronized');
    await activate(next);
  }
}

async function verifyFilePermission(page,activate,heading) {
  await activate('Read');
  await activate('Apply permissions');
  await heading('Adjust permissions');
  assert.equal(await page.locator('#result-detail').textContent(),'Grant Read. Remove Write.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [toggles,granted,next] of [
    [['Write'],'Read','Next test'],
    [['Write','Execute'],'Read and Write','Next test'],
    [['Execute'],'Execute','Replay tests']
  ]){
    for(const right of toggles) await activate(right);
    await activate('Apply permissions');
    await heading('Permissions applied');
    assert.equal(await page.locator('#result-detail').textContent(),'Granted '+granted+'.');
    await activate(next);
  }
}

async function verifyStorageQuota(page,activate,heading) {
  await activate('Check write');
  await heading('Choose a decision');
  await activate('Back to desk');
  await activate('Quota only');
  await activate('Check write');
  await heading('Check both limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [decision,summary,next] of [
    ['Allow','Write fits.','Next test'],
    ['Quota only','The quota blocks the write.','Next test'],
    ['Disk only','Disk capacity blocks the write.','Next test'],
    ['Both limits','Both limits block the write.','Replay tests']
  ]){
    await activate(decision);
    await activate('Check write');
    await heading('Write decision confirmed');
    assert.ok((await page.locator('#result-detail').textContent()).startsWith(summary));
    await activate(next);
  }
}

async function verifyOwnerGroup(page,activate,heading) {
  await activate('Check access');
  await heading('Choose a row and decision');
  await activate('Back to desk');
  await activate('Group · Read, Write');
  await activate('Allow');
  await activate('Check access');
  await heading('Review the access decision');
  assert.equal(await page.locator('#result-detail').textContent(),'Owner applies. Write is denied.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [row,decision,next] of [
    ['Owner · Read','Deny','Next test'],
    ['Group · Read, Write','Allow','Next test'],
    ['Other · None','Deny','Replay tests']
  ]){
    await activate(row);
    await activate(decision);
    await activate('Check access');
    await heading('Access decision confirmed');
    await activate(next);
  }
}

async function verifyMemoryBudget(page,activate,heading) {
  const configure=async(cache,indexer)=>{
    for(const [name,limit] of [['Cache',cache],['Indexer',indexer]]){
      for(let current=1;current<limit;current++) await activate(name+' · '+current+' GiB');
    }
  };
  await activate('Apply budget');
  await heading('Workload under budget');
  await activate('Back to desk');
  await configure(4,4);
  await activate('Apply budget');
  await heading('Host budget exceeded');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [cache,indexer,free,next] of [[2,4,0,'Next test'],[4,2,0,'Next test'],[1,3,1,'Replay tests']]){
    await configure(cache,indexer);
    await activate('Apply budget');
    await heading('Budget applied');
    assert.equal(await page.locator('#result-detail').textContent(),(cache+indexer)+' GiB assigned. '+free+' GiB remains unassigned.');
    await activate(next);
  }
}

async function verifyReadOnlyMount(page,activate,heading) {
  await activate('Check operation');
  await heading('Choose a policy decision');
  await activate('Back to desk');
  await activate('Mount only');
  await activate('Check operation');
  await heading('Check both policies');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['Allow','The operation is allowed.','Next test'],
    ['Mount only','The read-only mount blocks this write.','Next test'],
    ['File only','File permissions block this operation.','Next test'],
    ['Both policies','The mount and file permissions both block this write.','Replay tests']
  ]){
    await activate(choice);
    await activate('Check operation');
    await heading('Policy decision confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyCpuQuota(page,activate,heading) {
  await activate('Check period');
  await heading('Check each quota');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [a,b,remaining,next] of [
    [4,2,'A 2 / B 0','Next test'],
    [2,4,'A 0 / B 2','Next test'],
    [2,4,'A 2 / B 0','Replay tests']
  ]){
    for(const [name,used] of [['A',a],['B',b]]){
      for(let time=0;time<used;time+=2) await activate(name+' · '+time+' ms');
    }
    await activate('Check period');
    await heading('Period traced');
    assert.equal(await page.locator('#result-detail').textContent(),'CPU used · A '+a+' / B '+b+' ms. Remaining · '+remaining+' ms.');
    await activate(next);
  }
}

async function verifyProcessLimit(page,activate,heading) {
  await activate('Launch jobs');
  await heading('Slots still available');
  await activate('Back to desk');
  await activate('Import · 3');
  await activate('Index · 2');
  await activate('Launch jobs');
  await heading('Process limit exceeded');
  await activate('Back to desk');
  await activate('Index · 2');
  assert.equal(await page.locator('#state').textContent(),'Selected · 3 processes');
  await activate('Reset activity');
  for(const [jobs,limit,next] of [
    [['Import · 3','Report · 1'],7,'Next test'],
    [['Export · 3'],8,'Next test'],
    [['Search · 2','Sync · 3'],9,'Replay tests']
  ]){
    for(const job of jobs) await activate(job);
    await activate('Launch jobs');
    await heading('Jobs admitted');
    assert.equal(await page.locator('#result-detail').textContent(),'The group now uses all '+limit+' process slots.');
    await activate(next);
  }
}

async function verifyMountNamespace(page,activate,heading) {
  await activate('Resolve path');
  await heading('Choose a resource');
  await activate('Back to desk');
  await activate('Reports');
  await activate('Resolve path');
  await heading('Check the workspace');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['Samples','/data maps to Samples in workspace A.','Next test'],
    ['Reports','/data maps to Reports in workspace B.','Next test'],
    ['Missing','/logs is absent in workspace B.','Next test'],
    ['Scratch','/tmp maps to Scratch in workspace B.','Replay tests']
  ]){
    await activate(choice);
    await activate('Resolve path');
    await heading('Namespace resolved');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyFileDescriptors(page,activate,heading) {
  await activate('Open job files');
  await heading('Too few free handles');
  await activate('Back to desk');
  await activate('Log · Essential');
  await activate('Open job files');
  await heading('Essential handle selected');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [handles,detail,next] of [
    [['Temp · Spare'],'2 new handles opened. 5 of 5 slots in use.','Next test'],
    [['Preview · Spare','Scratch · Spare'],'3 new handles opened. 4 of 4 slots in use.','Next test'],
    [[], '1 new handle opened. 4 of 5 slots in use.','Replay tests']
  ]){
    for(const handle of handles) await activate(handle);
    await activate('Open job files');
    await heading('Job files opened');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyWorkspacePolicy(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('Mount policy');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Read a report');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['Allow','Descriptor limit','Storage quota'],'Next test'],
    [['Mount policy','Allow','File rights'],'Next test'],
    [['Allow','File rights','Descriptor limit'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Workspace reviewed');
    await activate(next);
  }
}

async function verifyShellPipeline(page,activate,heading) {
  await activate('Run pipeline');
  await heading('Choose two commands');
  await activate('Back to desk');
  for(const command of ['uniq','sort','Run pipeline']) await activate(command);
  await heading('Output differs');
  assert.equal(await page.locator('#result-detail').textContent(),'Output · A B B.');
  await activate('Back to desk');
  await activate('Undo');
  assert.equal(await page.locator('#state').textContent(),'Pipeline · uniq');
  await activate('Reset activity');
  for(const [first,second,output,next] of [
    ['sort','uniq','A B','Next test'],
    ['uniq','wc -l','3','Next test'],
    ['sort','uniq','A B C','Replay tests']
  ]){
    for(const command of [first,second,'Run pipeline']) await activate(command);
    await heading('Pipeline matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+'.');
    await activate(next);
  }
}

async function verifyStreamRedirection(page,activate,heading) {
  await activate('Run command');
  await heading('Routing differs');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,errors,next] of [
    ['Output file','Terminal','Next test'],
    ['Terminal','Error log','Next test'],
    ['Output file','Error log','Replay tests']
  ]){
    if(output==='Output file') await activate('stdout · Terminal');
    if(errors==='Error log'){
      await activate('stderr · Terminal');
      await activate('stderr · Output file');
    }
    await activate('Run command');
    await heading('Streams routed');
    assert.equal(await page.locator('#result-detail').textContent(),'Normal output → '+output+'. Errors → '+errors+'.');
    await activate(next);
  }
}

async function verifyExitStatus(page,activate,heading) {
  await activate('Run chain');
  await heading('Choose an operator');
  await activate('Back to desk');
  await activate('||');
  await activate('Run chain');
  await heading('Chain differs');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [op,detail,next] of [
    ['&&','Validate exited 0. Publish ran.','Next test'],
    ['||','Build exited 2. Show error ran.','Next test'],
    ['&&','Backup exited 1. Confirm was skipped.','Next test'],
    ['||','Sync exited 0. Retry was skipped.','Replay tests']
  ]){
    await activate(op);
    await activate('Run chain');
    await heading('Chain matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyShellJobControl(page,activate,heading) {
  await activate('bg');
  await heading('Command unavailable');
  await activate('Back to desk');
  assert.equal(await page.locator('#state').textContent(),'Job · Foreground');
  await activate('Reset activity');
  for(const [moves,trace,next] of [
    [['Ctrl+Z','bg'],'Foreground → Stopped → Background','Next test'],
    [['fg'],'Stopped → Foreground','Next test'],
    [['fg','Ctrl+Z'],'Background → Foreground → Stopped','Replay tests']
  ]){
    for(const move of moves) await activate(move);
    await heading('Job state matched');
    assert.equal(await page.locator('#result-detail').textContent(),trace+'.');
    await activate(next);
  }
}

async function verifyEnvironmentExport(page,activate,heading) {
  await activate('Launch child');
  await heading('Check exported variables');
  assert.equal(await page.locator('#result-detail').textContent(),'Inherited · FORMAT=Text.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [variables,detail,next] of [
    [['THEME=Slate','SCALE=2','FORMAT=Text'],'THEME=Slate, SCALE=2','Next test'],
    [['LOCALE=EN'],'FORMAT=CSV','Next test'],
    [['MODE=Demo','SCALE=3'],'None','Replay tests']
  ]){
    for(const variable of variables) await activate(variable);
    await activate('Launch child');
    await heading('Child environment matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Inherited · '+detail+'.');
    await activate(next);
  }
}

async function verifyFilenameGlob(page,activate,heading) {
  await activate('notes.csv');
  await activate('Check matches');
  await heading('Check the pattern');
  await activate('Back to desk');
  await activate('notes.csv');
  assert.equal(await page.locator('#state').textContent(),'Selected · 0');
  for(const [files,next] of [
    [['notes.txt','report.txt'],'Next test'],
    [['log1.csv','logA.csv'],'Next test'],
    [['draft.md','draft2.md'],'Next test'],
    [[], 'Replay tests']
  ]){
    for(const file of files) await activate(file);
    await activate('Check matches');
    await heading('Matches confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),'Matches · '+(files.join(', ')||'None')+'.');
    await activate(next);
  }
}

async function verifyShellQuoting(page,activate,heading) {
  await activate('Trace arguments');
  await heading('Choose a quoting form');
  await activate('Back to desk');
  await activate('Unquoted');
  await activate('Trace arguments');
  await heading('Arguments differ');
  assert.equal(await page.locator('#result-detail').textContent(),'Arguments · [Blue] [Sky].');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [form,args,next] of [
    ['Double quotes','[Blue Sky]','Next test'],
    ['Unquoted','[Red] [Leaf]','Next test'],
    ['Single quotes','[$LABEL]','Replay tests']
  ]){
    await activate(form);
    await activate('Trace arguments');
    await heading('Arguments matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Arguments · '+args+'.');
    await activate(next);
  }
}

async function verifyCommandLookup(page,activate,heading) {
  await activate('Resolve command');
  await heading('Choose a lookup result');
  await activate('Back to desk');
  await activate('System · Executable');
  await activate('Resolve command');
  await heading('Check PATH order');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['Tools · Executable','Tools supplies the first executable named render.','Next test'],
    ['System · Executable','System supplies the first executable named convert.','Next test'],
    ['Missing','No executable named archive was found.','Replay tests']
  ]){
    await activate(choice);
    await activate('Resolve command');
    await heading('Lookup resolved');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBackgroundWait(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose a trace');
  await activate('Back to desk');
  await activate('T2 · Status 0');
  await activate('Check trace');
  await heading('Trace differs');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [time,status,next] of [[5,0,'Next test'],[7,2,'Next test'],[8,1,'Replay tests']]){
    await activate('T'+time+' · Status '+status);
    await activate('Check trace');
    await heading('Wait traced');
    assert.equal(await page.locator('#result-detail').textContent(),'wait returns at T'+time+' with status '+status+'.');
    await activate(next);
  }
}

async function verifyShellWorkflow(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('uniq | wc -l');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Sort and deduplicate');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['sort | uniq','Redirect stdout','&&'],'Next test'],
    [['uniq | wc -l','Redirect stderr','||'],'Next test'],
    [['sort | uniq | wc -l','Redirect both',';'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Workflow complete');
    await activate(next);
  }
}

async function verifyBottleneckTrace(page,activate,heading) {
  await activate('Check stage');
  await heading('Choose a stage');
  await activate('Back to desk');
  await activate('Reply · 21–24 ms');
  await activate('Check stage');
  await heading('Compare stage durations');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['Read · 4–16 ms','Read took 12 ms.','Next test'],
    ['Compute · 16–27 ms','Compute took 11 ms.','Next test'],
    ['Queue · 20–29 ms','Queue took 9 ms.','Replay tests']
  ]){
    await activate(choice);
    await activate('Check stage');
    await heading('Bottleneck found');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyThroughputWindow(page,activate,heading) {
  await activate('Check rate');
  await heading('Choose a window');
  await activate('Back to desk');
  await activate('A · 12 jobs / 4 s');
  await activate('Check rate');
  await heading('Compare all rates');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,detail,next] of [
    [['A · 12 jobs / 4 s','B · 15 jobs / 5 s'],'A and B reached 3 jobs/s.','Next test'],
    [['B · 10 jobs / 2 s'],'B reached 5 jobs/s.','Next test'],
    [['C · 10 jobs / 2 s'],'C reached 5 jobs/s.','Replay tests']
  ]){
    for(const choice of choices) await activate(choice);
    await activate('Check rate');
    await heading('Throughput confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTailLatency(page,activate,heading) {
  await activate('Check p95');
  await heading('Choose a latency');
  await activate('Back to desk');
  await activate('90 ms × 1');
  await activate('Check p95');
  await heading('Check the nearest rank');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['40 ms × 1','Rank 19 of 20 is 40 ms.','Next test'],
    ['8 ms × 19','Rank 19 of 20 is 8 ms.','Next test'],
    ['60 ms × 1','Rank 10 of 10 is 60 ms.','Replay tests']
  ]){
    await activate(choice);
    await activate('Check p95');
    await heading('Tail latency confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyCacheHitRate(page,activate,heading) {
  await activate('Check threshold');
  await heading('Choose a verdict');
  await activate('Back to desk');
  await activate('Above target');
  await activate('Check threshold');
  await heading('Check the hit rate');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [verdict,detail,next] of [
    ['At target','18 hits out of 24 lookups gives 75%.','Next test'],
    ['Below target','32 hits out of 40 lookups gives 80%.','Next test'],
    ['Above target','45 hits out of 50 lookups gives 90%.','Replay tests']
  ]){
    await activate(verdict);
    await activate('Check threshold');
    await heading('Hit rate confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail+' '+verdict+'.');
    await activate(next);
  }
}

async function verifyProfilerSample(page,activate,heading) {
  await activate('Check profile');
  await heading('Choose a function');
  await activate('Back to desk');
  await activate('Main');
  await activate('Check profile');
  await heading('Check sample attribution');
  await activate('Back to desk');
  for(const [name,detail,next] of [
    ['Parse','Parse has 5 self samples.','Next test'],
    ['Main','Main has 9 inclusive samples.','Next test'],
    ['Encode','Encode has 4 self samples.','Replay tests']
  ]){
    await activate(name);
    await activate('Check profile');
    await heading('Profile confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyMemoryRetention(page,activate,heading) {
  await activate('Check trend');
  await heading('Choose a trend');
  await activate('Back to desk');
  await activate('Stable');
  await activate('Check trend');
  await heading('Review the baseline');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [trend,detail,next] of [
    ['Rising','Retained memory grew by 17 MiB. Investigate which allocations remain.','Next test'],
    ['Stable','Retained memory held at 28 MiB.','Next test'],
    ['Falling','Retained memory fell by 16 MiB.','Replay tests']
  ]){
    await activate(trend);
    await activate('Check trend');
    await heading('Trend confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBenchmarkSpeedup(page,activate,heading) {
  await activate('Check speedup');
  await heading('Choose a speedup');
  await activate('Back to desk');
  await activate('3×');
  await activate('Check speedup');
  await heading('Check the whole workload');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,detail,next] of [
    ['2×','80 ms before, 40 ms after. Overall speedup · 2×.','Next test'],
    ['1.33×','80 ms before, 60 ms after. Overall speedup · 1.33×.','Next test'],
    ['2.5×','50 ms before, 20 ms after. Overall speedup · 2.5×.','Replay tests']
  ]){
    await activate(choice);
    await activate('Check speedup');
    await heading('Speedup confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyErrorBudget(page,activate,heading) {
  await activate('Check budget');
  await heading('Choose a verdict');
  await activate('Back to desk');
  await activate('Over budget');
  await activate('Check budget');
  await heading('Review the failure budget');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [verdict,usage,next] of [
    ['Budget remains','8 of 10','Next test'],
    ['Budget exhausted','7 of 7','Next test'],
    ['Over budget','10 of 8','Replay tests']
  ]){
    await activate(verdict);
    await activate('Check budget');
    await heading('Budget confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),usage+' failures. '+verdict+'.');
    await activate(next);
  }
}

async function verifyQueueCapacity(page,activate,heading) {
  await activate('Run queue');
  await heading('Choose a capacity');
  await activate('Back to desk');
  for(const [capacity,result] of [[2,'Jobs still queued'],[5,'Lower capacity works']]){
    await activate(capacity+' jobs/tick');
    await activate('Run queue');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [capacity,trace,next] of [[3,'4 → 1 → 0','Next test'],[5,'0 → 0 → 0','Next test'],[4,'0 → 3 → 0','Replay tests']]){
    await activate(capacity+' jobs/tick');
    await activate('Run queue');
    await heading('Queue cleared');
    assert.equal(await page.locator('#result-detail').textContent(),'Backlog · '+trace+'. Minimum capacity · '+capacity+' jobs/tick.');
    await activate(next);
  }
}

async function verifyPerformanceDiagnosis(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('Compute delay');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Find the slow request stage');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['Queue delay','Backlog grows','Retention grows'],'Next test'],
    [['Compute delay','Capacity matched','Retention stable'],'Next test'],
    [['Stages tied','Spare capacity','Retention falls'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Diagnosis complete');
    await activate(next);
  }
}

async function verifyRestorePoint(page,activate,heading) {
  await activate('Restore');
  await heading('Choose a backup');
  await activate('Back to desk');
  for(const [choice,result] of [
    ['T8 · Verified','Newer backup available'],
    ['T15 · Failed check','Verification failed'],
    ['T17 · Verified','Snapshot too late']
  ]){
    await activate(choice);
    await activate('Restore');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [tick,distance,next] of [[12,4,'Next test'],[6,4,'Next test'],[5,15,'Replay tests']]){
    await activate('T'+tick+' · Verified');
    await activate('Restore');
    await heading('Restore point confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),'T'+tick+' is the newest verified point before the incident. '+distance+' ticks separate it from the incident.');
    await activate(next);
  }
}

async function verifyReplicaFailover(page,activate,heading) {
  await activate('Promote');
  await heading('Choose a failover action');
  await activate('Back to desk');
  for(const choice of ['A · 1 s · Offline','C · 4 s · Healthy']){
    await activate(choice);
    await activate('Promote');
    await heading('Review replica eligibility');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [choice,result,detail,next] of [
    ['B · 3 s · Healthy','Replica promoted','B is healthy and 3 s behind the primary.','Next test'],
    ['C · 2 s · Healthy','Replica promoted','C is healthy and 2 s behind the primary.','Next test'],
    ['Hold failover','Failover held','No healthy replica meets the 1 s lag limit.','Replay tests']
  ]){
    await activate(choice);
    await activate('Promote');
    await heading(result);
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyRecoveryObjectives(page,activate,heading) {
  await activate('Check plans');
  await heading('Choose a recovery plan');
  await activate('Back to desk');
  await activate('A · 8 / 3 min');
  await activate('B · 5 / 4 min');
  await activate('Check plans');
  await heading('Check both objectives');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,plans,next] of [
    [['A · 8 / 3 min'],'A','Next test'],
    [['A · 4 / 2 min','B · 5 / 1 min'],'A, B','Next test'],
    [['C · 6 / 0 min'],'C','Replay tests']
  ]){
    for(const choice of choices) await activate(choice);
    await activate('Check plans');
    await heading('Objectives met');
    assert.equal(await page.locator('#result-detail').textContent(),'Qualifying plans · '+plans+'.');
    await activate(next);
  }
}

async function verifySafeRetry(page,activate,heading) {
  await activate('Apply action');
  await heading('Choose a retry action');
  await activate('Back to desk');
  for(const [choice,detail,next] of [
    ['Replay unchanged','Volume remains at 40.','Next test'],
    ['Replay with same key','The stored result was returned. No duplicate item was added.','Next test'],
    ['Check operation record','The record confirms the original increment.','Replay tests']
  ]){
    if(choice==='Replay with same key'){
      await activate('Replay unchanged');
      await activate('Apply action');
      await heading('Review retry safety');
      assert.equal(await page.locator('#result-detail').textContent(),'A second item was added.');
      await activate('Back to desk');
    }
    await activate(choice);
    await activate('Apply action');
    await heading('Result recovered');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBackupChain(page,activate,heading) {
  await activate('Apply backup');
  await heading('Choose a backup');
  await activate('Back to desk');
  await activate('T3 · Needs T2');
  await activate('Apply backup');
  await heading('Parent backup needed');
  await activate('Back to desk');
  assert.equal(await page.locator('#state').textContent(),'Restored · None');
  for(const [steps,target,next] of [
    [['T1 · Full','T2 · Needs T1','T3 · Needs T2'],'T3','Next test'],
    [['T4 · Full','T5 · Needs T4'],'T5','Next test'],
    [['T4 · Full','T7 · Needs T4','T8 · Needs T7'],'T8','Replay tests']
  ]){
    for(const step of steps){
      await activate(step);
      await activate('Apply backup');
    }
    await heading('Restore chain complete');
    assert.equal(await page.locator('#state').textContent(),'Restored · '+target);
    await activate(next);
  }
}

async function verifyWriteQuorum(page,activate,heading) {
  await activate('Hold write');
  await activate('Check write');
  await heading('Quorum available');
  await activate('Back to desk');
  await activate('C · Offline');
  await activate('Check write');
  await heading('Offline replica selected');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,result,next] of [
    [['A · Reachable','B · Reachable'],'Write quorum formed','Next test'],
    [['A · Reachable','C · Reachable','E · Reachable'],'Write quorum formed','Next test'],
    [['Hold write'],'Write held','Replay tests']
  ]){
    for(const choice of choices) await activate(choice);
    await activate('Check write');
    await heading(result);
    await activate(next);
  }
}

async function verifyCircuitBreaker(page,activate,heading) {
  const failure='Closed · Request failed';
  const opened='Open · Request failed';
  const blocked='Open · Request blocked';
  const half='Half-open · Request blocked';
  const success='Closed · Request succeeded';
  const probe='Closed · Probe succeeded';
  for(const [states,next] of [
    [[failure,opened,blocked,half,probe,success],'Next test'],
    [[failure,success,failure,success],'Next test'],
    [[failure,opened,blocked,half,'Open · Probe failed',blocked,half,probe],'Replay tests']
  ]){
    for(const [tick,state] of states.entries()){
      await activate('Advance');
      assert.equal(await page.locator('#state').textContent(),'T'+(tick+1)+' · '+state);
    }
    await heading('Trace complete');
    await activate(next);
  }
  await activate('Advance');
  await activate('Reset activity');
  assert.equal(await page.locator('#state').textContent(),'T0 · Closed · Ready');
}

async function verifyCheckpointRecovery(page,activate,heading) {
  await activate('Run recovery');
  await heading('Choose an interval');
  await activate('Back to desk');
  for(const [interval,result] of [[4,'Replay limit exceeded'],[2,'Fewer checkpoints possible']]){
    await activate('Every '+interval+' steps');
    await activate('Run recovery');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [interval,step,replay,writes,next] of [
    [3,9,2,3,'Next test'],
    [4,12,1,3,'Next test'],
    [5,15,0,3,'Replay tests']
  ]){
    await activate('Every '+interval+' steps');
    await activate('Run recovery');
    await heading('Recovery plan confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),'Resume from step '+step+'. Replay · '+replay+' steps. Checkpoints written · '+writes+'.');
    await activate(next);
  }
}

async function verifyCanaryRollout(page,activate,heading) {
  await activate('Apply decision');
  await heading('Choose a rollout decision');
  await activate('Back to desk');
  await activate('Hold');
  await activate('Apply decision');
  await heading('Review the rollout evidence');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [decision,detail,next] of [
    ['Advance','Both metrics met their limits with enough samples.','Next test'],
    ['Hold','Collect 20 more samples before advancing.','Next test'],
    ['Roll back','p95 latency exceeded the limit.','Next test'],
    ['Roll back','Error rate exceeded the limit.','Replay tests']
  ]){
    await activate(decision);
    await activate('Apply decision');
    await heading('Rollout decision confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyServiceRecovery(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('T7');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#result-detail').textContent(),'T4 is the latest verified point before the incident.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['T4','Replay with same key','Advance'],'Next test'],
    [['T10','Check records','Hold'],'Next test'],
    [['T18','Repeat the set','Roll back'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Recovery complete');
    await activate(next);
  }
}
