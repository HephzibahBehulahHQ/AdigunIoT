const assert = require('node:assert/strict');

module.exports = [
 ['C02-002','Signal Strength Bench','signal-strength-bench',verifyStrength,'Signals & Wireless'],
 ['C02-003','Distance Loss Track','distance-loss-track',verifyDistance,'Signals & Wireless'],
 ['C02-004','Wall Loss Mapper','wall-loss-mapper',verifyWalls,'Signals & Wireless'],
 ['C02-005','Link Margin Meter','link-margin-meter',verifyMargin,'Signals & Wireless'],
 ['C02-006','Receiver Threshold Desk','receiver-threshold-desk',verifyThreshold,'Signals & Wireless'],
 ['C02-007','Coverage Survey Grid','coverage-survey-grid',verifySurvey,'Signals & Wireless'],
 ['C02-008','Relay Placement Board','relay-placement-board',verifyRelay,'Signals & Wireless'],
 ['C02-009','Fade Recovery Track','fade-recovery-track',verifyFade,'Signals & Wireless'],
 ['C02-010','Coverage Handoff Lab','coverage-handoff-lab',verifyHandoff,'Signals & Wireless'],
 ['C02-011','Wave Period Scope','wave-period-scope',verifyPeriod,'Signals & Wireless'],
 ['C02-012','Phase Alignment Desk','phase-alignment-desk',verifyPhase,'Signals & Wireless'],
 ['C02-013','Wave Interference Mixer','wave-interference-mixer',verifyInterference,'Signals & Wireless'],
 ['C02-014','Pulse Timing Gate','pulse-timing-gate',verifyTiming,'Signals & Wireless'],
 ['C02-015','Echo Distance Scope','echo-distance-scope',verifyEcho,'Signals & Wireless'],
 ['C02-016','Cycle Rate Divider','cycle-rate-divider',verifyDivider,'Signals & Wireless'],
 ['C02-017','Pulse Width Bench','pulse-width-bench',verifyPulseWidth,'Signals & Wireless'],
 ['C02-018','Sampling Rate Scope','sampling-rate-scope',verifySampling,'Signals & Wireless'],
 ['C02-019','Rising Edge Timeline','rising-edge-timeline',verifyEdges,'Signals & Wireless'],
 ['C02-020','Clock Window Lab','clock-window-lab',verifyClockWindow,'Signals & Wireless'],
 ['C02-021','Signal-to-Noise Match','signal-to-noise-match',verifySignalToNoise,'Signals & Wireless'],
 ['C02-022','Impulse Noise Filter','impulse-noise-filter',verifyImpulseFilter,'Signals & Wireless'],
 ['C02-023','Moving Average Window','moving-average-window',verifyMovingAverage,'Signals & Wireless'],
 ['C02-024','Passband Tuner','passband-tuner',verifyPassband,'Signals & Wireless'],
 ['C02-025','Notch Filter Desk','notch-filter-desk',verifyNotch,'Signals & Wireless'],
 ['C02-026','Gain and Clipping Desk','gain-and-clipping-desk',verifyGain,'Signals & Wireless'],
 ['C02-027','Quantization Staircase','quantization-staircase',verifyQuantization,'Signals & Wireless'],
 ['C02-028','Detection Threshold Bench','detection-threshold-bench',verifyDetection,'Signals & Wireless'],
 ['C02-029','Repeatability Meter','repeatability-meter',verifyRepeatability,'Signals & Wireless'],
 ['C02-030','Noise Recovery Lab','noise-recovery-lab',verifyNoiseRecovery,'Signals & Wireless'],
 ['C02-031','Amplitude Keying Bench','amplitude-keying-bench',verifyAmplitudeKeying,'Signals & Wireless'],
 ['C02-032','Frequency Keying Receiver','frequency-keying-receiver',verifyFrequencyKeying,'Signals & Wireless'],
 ['C02-033','Differential Phase Encoder','differential-phase-encoder',verifyDifferentialPhase,'Signals & Wireless'],
 ['C02-034','Constellation Decoder','constellation-decoder',verifyConstellation,'Signals & Wireless'],
 ['C02-035','Gray Code Loop','gray-code-loop',verifyGrayLoop,'Signals & Wireless'],
 ['C02-036','Symbol Rate Planner','symbol-rate-planner',verifySymbolRate,'Signals & Wireless'],
 ['C02-037','Manchester Transition Bench','manchester-transition-bench',verifyManchester,'Signals & Wireless'],
 ['C02-038','Parity Repair Bench','parity-repair-bench',verifyParityRepair,'Signals & Wireless'],
 ['C02-039','Symbol Clock Recovery','symbol-clock-recovery',verifySymbolClock,'Signals & Wireless'],
 ['C02-040','Adaptive Modulation Lab','adaptive-modulation-lab',verifyAdaptiveModulation,'Signals & Wireless'],
 ['C02-041','Antenna Heading Desk','antenna-heading-desk',verifyAntennaHeading,'Signals & Wireless'],
 ['C02-042','Polarization Match','polarization-match',verifyPolarization,'Signals & Wireless'],
 ['C02-043','Beamwidth Selector','beamwidth-selector',verifyBeamwidth,'Signals & Wireless'],
 ['C02-044','Antenna Null Finder','antenna-null-finder',verifyAntennaNull,'Signals & Wireless'],
 ['C02-045','Sector Coverage Planner','sector-coverage-planner',verifySector,'Signals & Wireless'],
 ['C02-046','Feedline Loss Planner','feedline-loss-planner',verifyFeedline,'Signals & Wireless'],
 ['C02-047','Roof Clearance Planner','roof-clearance-planner',verifyRoofClearance,'Signals & Wireless'],
 ['C02-048','Antenna Diversity Desk','antenna-diversity-desk',verifyDiversity,'Signals & Wireless'],
 ['C02-049','Downtilt Footprint Desk','downtilt-footprint-desk',verifyDowntilt,'Signals & Wireless'],
 ['C02-050','Antenna Coverage Lab','antenna-coverage-lab',verifyAntennaCoverage,'Signals & Wireless'],
 ['C02-051','Channel Airtime Survey','channel-airtime-survey',verifyChannelAirtime,'Signals & Wireless'],
 ['C02-052','Channel Overlap Desk','channel-overlap-desk',verifyOverlap,'Signals & Wireless'],
 ['C02-053','Airtime Window Scheduler','airtime-window-scheduler',verifyAirtimeWindow,'Signals & Wireless'],
 ['C02-054','Channel Bonding Desk','channel-bonding-desk',verifyBonding,'Signals & Wireless'],
 ['C02-055','Radio Airtime Split','radio-airtime-split',verifyAirtimeSplit,'Signals & Wireless'],
 ['C02-056','Guard Band Planner','guard-band-planner',verifyGuardBand,'Signals & Wireless'],
 ['C02-057','Fair Airtime Meter','fair-airtime-meter',verifyFairAirtime,'Signals & Wireless'],
 ['C02-058','Channel Switch Planner','channel-switch-planner',verifyChannelSwitch,'Signals & Wireless'],
 ['C02-059','Burst Budget Desk','burst-budget-desk',verifyBurstBudget,'Signals & Wireless'],
 ['C02-060','Coexistence Planning Lab','coexistence-planning-lab',verifyCoexistence,'Signals & Wireless'],
 ['C02-061','Wi-Fi Beacon Match','wifi-beacon-match',verifyWifiBeacon,'Signals & Wireless'],
 ['C02-062','Wi-Fi Association Track','wifi-association-track',verifyWifiAssociation,'Signals & Wireless'],
 ['C02-063','Roaming Margin Desk','roaming-margin-desk',verifyRoamingMargin,'Signals & Wireless'],
 ['C02-064','Roaming Stability Track','roaming-stability-track',verifyRoamingStability,'Signals & Wireless'],
 ['C02-065','Neighbor Scan Planner','neighbor-scan-planner',verifyNeighborScan,'Signals & Wireless'],
 ['C02-066','Access Point Capacity Desk','access-point-capacity-desk',verifyAccessCapacity,'Signals & Wireless'],
 ['C02-067','Connection Stage Inspector','connection-stage-inspector',verifyConnectionStage,'Signals & Wireless'],
 ['C02-068','Handoff Preparation Desk','handoff-preparation-desk',verifyHandoffPreparation,'Signals & Wireless'],
 ['C02-069','Roaming Packet Buffer','roaming-packet-buffer',verifyRoamingBuffer,'Signals & Wireless'],
 ['C02-070','Wi-Fi Roaming Lab','wifi-roaming-lab',verifyWifiRoamingLab,'Signals & Wireless'],
 ['C02-071','Bluetooth Discovery Desk','bluetooth-discovery-desk',verifyBluetoothDiscovery,'Signals & Wireless'],
 ['C02-072','Pairing Decision Bench','pairing-decision-bench',verifyPairingDecision,'Signals & Wireless'],
 ['C02-073','Bluetooth Transfer Mode Desk','bluetooth-transfer-mode-desk',verifyBluetoothMode,'Signals & Wireless'],
 ['C02-074','Bluetooth Payload Budget','bluetooth-payload-budget',verifyBluetoothPayload,'Signals & Wireless'],
 ['C02-075','Connection Interval Planner','connection-interval-planner',verifyConnectionInterval,'Signals & Wireless'],
 ['C02-076','Bluetooth Scan Window','bluetooth-scan-window',verifyBluetoothScanWindow,'Signals & Wireless'],
 ['C02-077','Bluetooth Fragment Recovery','bluetooth-fragment-recovery',verifyBluetoothFragments,'Signals & Wireless'],
 ['C02-078','Bluetooth Indication Pacer','bluetooth-indication-pacer',verifyIndicationPacer,'Signals & Wireless'],
 ['C02-079','Bluetooth Event Batcher','bluetooth-event-batcher',verifyBluetoothBatch,'Signals & Wireless'],
 ['C02-080','Bluetooth Transfer Lab','bluetooth-transfer-lab',verifyBluetoothTransferLab,'Signals & Wireless'],
 ['C02-081','Telemetry Duty Cycle Desk','telemetry-duty-cycle-desk',verifyTelemetryDutyCycle,'Signals & Wireless'],
 ['C02-082','Telemetry Wake Batcher','telemetry-wake-batcher',verifyTelemetryWakeBatch,'Signals & Wireless'],
 ['C02-083','Telemetry Freshness Desk','telemetry-freshness-desk',verifyTelemetryFreshness,'Signals & Wireless'],
 ['C02-084','Telemetry Change Reporter','telemetry-change-reporter',verifyTelemetryChange,'Signals & Wireless'],
 ['C02-085','Telemetry Buffer Sizer','telemetry-buffer-sizer',verifyTelemetryBuffer,'Signals & Wireless'],
 ['C02-086','Telemetry Retry Budget','telemetry-retry-budget',verifyTelemetryRetry,'Signals & Wireless'],
 ['C02-087','Telemetry Duplicate Filter','telemetry-duplicate-filter',verifyTelemetryDuplicates,'Signals & Wireless'],
 ['C02-088','Telemetry Report Interval','telemetry-report-interval',verifyTelemetryInterval,'Signals & Wireless'],
 ['C02-089','Telemetry Outage Recovery','telemetry-outage-recovery',verifyTelemetryOutage,'Signals & Wireless'],
 ['C02-090','Telemetry Planning Lab','telemetry-planning-lab',verifyTelemetryPlan,'Signals & Wireless'],
 ['C02-091','Packet Delivery Bench','packet-delivery-bench',verifyPacketDelivery,'Signals & Wireless'],
 ['C02-092','Latency Median Desk','latency-median-desk',verifyLatencyMedian,'Signals & Wireless'],
 ['C02-093','Delay Variation Trace','delay-variation-trace',verifyDelayVariation,'Signals & Wireless'],
 ['C02-094','Burst Loss Trace','burst-loss-trace',verifyBurstLoss,'Signals & Wireless'],
 ['C02-095','Link Retest Desk','link-retest-desk',verifyLinkRetest,'Signals & Wireless'],
 ['C02-096','Goodput Load Bench','goodput-load-bench',verifyGoodputLoad,'Signals & Wireless'],
 ['C02-097','Link Loss Isolation','link-loss-isolation',verifyLinkLossIsolation,'Signals & Wireless'],
 ['C02-098','Signal & Noise Diagnosis','signal-noise-diagnosis',verifySignalNoiseDiagnosis,'Signals & Wireless'],
 ['C02-099','Directional Link Test','directional-link-test',verifyDirectionalLink,'Signals & Wireless'],
 ['C02-100','Wireless Acceptance Lab','wireless-acceptance-lab',verifyWirelessAcceptance,'Signals & Wireless'],
];

async function verifyStrength(page,activate,heading) {
  await activate('C · -72 dBm');
  await heading('Compare the readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [reading,power,next] of [
    ['A · -68 dBm',-68,'Next test'],
    ['B · -60 dBm',-60,'Next test'],
    ['C · -63 dBm',-63,'Replay tests'],
  ]) {
    await activate(reading);
    await heading('Signal selected');
    assert.equal(await page.locator('#result-detail').textContent(),'Strongest usable reading: '+power+' dBm.');
    await activate(next);
  }
}

async function verifyDistance(page,activate,heading) {
  await activate('Move farther →');
  await activate('Check position');
  await heading('Check the range');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.match(await page.locator('#state').textContent(),/^2 m/);
  for (const [steps,metres,next] of [
    [2,8,'Next test'],
    [1,4,'Next test'],
    [3,16,'Replay tests'],
  ]) {
    for (let step=0;step<steps;step++) await activate('Move farther →');
    await activate('Check position');
    await heading('Receiver placed');
    assert.equal(await page.locator('#result-detail').textContent(),'Farthest usable point: '+metres+' m.');
    await activate(next);
    assert.match(await page.locator('#state').textContent(),/^2 m/);
  }
}

async function verifyWalls(page,activate,heading) {
  await activate('North path');
  await heading('Compare the wall losses');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [route,loss,next] of [
    ['East',8,'Next test'],
    ['South',7,'Next test'],
    ['North',6,'Replay tests'],
  ]) {
    await activate(route+' path');
    await heading('Path mapped');
    assert.equal(await page.locator('#result-detail').textContent(),route+' loses '+loss+' dB. Lowest path loss: '+loss+' dB.');
    await activate(next);
  }
}

async function verifyMargin(page,activate,heading) {
  await activate('C · -72 / -76');
  await activate('Check links');
  await heading('Check the link margins');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choices,detail,next] of [
    [['A · -64 / -71','B · -69 / -75'],'Usable links: A, B.','Next test'],
    [['C · -63 / -75'],'Usable links: C.','Next test'],
    [[], 'No link meets its limit.','Replay tests'],
  ]) {
    for (const choice of choices) await activate(choice);
    await activate('Check links');
    await heading('Margin set matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyThreshold(page,activate,heading) {
  await activate('Check assignments');
  await heading('Check the sensitivity');
  await activate('Back to desk');
  await activate('Reset activity');
  const limits=[-64,-72,-80];
  for (const [signals,receivers,next] of [
    [[-59,-64,-74],[0,1,2],'Next test'],
    [[-66,-58,-73],[1,0,2],'Next test'],
    [[-75,-61,-67],[2,0,1],'Replay tests'],
  ]) {
    for (const [row,signal] of signals.entries()) {
      for (let choice=0;choice<receivers[row];choice++) {
        await activate(signal+' dBm → R'+(choice+1)+' ('+limits[choice]+' dBm)');
      }
    }
    await activate('Check assignments');
    await heading('Receivers matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Best fits: '+receivers.map(receiver=>'R'+(receiver+1)).join(' · ')+'.');
    await activate(next);
  }
}

async function verifySurvey(page,activate,heading) {
  const squares=['A1','A2','A3','B1','B2','B3'];
  const measure=async()=> {
    for (const square of squares) await activate(square);
    await heading('Mark the coverage gaps');
  };
  assert.ok(await page.getByRole('button',{name:'Check survey'}).isDisabled());
  await measure();
  await activate('B1 · -72 dBm');
  await activate('Check survey');
  await heading('Check the marked squares');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [gaps,detail,next] of [
    [['A2 · -75 dBm','B2 · -81 dBm'],'A2, B2','Next test'],
    [['A1 · -71 dBm','B1 · -75 dBm'],'A1, B1','Next test'],
    [['B1 · -78 dBm'],'B1','Replay tests'],
  ]) {
    await measure();
    for (const gap of gaps) await activate(gap);
    await activate('Check survey');
    await heading('Survey matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Coverage gaps: '+detail+'.');
    await activate(next);
  }
}

async function verifyRelay(page,activate,heading) {
  await activate('West · -68 / -80');
  await heading('Check both legs');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [site,detail,next] of [
    ['Center · -73 / -74','Center clears both legs at -73 and -74 dBm.','Next test'],
    ['West · -64 / -67','West clears both legs at -64 and -67 dBm.','Next test'],
    ['East · -77 / -71','East clears both legs at -77 and -71 dBm.','Replay tests'],
  ]) {
    await activate(site);
    await heading('Relay connected');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyFade(page,activate,heading) {
  await activate(/^A · -64/);
  await heading('Check the weakest sample');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [trace,low,next] of [
    ['B',-73,'Next test'],['A',-69,'Next test'],['C',-77,'Replay tests'],
  ]) {
    await activate(new RegExp('^'+trace+' ·'));
    await heading('Trace stayed usable');
    assert.equal(await page.locator('#result-detail').textContent(),trace+' stays usable. Lowest sample: '+low+' dBm.');
    await activate(next);
  }
}

async function verifyHandoff(page,activate,heading) {
  await activate('South hall · B');
  await heading('Connection dropped');
  await activate('Back to desk');
  await activate('North hall · A');
  await heading('Continue to the destination');
  await activate('Alcove · A');
  await heading('Handoff incomplete');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [waypoint,destination,next] of [
    ['Center hall','Lobby','Next test'],
    ['Crossing','Exit','Next test'],
    ['Doorway','Yard','Replay tests'],
  ]) {
    await activate(waypoint+' · A + B');
    assert.equal(await page.locator('#state').textContent(),'Connected to B');
    await activate(destination+' · B');
    await heading('Handoff complete');
    assert.equal(await page.locator('#result-detail').textContent(),'The receiver reached '+destination+' on access point B.');
    await activate(next);
    assert.equal(await page.locator('#state').textContent(),'Connected to A');
  }
}

async function verifyPeriod(page,activate,heading) {
  await activate('4 ticks');
  await heading('Check the peak spacing');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [period,peaks,next] of [
    [3,'2, 5, 8, 11','Next test'],[4,'1, 5, 9','Next test'],[5,'0, 5, 10','Replay tests'],
  ]) {
    assert.ok(await page.getByRole('img',{name:'Wave peaks at ticks '+peaks}).isVisible());
    await activate(period+' ticks');
    await heading('Period measured');
    assert.equal(await page.locator('#result-detail').textContent(),'Matching peaks are '+period+' ticks apart.');
    await activate(next);
  }
}

async function verifyPhase(page,activate,heading) {
  await activate('Check phase');
  await heading('Adjust the phase');
  await activate('Back to desk');
  await activate('Advance blue wave');
  await activate('Reset activity');
  assert.ok(await page.getByRole('img',{name:'Blue wave peak at tick 3'}).isVisible());
  for (const [steps,peak,next] of [
    [2,1,'Next test'],[3,3,'Next test'],[1,2,'Replay tests'],
  ]) {
    for (let step=0;step<steps;step++) await activate('Advance blue wave');
    assert.ok(await page.getByRole('img',{name:'Blue wave peak at tick '+peak}).isVisible());
    await activate('Check phase');
    await heading('Peaks aligned');
    await activate(next);
  }
}

async function verifyInterference(page,activate,heading) {
  await activate('Set wave B to 4');
  await activate('Check mix');
  await heading('Adjust wave B');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [value,target,next] of [[-2,1,'Next test'],[2,4,'Next test'],[-4,0,'Replay tests']]) {
    await activate('Set wave B to '+value);
    await activate('Check mix');
    await heading('Target matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Combined amplitude '+target+'. Target '+target+'.');
    await activate(next);
  }
}

async function verifyTiming(page,activate,heading) {
  await activate('Open at tick 2');
  await activate('Open gate');
  await heading('Gate missed the pulse');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [tick,next] of [[4,'Next test'],[5,'Next test'],[3,'Replay tests']]) {
    await activate('Open at tick '+tick);
    await activate('Open gate');
    await heading('Pulse received');
    assert.equal(await page.locator('#result-detail').textContent(),'Gate at tick '+tick+'. Pulse arrived at tick '+tick+'.');
    await activate(next);
  }
}

async function verifyEcho(page,activate,heading) {
  await activate('68 m');
  await heading('Check the round trip');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [elapsed,metres,next] of [
    [200,34,'Next test'],[400,68,'Next test'],[100,17,'Next test'],[300,51,'Replay tests'],
  ]) {
    assert.ok(await page.getByRole('img',{name:'Pulse sent at 0 milliseconds and returned at '+elapsed+' milliseconds'}).isVisible());
    await activate(metres+' m');
    await heading('Reflector located');
    assert.equal(await page.locator('#result-detail').textContent(),'One-way time: '+(elapsed/2)+' ms. Reflector: '+metres+' m.');
    await activate(next);
  }
}

async function verifyDivider(page,activate,heading) {
  await activate('Divide by 5');
  await activate('Check rate');
  await heading('Adjust the divider');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Divide by 2',exact:true}).getAttribute('aria-pressed'),'true');
  for (const [input,divisor,output,next] of [[12,4,3,'Next test'],[18,3,6,'Next test'],[20,2,10,'Replay tests']]) {
    await activate('Divide by '+divisor);
    await activate('Check rate');
    await heading('Rate matched');
    assert.equal(await page.locator('#result-detail').textContent(),input+' Hz ÷ '+divisor+' = '+output.toFixed(1)+' Hz.');
    await activate(next);
  }
}

async function verifyPulseWidth(page,activate,heading) {
  assert.ok(await page.getByRole('button',{name:'9 ticks',exact:true}).isDisabled());
  await activate('4 ticks');
  await activate('Check pulse');
  await heading('Adjust the pulse width');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.ok(await page.getByRole('img',{name:'High ticks: 1 of 8'}).isVisible());
  for (const [width,period,duty,next] of [
    [2,8,25,'Next test'],[6,10,60,'Next test'],[9,12,75,'Replay tests'],
  ]) {
    await activate(width+' ticks');
    assert.ok(await page.getByRole('img',{name:'High ticks: '+width+' of '+period}).isVisible());
    await activate('Check pulse');
    await heading('Duty cycle matched');
    assert.equal(await page.locator('#result-detail').textContent(),width+' of '+period+' ticks high · '+duty.toFixed(1)+'%.');
    await activate(next);
  }
}

async function verifySampling(page,activate,heading) {
  await activate('6 samples/s');
  await activate('Check sampling');
  await heading('Check the sample rate');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.match(await page.locator('#state').textContent(),/4 samples\/s selected/);
  for (const [rate,boundary,next] of [[8,6,'Next test'],[10,8,'Next test'],[12,10,'Replay tests']]) {
    await activate(rate+' samples/s');
    await activate('Check sampling');
    await heading('Sampling rate matched');
    assert.equal(await page.locator('#result-detail').textContent(),'The lowest available rate above '+boundary+' samples/s is '+rate+' samples/s.');
    await activate(next);
  }
}

async function verifyEdges(page,activate,heading) {
  await activate('T3 · High');
  await activate('Check edges');
  await heading('Check the transitions');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,next] of [[[2,5],'Next test'],[[2],'Next test'],[[1,3,5],'Replay tests']]) {
    for (const tick of ticks) await activate('T'+tick+' · High');
    await activate('Check edges');
    await heading('Edges matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Rising ticks: '+ticks.join(', ')+'.');
    await activate(next);
  }
}

async function verifyClockWindow(page,activate,heading) {
  await activate('Read at tick 2');
  await activate('Check window');
  await heading('Adjust the read tick');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [tick,next] of [[3,'Next test'],[4,'Next test'],[2,'Replay tests']]) {
    await activate('Read at tick '+tick);
    await activate('Check window');
    await heading('Read window matched');
    const range='T'+(tick-1)+'–T'+(tick+1);
    assert.equal(await page.locator('#result-detail').textContent(),'Possible read range '+range+'. Stable range '+range+'.');
    await activate(next);
  }
}

async function verifySignalToNoise(page,activate,heading) {
  await activate('C · -54 / -61');
  await heading('Compare the noise floors');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [reading,channel,snr,next] of [
    ['B · -62 / -80','B',18,'Next test'],['A · -69 / -95','A',26,'Next test'],['C · -70 / -88','C',18,'Replay tests'],
  ]) {
    await activate(reading);
    await heading('Channel selected');
    assert.equal(await page.locator('#result-detail').textContent(),channel+' has '+snr+' dB SNR. Best available: '+snr+' dB.');
    await activate(next);
  }
}

async function verifyImpulseFilter(page,activate,heading) {
  await activate('Mean');
  assert.match(await page.locator('#state').textContent(),/9.3$/);
  await activate('Check output');
  await heading('Try a different filter');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.match(await page.locator('#state').textContent(),/19$/);
  for (const [target,next] of [[5,'Next test'],[7,'Next test'],[11,'Replay tests']]) {
    await activate('Median');
    await activate('Check output');
    await heading('Sample recovered');
    assert.equal(await page.locator('#result-detail').textContent(),'Median output: '+target+'. Target: '+target+'.');
    await activate(next);
  }
}

async function verifyMovingAverage(page,activate,heading) {
  await activate('Last 3');
  await activate('Check window');
  await heading('Adjust the window');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Last 2',exact:true}).getAttribute('aria-pressed'),'true');
  for (const [size,target,next] of [[4,6,'Next test'],[3,4,'Next test'],[2,6,'Replay tests']]) {
    await activate('Last '+size);
    await activate('Check window');
    await heading('Smoothed value matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Last '+size+' samples average '+target.toFixed(1)+'.');
    await activate(next);
  }
}

async function verifyPassband(page,activate,heading) {
  await activate('Low · 0–3');
  await activate('Check passband');
  await heading('Adjust the passband');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Wide · 0–12'}).getAttribute('aria-pressed'),'true');
  for (const [band,tone,next] of [
    ['Mid · 3–7',4,'Next test'],['High · 7–12',9,'Next test'],['Low · 0–3',2,'Replay tests'],
  ]) {
    await activate(band);
    await activate('Check passband');
    await heading('Tone isolated');
    assert.equal(await page.locator('#result-detail').textContent(),'Passed: '+tone+' kHz.');
    await activate(next);
  }
}

async function verifyNotch(page,activate,heading) {
  await activate('Notch 2 kHz');
  await activate('Check notch');
  await heading('Move the notch');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.locator('.choices [aria-pressed=true]').count(),0);
  for (const [notch,remaining,next] of [
    [5,'2, 7','Next test'],[3,'6, 8','Next test'],[8,'3, 5','Replay tests'],
  ]) {
    await activate('Notch '+notch+' kHz');
    await activate('Check notch');
    await heading('Interference removed');
    assert.equal(await page.locator('#result-detail').textContent(),'Remaining tones: '+remaining+' kHz.');
    await activate(next);
  }
}

async function verifyGain(page,activate,heading) {
  await activate('Gain 5');
  assert.match(await page.locator('#state').textContent(),/Clipped$/);
  await activate('Check gain');
  await heading('Adjust the gain');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Gain 1',exact:true}).getAttribute('aria-pressed'),'true');
  for (const [gain,peak,limit,next] of [[4,8,8,'Next test'],[3,9,10,'Next test'],[2,8,9,'Replay tests']]) {
    await activate('Gain '+gain);
    await activate('Check gain');
    await heading('Gain matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Amplified peak '+peak+'. Limit '+limit+'.');
    await activate(next);
  }
}

async function verifyQuantization(page,activate,heading) {
  await activate('Level 6');
  await heading('Compare the levels');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [level,error,next] of [[8,1,'Next test'],[12,1,'Next test'],[18,2,'Replay tests']]) {
    await activate('Level '+level);
    await heading('Sample quantized');
    assert.equal(await page.locator('#result-detail').textContent(),'Nearest level: '+level+'. Error: '+error+'.');
    await activate(next);
  }
}

async function verifyDetection(page,activate,heading) {
  await activate('Check detection');
  await heading('Adjust the threshold');
  assert.equal(await page.locator('#result-detail').textContent(),'False alarms: 1. Missed signals: 0.');
  await activate('Back to desk');
  await activate('Threshold 8');
  await activate('Check detection');
  await heading('Adjust the threshold');
  assert.equal(await page.locator('#result-detail').textContent(),'False alarms: 0. Missed signals: 1.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [value,next] of [[6,'Next test'],[4,'Next test'],[7,'Replay tests']]) {
    await activate('Threshold '+value);
    await activate('Check detection');
    await heading('Detection matched');
    assert.equal(await page.locator('#result-detail').textContent(),'False alarms: 0. Missed signals: 0.');
    await activate(next);
  }
}

async function verifyRepeatability(page,activate,heading) {
  await activate('B · 11 / 11 / 11');
  await heading('Compare the meter readings');
  assert.equal(await page.locator('#result-detail').textContent(),'B has mean 11 and spread 0.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [meter,reading,mean,spread,next] of [
    ['A','9 / 10 / 11',10,2,'Next test'],['B','19 / 20 / 21',20,2,'Next test'],['C','30 / 30 / 30',30,0,'Replay tests'],
  ]) {
    await activate(meter+' · '+reading);
    await heading('Repeatability matched');
    assert.equal(await page.locator('#result-detail').textContent(),meter+' has mean '+mean+' and spread '+spread+'.');
    await activate(next);
  }
}

async function verifyNoiseRecovery(page,activate,heading) {
  await activate('Check receiver');
  await heading('Tune the receiver');
  await activate('Back to desk');
  await activate('Median filter');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Raw center'}).getAttribute('aria-pressed'),'true');
  for (const [noise,signal,threshold,next] of [[2,5,4,'Next test'],[4,7,6,'Next test'],[5,8,8,'Replay tests']]) {
    await activate('Median filter');
    await activate('Threshold '+threshold);
    await activate('Check receiver');
    await heading('Signal recovered');
    assert.equal(await page.locator('#result-detail').textContent(),'Filtered noise '+noise+'. Filtered signal '+signal+'. Threshold '+threshold+'.');
    await activate(next);
  }
}

async function verifyAmplitudeKeying(page,activate,heading) {
  await activate('S2 · 1');
  await activate('Decode frame');
  await heading('Adjust the amplitudes');
  assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded 0100.');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.locator('.choices button[aria-pressed=true]').count(),0);
  for (const [frame,next] of [['1010','Next test'],['0110','Next test'],['1101','Replay tests']]) {
    for (const [position,bit] of [...frame].entries()) {
      if (bit==='1') await activate('S'+(position+1)+' · 1');
    }
    await activate('Decode frame');
    await heading('Frame decoded');
    assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded '+frame+'.');
    await activate(next);
  }
}

async function verifyFrequencyKeying(page,activate,heading) {
  await activate('Symbol 1, 2 kHz, decoded 0');
  await activate('Decode frame');
  await heading('Check the frequency mapping');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.locator('.choices button[aria-pressed=true]').count(),0);
  for (const [frame,next] of [['0110','Next test'],['1011','Next test'],['0010','Replay tests']]) {
    for (const [slot,bit] of [...frame].entries()) {
      if(bit==='1') await activate('Symbol '+(slot+1)+', 5 kHz, decoded 0');
    }
    await activate('Decode frame');
    await heading('Frame received');
    assert.equal(await page.locator('#result-detail').textContent(),'Decoded '+frame+'. Expected '+frame+'.');
    await activate(next);
  }
}

async function verifyDifferentialPhase(page,activate,heading) {
  await activate('S2 · 0°');
  await activate('Decode frame');
  await heading('Check the phase changes');
  assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded 0110. Target 1011.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [frame,initial,changes,next] of [
    ['1011',0,[1,2,4],'Next test'],
    ['0101',180,[2,3],'Next test'],
    ['1100',0,[1],'Replay tests'],
  ]) {
    for (const slot of changes) await activate('S'+slot+' · '+initial+'°');
    await activate('Decode frame');
    await heading('Phase frame decoded');
    assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded '+frame+'. Target '+frame+'.');
    await activate(next);
  }
}

async function verifyConstellation(page,activate,heading) {
  await activate('Lower right · 10');
  await heading('Check the quadrant');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [quadrant,bits,next] of [
    ['Upper right','00','Next test'],['Upper left','01','Next test'],
    ['Lower left','11','Next test'],['Lower right','10','Replay tests'],
  ]) {
    await activate(quadrant+' · '+bits);
    await heading('Symbol decoded');
    assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded '+bits+'.');
    await activate(next);
  }
}

async function verifyGrayLoop(page,activate,heading) {
  await activate('11');
  await heading('Two bits changed');
  await activate('Back to desk');
  await activate('Check loop');
  await heading('Complete the loop');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [loop,next] of [
    [['00','01','11','10'],'Next test'],[['11','10','00','01'],'Next test'],
    [['01','11','10','00'],'Replay tests'],
  ]) {
    for (const symbol of loop.slice(1)) await activate(symbol);
    await activate('Check loop');
    await heading('Gray loop complete');
    assert.equal(await page.locator('#result-detail').textContent(),loop.concat(loop[0]).join(' → '));
    await activate(next);
  }
}

async function verifySymbolRate(page,activate,heading) {
  await activate('Check mode');
  await heading('Check the symbol rate');
  await activate('Back to desk');
  await activate('8-PSK · 3 bits/symbol');
  await activate('Check mode');
  await heading('Check the symbol rate');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [mode,bits,rate,next] of [
    ['QPSK',2,600,'Next test'],['8-PSK',3,800,'Next test'],['BPSK',1,1000,'Replay tests'],
  ]) {
    await activate(mode+' · '+bits+' bits/symbol');
    await activate('Check mode');
    await heading('Symbol rate matched');
    assert.equal(await page.locator('#result-detail').textContent(),mode+' needs '+rate+' symbols/s. Link limit: '+rate+'.');
    await activate(next);
  }
}

async function verifyManchester(page,activate,heading) {
  await activate('1 · Low');
  await activate('Decode transitions');
  await heading('Check the transitions');
  assert.equal(await page.locator('#result-detail').textContent(),'Each bit needs a mid-bit transition. Decoded 0?.');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.equal(await page.locator('.choices [aria-pressed=true]').count(),0);
  for (const [frame,high,next] of [
    ['01',[1,4],'Next test'],['10',[2,3],'Next test'],['11',[2,4],'Replay tests'],
  ]) {
    for (const slot of high) await activate(slot+' · Low');
    await activate('Decode transitions');
    await heading('Transitions decoded');
    assert.equal(await page.locator('#result-detail').textContent(),'Receiver decoded '+frame+'.');
    await activate(next);
  }
}

async function verifyParityRepair(page,activate,heading) {
  await activate('1 · 1');
  await activate('Check repair');
  await heading('Check the parity groups');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [slot,bit,groups,next] of [
    [7,1,'1 · 2 · 4','Next test'],[1,0,'1','Next test'],[5,1,'1 · 4','Replay tests'],
  ]) {
    assert.equal(await page.locator('#state').textContent(),'Failed parity groups: '+groups);
    await activate(slot+' · '+bit);
    await activate('Check repair');
    await heading('Frame repaired');
    assert.equal(await page.locator('#result-detail').textContent(),'All three checks report even parity.');
    await activate(next);
  }
}

async function verifySymbolClock(page,activate,heading) {
  await activate('Sample frame');
  await heading('Adjust the sample point');
  assert.equal(await page.locator('#result-detail').textContent(),'Early decoded 010. Target 101.');
  await activate('Back to desk');
  await activate('Center');
  await activate('Reset activity');
  assert.equal(await page.getByRole('button',{name:'Early',exact:true}).getAttribute('aria-pressed'),'true');
  for (const [offset,frame,next] of [['Late','101','Next test'],['Early','011','Next test'],['Early','110','Replay tests']]) {
    await activate(offset);
    await activate('Sample frame');
    await heading('Sampling aligned');
    assert.equal(await page.locator('#result-detail').textContent(),offset+' decoded '+frame+'. Target '+frame+'.');
    await activate(next);
  }
}

async function verifyAdaptiveModulation(page,activate,heading) {
  await activate('Test link');
  await heading('Adjust the modulation');
  await activate('Back to desk');
  await activate('8-PSK · 3 bits · 14 dB');
  await activate('Test link');
  await heading('Adjust the modulation');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [mode,bits,snr,next] of [
    ['QPSK',2,9,'Next test'],['8-PSK',3,14,'Next test'],['BPSK',1,5,'Replay tests'],
  ]) {
    await activate(mode+' · '+bits+' bits · '+snr+' dB');
    await activate('Test link');
    await heading('Link configured');
    assert.equal(await page.locator('#result-detail').textContent(),mode+' carries '+bits*500+' bits/s and needs '+snr+' dB.');
    await activate(next);
  }
}

async function verifyAntennaHeading(page,activate,heading) {
  await activate('West');
  assert.match(await page.locator('#state').textContent(),/16 dB alignment loss$/);
  await activate('Check heading');
  await heading('Adjust the heading');
  await activate('Back to desk');
  await activate('Reset activity');
  assert.match(await page.locator('#state').textContent(),/^North/);
  for (const [direction,next] of [['East','Next test'],['South','Next test'],['West','Replay tests']]) {
    await activate(direction);
    assert.match(await page.locator('#state').textContent(),/· 0 dB alignment loss$/);
    await activate('Check heading');
    await heading('Antenna aligned');
    await activate(next);
  }
}

async function verifyPolarization(page,activate,heading) {
  assert.equal(await page.locator('#state').textContent(),'0% coupled power');
  await activate('Check polarization');
  await heading('Rotate the receiver');
  await activate('Back to desk');
  await activate('Rotate right');
  assert.equal(await page.locator('#state').textContent(),'50% coupled power');
  await activate('Reset activity');
  for (const [direction,turns,next] of [
    ['right',2,'Next test'],['right',2,'Next test'],['left',1,'Replay tests'],
  ]) {
    for(let turn=0;turn<turns;turn++) await activate('Rotate '+direction);
    assert.equal(await page.locator('#state').textContent(),'100% coupled power');
    await activate('Check polarization');
    await heading('Polarization matched');
    await activate(next);
  }
}

async function verifyBeamwidth(page,activate,heading) {
  await activate('90° beam');
  await activate('Check beam');
  await heading('Adjust the beamwidth');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [width,next] of [[30,'Next test'],[60,'Next test'],[90,'Replay tests']]) {
    await activate(width+'° beam');
    assert.match(await page.locator('#state').textContent(),/Covered 2\/2$/);
    await activate('Check beam');
    await heading('Beamwidth matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Narrowest available beam covering both receivers: '+width+'°.');
    await activate(next);
  }
}

async function verifyAntennaNull(page,activate,heading) {
  await activate('45° axis');
  assert.equal(await page.locator('#levels').textContent(),'Beacon 50% · Noise 50%');
  await activate('Check pattern');
  await heading('Adjust the receive pattern');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [axis,next] of [[0,'Next test'],[135,'Next test'],[90,'Replay tests']]) {
    await activate(axis+'° axis');
    assert.equal(await page.locator('#levels').textContent(),'Beacon 100% · Noise 0%');
    await activate('Check pattern');
    await heading('Null aligned');
    await activate(next);
  }
}

async function verifySector(page,activate,heading) {
  await activate('Aim 90°');
  await activate('Check sector');
  await heading('Adjust the sector');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [bearing,next] of [[0,'Next test'],[90,'Next test'],[180,'Replay tests']]) {
    await activate('Aim '+bearing+'°');
    await activate('Check sector');
    await heading('Sector covered');
    assert.equal(await page.locator('#result-detail').textContent(),'Both receivers covered at '+bearing+'°.');
    await activate(next);
  }
}

async function verifyFeedline(page,activate,heading) {
  await activate('C · 5 credits/m · 1 dB/m');
  await heading('Compare cost and loss');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [cable,price,rate,length,next] of [
    ['B',3,3,2,'Next test'],['B',3,3,3,'Next test'],['C',5,1,4,'Replay tests'],
  ]) {
    await activate(cable+' · '+price+' credits/m · '+rate+' dB/m');
    await heading('Feedline selected');
    assert.equal(await page.locator('#result-detail').textContent(),cable+' costs '+price*length+' credits and loses '+rate*length+' dB.');
    await activate(next);
  }
}

async function verifyRoofClearance(page,activate,heading) {
  await activate('4 m mast');
  await heading('Compare the clearance');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [mast,gap,required,next] of [
    [16,3,3,'Next test'],[12,2,2,'Next test'],[12,2,2,'Replay tests'],
  ]) {
    await activate(mast+' m mast');
    await heading('Path cleared');
    assert.equal(await page.locator('#result-detail').textContent(),'Roof clearance with this mast: '+gap+' m. Required: '+required+' m.');
    await activate(next);
  }
}

async function verifyDiversity(page,activate,heading) {
  await activate('Check reception');
  await heading('Compare the two antennas');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,received,next] of [
    [[2],'-61, -65, -62','Next test'],[[1,3],'-59, -69, -60','Next test'],[[1],'-67, -62, -66','Replay tests'],
  ]) {
    for (const tick of ticks) await activate(new RegExp('^T'+tick+' ·'));
    await activate('Check reception');
    await heading('Diversity matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Selected readings: '+received+' dBm.');
    await activate(next);
  }
}

async function verifyDowntilt(page,activate,heading) {
  await activate('25° down');
  await activate('Check landing');
  await heading('Adjust the downtilt');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [angle,distance,next] of [[10,113,'Next test'],[20,82,'Next test'],[10,136,'Replay tests']]) {
    await activate(angle+'° down');
    await activate('Check landing');
    await heading('Beam landed');
    assert.equal(await page.locator('#result-detail').textContent(),'Beam center at '+distance+' m.');
    await activate(next);
  }
}

async function verifyAntennaCoverage(page,activate,heading) {
  await activate('90° wide');
  await activate('Check coverage');
  await heading('Adjust the coverage plan');
  assert.equal(await page.locator('#result-detail').textContent(),'Receivers covered: 2/2. Quiet zone: inside the beam.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [aim,width,next] of [[0,40,'Next test'],[90,40,'Next test'],[180,90,'Replay tests']]) {
    await activate('Aim '+aim+'°');
    await activate(width+'° wide');
    await activate('Check coverage');
    await heading('Coverage plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Receivers covered: 2/2. Quiet zone: outside the beam.');
    await activate(next);
  }
}

async function verifyChannelAirtime(page,activate,heading) {
  await activate('Ch 11 · -80 dBm · 5%');
  await heading('Compare coverage and airtime');
  assert.equal(await page.locator('#result-detail').textContent(),'Channel 11 falls below the receiver limit.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [channel,power,busy,next] of [[6,-69,30,'Next test'],[1,-71,20,'Next test'],[11,-68,35,'Replay tests']]) {
    await activate('Ch '+channel+' · '+power+' dBm · '+busy+'%');
    await heading('Channel selected');
    assert.equal(await page.locator('#result-detail').textContent(),'Channel '+channel+' has '+(100-busy)+'% free airtime.');
    await activate(next);
  }
}

async function verifyOverlap(page,activate,heading) {
  await activate('12–22 MHz');
  await heading('Check the band edges');
  assert.equal(await page.locator('#result-detail').textContent(),'12–22 MHz overlaps 3 MHz of occupied spectrum.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [channel,next] of [['34–42 MHz','Next test'],['34–42 MHz','Next test'],['0–8 MHz','Replay tests']]) {
    await activate(channel);
    await heading('Channel clear');
    assert.equal(await page.locator('#result-detail').textContent(),channel+' overlaps 0 MHz of occupied spectrum.');
    await activate(next);
  }
}

async function verifyAirtimeWindow(page,activate,heading) {
  await activate('T4 · Free');
  await heading('Check the full window');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [start,end,next] of [[1,3,'Next test'],[2,5,'Next test'],[3,6,'Replay tests']]) {
    await activate('T'+start+' · Free');
    await heading('Airtime reserved');
    assert.equal(await page.locator('#result-detail').textContent(),'Earliest free window: T'+start+' to T'+end+'.');
    await activate(next);
  }
}

async function verifyBonding(page,activate,heading) {
  await activate('80 MHz');
  await heading('Check the bonded slots');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [width,slots,next] of [[40,'1, 2','Next test'],[20,'3','Next test'],[80,'1, 2, 3, 4','Replay tests']]) {
    await activate(width+' MHz');
    await heading('Channel width matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Widest clear block: '+width+' MHz on slots '+slots+'.');
    await activate(next);
  }
}

async function verifyAirtimeSplit(page,activate,heading) {
  await activate('T0 · A');
  await activate('Check split');
  await heading('Adjust the airtime split');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,next] of [[[2,3],'Next test'],[[0,1],'Next test'],[[1,2],'Replay tests']]) {
    for(const tick of ticks) await activate('T'+tick+' · A');
    await activate('Check split');
    await heading('Both radios served');
    assert.equal(await page.locator('#result-detail').textContent(),'Delivered ticks: A 2/2 · B 2/2.');
    await activate(next);
  }
}

async function verifyGuardBand(page,activate,heading) {
  await activate('Center 8 MHz');
  await activate('Check spacing');
  await heading('Adjust the center frequency');
  assert.equal(await page.locator('#result-detail').textContent(),'Left gap -1 MHz. Right gap 13 MHz.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [center,left,right,next] of [[14,5,7,'Next test'],[8,4,7,'Next test'],[19,5,5,'Replay tests']]) {
    await activate('Center '+center+' MHz');
    await activate('Check spacing');
    await heading('Guard bands clear');
    assert.equal(await page.locator('#result-detail').textContent(),'Left gap '+left+' MHz. Right gap '+right+' MHz.');
    await activate(next);
  }
}

async function verifyFairAirtime(page,activate,heading) {
  await activate('Check balance');
  await heading('Adjust the allocation');
  assert.equal(await page.locator('#result-detail').textContent(),'Delivered packets: A 4 · B 12.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,packets,next] of [[6,6,'Next test'],[2,6,'Next test'],[4,8,'Replay tests']]) {
    await activate('A '+ticks+' / B '+(8-ticks));
    await activate('Check balance');
    await heading('Packet counts balanced');
    assert.equal(await page.locator('#result-detail').textContent(),'Delivered packets: A '+packets+' · B '+packets+'.');
    await activate(next);
  }
}

async function verifyChannelSwitch(page,activate,heading) {
  await activate('Switch to A');
  await heading('Include the switch delay');
  assert.equal(await page.locator('#result-detail').textContent(),'Switch to A takes 16 ticks. Fastest plan: 11 ticks.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [plan,time,next] of [
    ['Switch to B',11,'Next test'],['Switch to A',8,'Next test'],['Stay',6,'Replay tests'],
  ]) {
    await activate(plan);
    await heading('Channel plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),plan+' takes '+time+' ticks. Fastest plan: '+time+' ticks.');
    await activate(next);
  }
}

async function verifyBurstBudget(page,activate,heading) {
  await activate('3 bursts · 2 packets each');
  await heading('Compare payload and overhead');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [bursts,packets,next] of [[2,5,'Next test'],[2,4,'Next test'],[3,2,'Replay tests']]) {
    await activate(bursts+' bursts · '+packets+' packets each');
    await heading('Budget met');
    assert.equal(await page.locator('#result-detail').textContent(),bursts*packets+' packets use '+bursts*(1+packets)+' ticks.');
    await activate(next);
  }
}

async function verifyCoexistence(page,activate,heading) {
  await activate('Check reservation');
  await heading('Adjust channel or start');
  assert.equal(await page.locator('#result-detail').textContent(),'Channel A has a busy tick in this window.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [channel,start,next] of [['C',0,'Next test'],['A',1,'Next test'],['B',2,'Replay tests']]) {
    await activate('Channel '+channel);
    await activate('Start T'+start);
    await activate('Check reservation');
    await heading('Coexistence plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Channel '+channel+' is clear from T'+start+' to T'+(start+2)+'. Earliest start: T'+start+'.');
    await activate(next);
  }
}

async function verifyWifiBeacon(page,activate,heading) {
  await activate('Workshop · Open · -55 dBm');
  await heading('Check the saved profile');
  assert.equal(await page.locator('#result-detail').textContent(),'The security mode differs from the saved profile.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [name,mode,power,next] of [
    ['Workshop','WPA3',-69,'Next test'],['Gallery','WPA2',-70,'Next test'],['Library','WPA3',-68,'Replay tests'],
  ]) {
    await activate(name+' · '+mode+' · '+power+' dBm');
    await heading('Profile matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Joined '+name+' at '+power+' dBm.');
    await activate(next);
  }
}

async function verifyWifiAssociation(page,activate,heading) {
  await activate('Associate');
  await heading('Check the connection state');
  assert.equal(await page.locator('#result-detail').textContent(),'Next step: Discover beacon.');
  await activate('Back to desk');
  await activate('Discover beacon');
  await activate('Reset activity');
  assert.equal(await page.locator('#state').textContent(),'No beacon selected');
  const actions=['Discover beacon','Authenticate','Associate','Confirm access'];
  for (const [skip,name,next] of [[0,'Studio','Next test'],[1,'Gallery','Next test'],[2,'Library','Replay tests']]) {
    for (const action of actions.slice(skip)) await activate(action);
    await heading('Access confirmed');
    assert.equal(await page.locator('#result-detail').textContent(),name+' is associated and ready.');
    await activate(next);
  }
}

async function verifyRoamingMargin(page,activate,heading) {
  await activate('Roam to B');
  await heading('Check the roaming margin');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [action,gain,next] of [['Stay',5,'Next test'],['Roam to B',10,'Next test'],['Roam to A',6,'Replay tests']]) {
    await activate(action);
    await heading('Roaming decision matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Best improvement '+gain+' dB. Required margin 6 dB.');
    await activate(next);
  }
}

async function verifyRoamingStability(page,activate,heading) {
  await activate('T0 · +8 dB');
  await heading('Check consecutive readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [choice,detail,next] of [
    ['T3 · +9 dB','The margin first holds for two readings at T3.','Next test'],
    ['Stay','No two consecutive readings meet the margin.','Next test'],
    ['T1 · +6 dB','The margin first holds for two readings at T1.','Replay tests'],
  ]) {
    await activate(choice);
    await heading('Roaming window matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyNeighborScan(page,activate,heading) {
  await activate('Ch 36 · 4 ticks');
  await activate('Check scan');
  await heading('Check scan time and coverage');
  assert.equal(await page.locator('#result-detail').textContent(),'Scan uses 4/5 ticks. Missing: 1, 11.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [channels,time,next] of [[[1,11],5,'Next test'],[[6,11],6,'Next test'],[[6],3,'Replay tests']]) {
    for (const channel of channels) await activate(new RegExp('^Ch '+channel+' ·'));
    await activate('Check scan');
    await heading('Scan plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Scan uses '+time+'/'+time+' ticks. Missing: none.');
    await activate(next);
  }
}

async function verifyAccessCapacity(page,activate,heading) {
  await activate('A · 120 Mb/s · 10%');
  await heading('Compare the available capacity');
  assert.equal(await page.locator('#result-detail').textContent(),'A offers an estimated 12 Mb/s.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [name,rate,free,capacity,next] of [
    ['B',80,60,48,'Next test'],['A',90,50,45,'Next test'],['A',70,60,42,'Replay tests'],
  ]) {
    await activate(name+' · '+rate+' Mb/s · '+free+'%');
    await heading('Capacity matched');
    assert.equal(await page.locator('#result-detail').textContent(),name+' offers an estimated '+capacity+' Mb/s.');
    await activate(next);
  }
}

async function verifyConnectionStage(page,activate,heading) {
  await activate('Address assignment');
  await heading('Read the connection evidence');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [stage,detail,next] of [
    ['Discovery','Discovery failed before association could begin.','Next test'],
    ['Association','The beacon was found. Association was rejected.','Next test'],
    ['Address assignment','Wi-Fi association succeeded. Address assignment is pending.','Replay tests'],
  ]) {
    await activate(stage);
    await heading('Stage identified');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyHandoffPreparation(page,activate,heading) {
  await activate('Cached neighbor · 2 ticks');
  await heading('Check scan time and freshness');
  assert.equal(await page.locator('#result-detail').textContent(),'The cached entry is stale.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [label,cost,next] of [
    ['Neighbor scan',4,'Next test'],['Neighbor scan',4,'Next test'],['Cached neighbor',2,'Replay tests'],
  ]) {
    await activate(label+' · '+cost+' ticks');
    await heading('Handoff prepared');
    assert.equal(await page.locator('#result-detail').textContent(),'Preparation takes '+cost+' ticks.');
    await activate(next);
  }
}

async function verifyRoamingBuffer(page,activate,heading) {
  await activate('6 packet slots');
  await heading('Check the buffer capacity');
  assert.equal(await page.locator('#result-detail').textContent(),'4 packets arrive. 0 dropped. Smallest fitting buffer: 4.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [capacity,next] of [[4,'Next test'],[6,'Next test'],[8,'Replay tests']]) {
    if(capacity===8){
      await activate('6 packet slots');
      await heading('Check the buffer capacity');
      assert.equal(await page.locator('#result-detail').textContent(),'8 packets arrive. 2 dropped. Smallest fitting buffer: 8.');
      await activate('Back to desk');
    }
    await activate(capacity+' packet slots');
    await heading('Buffer sized');
    await activate(next);
  }
}

async function verifyWifiRoamingLab(page,activate,heading) {
  await activate('Check handoff');
  await heading('Check signal, timing and buffer');
  assert.equal(await page.locator('#result-detail').textContent(),'Gain 7 dB. Handoff 2/3 ticks. Buffer 2/4 packets.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [point,size,detail,next] of [
    ['A · -63 dBm · 2 ticks',4,'Gain 7 dB. Handoff 2/3 ticks. Buffer 4/4 packets.','Next test'],
    ['B · -67 dBm · 1 tick',2,'Gain 7 dB. Handoff 1/2 ticks. Buffer 2/2 packets.','Next test'],
    ['A · -62 dBm · 1 tick',2,'Gain 6 dB. Handoff 1/2 ticks. Buffer 2/2 packets.','Replay tests'],
  ]) {
    await activate(point);
    await activate(size+' packet slots');
    await activate('Check handoff');
    await heading('Handoff plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBluetoothDiscovery(page,activate,heading) {
  await activate('Badge · Temperature · Broadcast only');
  await heading('Check the advertisement');
  assert.equal(await page.locator('#result-detail').textContent(),'This advertisement does not accept connections.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [device,service,next] of [
    ['Desk sensor','Temperature','Next test'],['Chest strap','Heart rate','Next test'],['Meter','Battery','Replay tests'],
  ]) {
    await activate(device+' · '+service+' · Connectable');
    await heading('Device matched');
    assert.equal(await page.locator('#result-detail').textContent(),device+' offers '+service+' and accepts connections.');
    await activate(next);
  }
}

async function verifyPairingDecision(page,activate,heading) {
  await activate('Reject mismatch');
  await heading('Review both numbers and the prompt state');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [action,detail,next] of [
    ['Confirm match','The displayed numbers match.','Next test'],
    ['Reject mismatch','The displayed numbers differ. Reject this attempt.','Next test'],
    ['Restart comparison','The prompt expired. Start a new comparison.','Replay tests'],
  ]) {
    await activate(action);
    await heading('Pairing decision matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBluetoothMode(page,activate,heading) {
  await activate('Notify');
  await heading('Review the delivery requirement');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [action,detail,next] of [
    ['Read','A read returns a value on request.','Next test'],
    ['Notify','Notifications send updates without an application confirmation.','Next test'],
    ['Indicate','The client confirms each indication.','Replay tests'],
  ]) {
    await activate(action);
    await heading('Transfer method matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyBluetoothPayload(page,activate,heading) {
  await activate('2 messages');
  await heading('Check the payload budget');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [messages,payload,next] of [[3,20,'Next test'],[3,30,'Next test'],[2,40,'Replay tests']]) {
    await activate(messages+' messages');
    await heading('Payload plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),payload+' payload bytes per message. Minimum messages: '+messages+'.');
    await activate(next);
  }
}

async function verifyConnectionInterval(page,activate,heading) {
  await activate('80 ms interval');
  await heading('Compare wait and event rate');
  assert.equal(await page.locator('#result-detail').textContent(),'This interval exceeds the wait limit.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [interval,next] of [[20,'Next test'],[40,'Next test'],[80,'Replay tests']]) {
    await activate(interval+' ms interval');
    await heading('Interval matched');
    assert.equal(await page.locator('#result-detail').textContent(),1000/interval+' events/s at this interval.');
    await activate(next);
  }
}

async function verifyBluetoothScanWindow(page,activate,heading) {
  await activate('5 ticks listening');
  await heading('Compare the listening windows');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [width,next] of [[3,'Next test'],[5,'Next test'],[7,'Replay tests']]) {
    if(width===7){
      await activate('5 ticks listening');
      await heading('Compare the listening windows');
      assert.match(await page.locator('#result-detail').textContent(),/hears 2\/3/);
      await activate('Back to desk');
    }
    await activate(width+' ticks listening');
    await heading('Scan window matched');
    assert.equal(await page.locator('#result-detail').textContent(),'This window hears 3/3 possible arrivals. Shortest complete window: '+width+' ticks.');
    await activate(next);
  }
}

async function verifyBluetoothFragments(page,activate,heading) {
  await activate('Fragment 3');
  await activate('Check fragments');
  await heading('Check the received fragments');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [parts,detail,next] of [
    [[2,4],'Resend fragments 2, 4.','Next test'],
    [[1],'Resend fragments 1.','Next test'],
    [[],'All fragments received.','Replay tests'],
  ]) {
    for(const part of parts) await activate('Fragment '+part);
    await activate('Check fragments');
    await heading('Transfer recovery matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyIndicationPacer(page,activate,heading) {
  await activate('Send at T2');
  await heading('Check confirmation and data readiness');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [tick,confirmation,next] of [[4,4,'Next test'],[6,4,'Next test'],[6,6,'Replay tests']]) {
    await activate('Send at T'+tick);
    await heading('Indication scheduled');
    assert.equal(await page.locator('#result-detail').textContent(),'Confirmed at T'+confirmation+'. Earliest available send: T'+tick+'.');
    await activate(next);
  }
}

async function verifyBluetoothBatch(page,activate,heading) {
  await activate('1 packet/event');
  await heading('Check the event budget');
  assert.equal(await page.locator('#result-detail').textContent(),'Capacity 3 packets. Minimum batch: 2.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [size,capacity,next] of [[2,6,'Next test'],[2,8,'Next test'],[3,9,'Replay tests']]) {
    await activate(size+' packets/event');
    await heading('Batch size matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Capacity '+capacity+' packets. Minimum batch: '+size+'.');
    await activate(next);
  }
}

async function verifyBluetoothTransferLab(page,activate,heading) {
  await activate('Check transfer');
  await heading('Check the transfer plan');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [mode,count,capacity,next] of [
    ['Indicate',2,40,'Next test'],['Notify',3,90,'Next test'],['Indicate',1,20,'Replay tests'],
  ]) {
    const messages=count+(count===1?' message':' messages');
    await activate(mode);
    await activate(messages);
    await activate('Check transfer');
    await heading('Transfer plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),mode+' selected. Capacity '+capacity+' bytes. Required plan: '+mode+', '+messages+'.');
    await activate(next);
  }
}

async function verifyTelemetryDutyCycle(page,activate,heading) {
  await activate('2 active / 2 ticks');
  await heading('Compare energy and reports');
  assert.equal(await page.locator('#result-detail').textContent(),'6 reports use 12 active ticks.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [action,detail,next] of [
    ['2 active / 3 ticks','4 reports use 8 active ticks.','Next test'],
    ['1 active / 4 ticks','4 reports use 4 active ticks.','Next test'],
    ['1 active / 4 ticks','6 reports use 6 active ticks.','Replay tests'],
  ]) {
    await activate(action);
    await heading('Reporting schedule matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTelemetryWakeBatch(page,activate,heading) {
  await activate('Wake T0');
  await activate('Check schedule');
  await heading('Check sample age and wakes');
  assert.equal(await page.locator('#result-detail').textContent(),'On time: 1/3. Minimum wakes: 2.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [wakes,next] of [[[1,3],'Next test'],[[0,3],'Next test'],[[2],'Replay tests']]) {
    for (const tick of wakes) await activate('Wake T'+tick);
    await activate('Check schedule');
    await heading('Batch schedule matched');
    assert.equal(await page.locator('#result-detail').textContent(),'On time: 3/3. Minimum wakes: '+wakes.length+'.');
    await activate(next);
  }
}

async function verifyTelemetryFreshness(page,activate,heading) {
  await activate('Sample T6');
  await heading('Check age at delivery');
  assert.equal(await page.locator('#result-detail').textContent(),'Sample T6 arrives at T13 aged 7 ticks.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [tick,arrival,age,next] of [[8,13,5,'Next test'],[18,22,4,'Next test'],[27,33,6,'Replay tests']]) {
    await activate('Sample T'+tick);
    await heading('Fresh sample matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Sample T'+tick+' arrives at T'+arrival+' aged '+age+' ticks.');
    await activate(next);
  }
}

async function verifyTelemetryChange(page,activate,heading) {
  await activate('T1 · 21');
  await activate('Check reports');
  await heading('Compare with the last sent value');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [ticks,next] of [[[2,4],'Next test'],[[1,3],'Next test'],[[2,4],'Replay tests']]) {
    for (const tick of ticks) await activate(new RegExp('^T'+tick+' ·'));
    await activate('Check reports');
    await heading('Report list matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Send '+ticks.map(tick=>'T'+tick).join(', ')+'.');
    await activate(next);
  }
}

async function verifyTelemetryBuffer(page,activate,heading) {
  await activate('Check buffer');
  await heading('Choose a buffer');
  await activate('Back to desk');
  await activate('3 samples');
  await activate('Check buffer');
  await heading('Samples overflow');
  await activate('Back to desk');
  await activate('6 samples');
  await activate('Check buffer');
  await heading('Buffer larger than needed');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [peak,next] of [[5,'Next test'],[3,'Next test'],[5,'Replay tests']]) {
    await activate(peak+' samples');
    await activate('Check buffer');
    await heading('Buffer sized');
    assert.equal(await page.locator('#result-detail').textContent(),'The queue peaks at '+peak+' samples before sending.');
    await activate(next);
  }
}

async function verifyTelemetryRetry(page,activate,heading) {
  await activate('Check limit');
  await heading('Choose a limit');
  await activate('Back to desk');
  await activate('1 attempt');
  await activate('Check limit');
  await heading('Too few packets delivered');
  await activate('Back to desk');
  await activate('4 attempts');
  await activate('Check limit');
  await heading('Battery budget exceeded');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [limit,detail,next] of [
    [3,'Delivered 3/4 · Energy 9/9.','Next test'],
    [2,'Delivered 3/4 · Energy 7/8.','Next test'],
    [4,'Delivered 4/4 · Energy 11/11.','Replay tests'],
  ]) {
    await activate(limit+' attempts');
    await activate('Check limit');
    await heading('Retry budget matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTelemetryDuplicates(page,activate,heading) {
  await activate('2 · A / 1');
  await activate('Check frames');
  await heading('Check sensor and frame ID');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [arrivals,next] of [[[1,3,4],'Next test'],[[1,2],'Next test'],[[1,2,3],'Replay tests']]) {
    for (const arrival of arrivals) await activate(new RegExp('^'+arrival+' ·'));
    await activate('Check frames');
    await heading('Duplicate filter matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Keep arrivals '+arrivals.join(', ')+'.');
    await activate(next);
  }
}

async function verifyTelemetryInterval(page,activate,heading) {
  await activate('Check interval');
  await heading('Choose an interval');
  await activate('Back to desk');
  for (const [interval,title] of [[2,'Battery budget exceeded'],[4,'Report gap too long']]) {
    await activate(interval+' ticks');
    await activate('Check interval');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for (const [interval,detail,next] of [
    [3,'4 reports · Energy 8/8.','Next test'],
    [4,'3 reports · Energy 9/12.','Next test'],
    [6,'2 reports · Energy 4/4.','Replay tests'],
  ]) {
    if (interval===4) {
      await activate('3 ticks');
      await activate('Check interval');
      await heading('A longer interval works');
      await activate('Back to desk');
    }
    await activate(interval+' ticks');
    await activate('Check interval');
    await heading('Reporting interval matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTelemetryOutage(page,activate,heading) {
  await activate('Reading 1 · Age 8');
  await activate('Check dispatch');
  await heading('Check age and capacity');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [readings,detail,next] of [
    [[2,3],'Send readings 2, 3.','Next test'],
    [[3,4],'Send readings 3, 4.','Next test'],
    [[1],'Send reading 1.','Replay tests'],
  ]) {
    for (const reading of readings) await activate(new RegExp('^Reading '+reading+' ·'));
    await activate('Check dispatch');
    await heading('Dispatch matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTelemetryPlan(page,activate,heading) {
  await activate('Check plan');
  await heading('Choose both settings');
  await activate('Back to desk');
  await activate('Sample every 2');
  await activate('Batch 1');
  await activate('Check plan');
  await heading('Check sampling and packet gap');
  await activate('Back to desk');
  await activate('Sample every 1');
  await activate('Check plan');
  await heading('Battery budget exceeded');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [spacing,batch,detail,next] of [
    [1,3,'12 samples · Gap 3 · Energy 20/20.','Next test'],
    [2,3,'6 samples · Gap 6 · Energy 10/12.','Next test'],
    [2,2,'6 samples · Gap 4 · Energy 12/18.','Replay tests'],
  ]) {
    await activate('Sample every '+spacing);
    if (spacing===2) {
      await activate('Batch '+(batch-1));
      await activate('Check plan');
      await heading('A lower-energy plan works');
      await activate('Back to desk');
    }
    await activate('Batch '+batch);
    await activate('Check plan');
    await heading('Telemetry plan matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyPacketDelivery(page,activate,heading) {
  await activate('Check link');
  await heading('Choose a link');
  await activate('Back to desk');
  await activate('C · 10 / 12 / 4');
  await activate('Check link');
  await heading('Compare distinct deliveries');
  assert.equal(await page.locator('#result-detail').textContent(),'Link C: 80% delivered. Best: 90%.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [link,percent,next] of [['B','90%','Next test'],['D','85%','Next test'],['C','100%','Replay tests']]) {
    await activate(new RegExp('^'+link+' ·'));
    await activate('Check link');
    await heading('Delivery test matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Link '+link+': '+percent+' delivered. Best: '+percent+'.');
    await activate(next);
  }
}

async function verifyLatencyMedian(page,activate,heading) {
  await activate('Check median');
  await heading('Choose a time');
  await activate('Back to desk');
  await activate('49 ms');
  await activate('Check median');
  await heading('Check the middle measurement');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [median,sorted,next] of [
    [12,'8 · 10 · 12 · 16 · 49','Next test'],
    [21,'15 · 18 · 21 · 26 · 33','Next test'],
    [11,'2 · 6 · 11 · 15 · 23','Replay tests'],
  ]) {
    await activate(median+' ms');
    await activate('Check median');
    await heading('Median matched');
    assert.equal(await page.locator('#result-detail').textContent(),sorted+' ms. Median: '+median+' ms.');
    await activate(next);
  }
}

async function verifyDelayVariation(page,activate,heading) {
  await activate('Check pair');
  await heading('Choose a pair');
  await activate('Back to desk');
  await activate('38 → 22 ms');
  await activate('Check pair');
  await heading('Compare absolute changes');
  assert.equal(await page.locator('#result-detail').textContent(),'Selected change: 16 ms. Largest: 23 ms.');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [pair,change,next] of [
    ['15 → 38 ms',23,'Next test'],
    ['29 → 10 ms',19,'Next test'],
    ['24 → 9 ms',15,'Replay tests'],
  ]) {
    await activate(pair);
    await activate('Check pair');
    await heading('Delay change matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Selected change: '+change+' ms. Largest: '+change+' ms.');
    await activate(next);
  }
}

async function verifyBurstLoss(page,activate,heading) {
  await activate('Packet 2 missing');
  await activate('Packet 4 missing');
  await activate('Check burst');
  await heading('Check consecutive losses');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [packets,detail,next] of [
    [[4,5],'Packets 4–5 form a burst of 2.','Next test'],
    [[1,2,3],'Packets 1–3 form a burst of 3.','Next test'],
    [[5,6,7,8],'Packets 5–8 form a burst of 4.','Replay tests'],
  ]) {
    for (const packet of packets) await activate('Packet '+packet+' missing');
    await activate('Check burst');
    await heading('Loss burst matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyLinkRetest(page,activate,heading) {
  await activate('Check retest');
  await heading('Choose a retest');
  await activate('Back to desk');
  for (const [trial,title] of [['20 pkt/s · 14 ms','Traffic load changed'],['40 pkt/s · 36 ms','Compare same-load times']]) {
    await activate(trial);
    await activate('Check retest');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for (const [trial,before,after,next] of [
    ['40 pkt/s · 26 ms',32,26,'Next test'],
    ['60 pkt/s · 39 ms',47,39,'Next test'],
    ['30 pkt/s · 19 ms',24,19,'Replay tests'],
  ]) {
    await activate(trial);
    await activate('Check retest');
    await heading('Retest matched');
    assert.equal(await page.locator('#result-detail').textContent(),'RTT: '+before+' → '+after+' ms. Best at this load: '+after+' ms.');
    await activate(next);
  }
}

async function verifyGoodputLoad(page,activate,heading) {
  await activate('Check load');
  await heading('Choose a load');
  await activate('Back to desk');
  for (const [run,title] of [['80 / 49 · 50 ms','Latency limit exceeded'],['20 / 18 · 12 ms','More goodput available']]) {
    await activate(run);
    await activate('Check load');
    await heading(title);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for (const [run,rate,rtt,next] of [
    ['60 / 45 · 30 ms',45,30,'Next test'],
    ['40 / 36 · 24 ms',36,24,'Next test'],
    ['20 / 19 · 19 ms',19,19,'Replay tests'],
  ]) {
    await activate(run);
    await activate('Check load');
    await heading('Goodput matched');
    assert.equal(await page.locator('#result-detail').textContent(),rate+' kb/s at '+rtt+' ms. Best within limit: '+rate+' kb/s.');
    await activate(next);
  }
}

async function verifyLinkLossIsolation(page,activate,heading) {
  await activate('Check stage');
  await heading('Choose a stage');
  await activate('Back to desk');
  await activate('Radio path · 16 → 18 dB');
  await activate('Check stage');
  await heading('Compare the excess loss');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [stage,loss,next] of [
    ['Connector',4,'Next test'],
    ['Feedline',4,'Next test'],
    ['Adapter',5,'Replay tests'],
  ]) {
    await activate(new RegExp('^'+stage+' ·'));
    await activate('Check stage');
    await heading('Fault isolated');
    assert.equal(await page.locator('#result-detail').textContent(),stage+': '+loss+' dB excess. Largest: '+loss+' dB.');
    await activate(next);
  }
}

async function verifySignalNoiseDiagnosis(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Raised noise');
  await activate('Check diagnosis');
  await heading('Check signal and noise separately');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [diagnosis,signal,noise,next] of [
    ['Weak signal',-7,1,'Next test'],
    ['Raised noise',1,8,'Next test'],
    ['Both changes',-6,6,'Next test'],
    ['Within limits',4,4,'Replay tests'],
  ]) {
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Signal change: '+signal+' dB. Noise change: '+noise+' dB.');
    await activate(next);
  }
}

async function verifyDirectionalLink(page,activate,heading) {
  await activate('Check directions');
  await heading('Choose a result');
  await activate('Back to desk');
  await activate('Both fail');
  await activate('Check directions');
  await heading('Check each delivery rate');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [answer,up,down,next] of [
    ['Uplink fails',85,90,'Next test'],
    ['Downlink fails',100,85,'Next test'],
    ['Both fail',80,80,'Next test'],
    ['Both pass',90,90,'Replay tests'],
  ]) {
    await activate(answer);
    await activate('Check directions');
    await heading('Link directions matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Uplink '+up+'% · Downlink '+down+'%.');
    await activate(next);
  }
}

async function verifyWirelessAcceptance(page,activate,heading) {
  await activate('Check link');
  await heading('Choose both settings');
  await activate('Back to desk');
  await activate(/^Channel A ·/);
  await activate(/^20 kb\/s ·/);
  await activate('Check link');
  await heading('Round-trip limit exceeded');
  await activate('Back to desk');
  await activate(/^Channel B ·/);
  await activate(/^40 kb\/s ·/);
  await activate('Check link');
  await heading('SNR below profile minimum');
  await activate('Back to desk');
  await activate('Reset activity');
  for (const [channel,rate,detail,next] of [
    ['B',20,'20 kb/s · 14 / 12 dB · 15 / 30 ms.','Next test'],
    ['A',60,'60 kb/s · 25 / 24 dB · 25 / 28 ms.','Next test'],
    ['A',40,'40 kb/s · 19 / 18 dB · 24 / 26 ms.','Replay tests'],
  ]) {
    await activate(new RegExp('^Channel '+channel+' ·'));
    if (rate===60) {
      await activate(/^20 kb\/s ·/);
      await activate('Check link');
      await heading('A faster profile qualifies');
      await activate('Back to desk');
    }
    await activate(new RegExp('^'+rate+' kb/s ·'));
    await activate('Check link');
    await heading('Link accepted');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}
