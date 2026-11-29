const assert = require('node:assert/strict');

module.exports = [
  ['C04-001','Ohm’s Law Desk','ohms-law-desk',verifyOhmsLaw,'Electronics & Circuits'],
  ['C04-002','Series Resistor Desk','series-resistor-desk',verifySeriesResistor,'Electronics & Circuits'],
  ['C04-003','Parallel Resistor Desk','parallel-resistor-desk',verifyParallelResistor,'Electronics & Circuits'],
  ['C04-004','Voltage Divider Desk','voltage-divider-desk',verifyVoltageDivider,'Electronics & Circuits'],
  ['C04-005','Resistor Power Desk','resistor-power-desk',verifyResistorPower,'Electronics & Circuits'],
  ['C04-006','Current Junction Desk','current-junction-desk',verifyCurrentJunction,'Electronics & Circuits'],
  ['C04-007','Voltage Loop Desk','voltage-loop-desk',verifyVoltageLoop,'Electronics & Circuits'],
  ['C04-008','Divider Load Desk','divider-load-desk',verifyDividerLoad,'Electronics & Circuits'],
  ['C04-009','LED Current Desk','led-current-desk',verifyLedCurrent,'Electronics & Circuits'],
  ['C04-010','Mixed Resistor Lab','mixed-resistor-lab',verifyMixedResistor,'Electronics & Circuits'],
  ['C04-011','RC Time Constant Desk','rc-time-constant-desk',verifyRcTimeConstant,'Electronics & Circuits'],
  ['C04-012','Capacitor Discharge Desk','capacitor-discharge-desk',verifyCapacitorDischarge,'Electronics & Circuits'],
  ['C04-013','Parallel Capacitor Desk','parallel-capacitor-desk',verifyParallelCapacitor,'Electronics & Circuits'],
  ['C04-014','Series Capacitor Desk','series-capacitor-desk',verifySeriesCapacitor,'Electronics & Circuits'],
  ['C04-015','Capacitor Energy Desk','capacitor-energy-desk',verifyCapacitorEnergy,'Electronics & Circuits'],
  ['C04-016','Charge Threshold Desk','charge-threshold-desk',verifyChargeThreshold,'Electronics & Circuits'],
  ['C04-017','Low-Pass Cutoff Desk','low-pass-cutoff-desk',verifyLowPassCutoff,'Electronics & Circuits'],
  ['C04-018','High-Pass Signal Desk','high-pass-signal-desk',verifyHighPassSignal,'Electronics & Circuits'],
  ['C04-019','Pulse Filter Desk','pulse-filter-desk',verifyPulseFilter,'Electronics & Circuits'],
  ['C04-020','Two-Tone Filter Lab','two-tone-filter-lab',verifyTwoToneFilter,'Electronics & Circuits'],
  ['C04-021','Diode Bias Desk','diode-bias-desk',verifyDiodeBias,'Electronics & Circuits'],
  ['C04-022','Half-Wave Rectifier Desk','half-wave-rectifier-desk',verifyHalfWave,'Electronics & Circuits'],
  ['C04-023','Bridge Rectifier Desk','bridge-rectifier-desk',verifyBridgeRectifier,'Electronics & Circuits'],
  ['C04-024','Ripple Smoothing Desk','ripple-smoothing-desk',verifyRippleSmoothing,'Electronics & Circuits'],
  ['C04-025','Zener Regulation Desk','zener-regulation-desk',verifyZenerRegulation,'Electronics & Circuits'],
  ['C04-026','Diode Clipper Desk','diode-clipper-desk',verifyDiodeClipper,'Electronics & Circuits'],
  ['C04-027','Diode Steering Desk','diode-steering-desk',verifyDiodeSteering,'Electronics & Circuits'],
  ['C04-028','Diode Clamper Desk','diode-clamper-desk',verifyDiodeClamper,'Electronics & Circuits'],
  ['C04-029','Flyback Diode Desk','flyback-diode-desk',verifyFlybackDiode,'Electronics & Circuits'],
  ['C04-030','Diode Circuit Lab','diode-circuit-lab',verifyDiodeCircuit,'Electronics & Circuits'],
  ['C04-031','Transistor Switch Desk','transistor-switch-desk',verifyTransistorSwitch,'Electronics & Circuits'],
  ['C04-032','Transistor Region Desk','transistor-region-desk',verifyTransistorRegion,'Electronics & Circuits'],
  ['C04-033','MOSFET Gate Desk','mosfet-gate-desk',verifyMosfetGate,'Electronics & Circuits'],
  ['C04-034','MOSFET Loss Desk','mosfet-loss-desk',verifyMosfetLoss,'Electronics & Circuits'],
  ['C04-035','Push-Pull Switch Desk','push-pull-switch-desk',verifyPushPullSwitch,'Electronics & Circuits'],
  ['C04-036','PWM Duty Desk','pwm-duty-desk',verifyPwmDuty,'Electronics & Circuits'],
  ['C04-037','Dead-Time Switch Desk','dead-time-switch-desk',verifyDeadTimeSwitch,'Electronics & Circuits'],
  ['C04-038','Open-Drain Bus Desk','open-drain-bus-desk',verifyOpenDrainBus,'Electronics & Circuits'],
  ['C04-039','Pull-Up Resistor Desk','pull-up-resistor-desk',verifyPullUpResistor,'Electronics & Circuits'],
  ['C04-040','Switching Design Lab','switching-design-lab',verifySwitchingDesign,'Electronics & Circuits'],
  ['C04-041','Inverting Amplifier Desk','inverting-amplifier-desk',verifyInvertingAmplifier,'Electronics & Circuits'],
  ['C04-042','Non-Inverting Amplifier Desk','non-inverting-amplifier-desk',verifyNonInvertingAmplifier,'Electronics & Circuits'],
  ['C04-043','Amplifier Rail Desk','amplifier-rail-desk',verifyAmplifierRail,'Electronics & Circuits'],
  ['C04-044','Amplifier Slew Desk','amplifier-slew-desk',verifyAmplifierSlew,'Electronics & Circuits'],
  ['C04-045','Amplifier Offset Desk','amplifier-offset-desk',verifyAmplifierOffset,'Electronics & Circuits'],
  ['C04-046','Differential Amplifier Desk','differential-amplifier-desk',verifyDifferentialAmplifier,'Electronics & Circuits'],
  ['C04-047','Common-Mode Rejection Desk','common-mode-rejection-desk',verifyCommonModeRejection,'Electronics & Circuits'],
  ['C04-048','Amplifier Bandwidth Desk','amplifier-bandwidth-desk',verifyAmplifierBandwidth,'Electronics & Circuits'],
  ['C04-049','Summing Amplifier Desk','summing-amplifier-desk',verifySummingAmplifier,'Electronics & Circuits'],
  ['C04-050','Amplifier Design Lab','amplifier-design-lab',verifyAmplifierDesign,'Electronics & Circuits'],
  ['C04-051','Active Low-Pass Desk','active-low-pass-desk',verifyActiveLowPass,'Electronics & Circuits'],
  ['C04-052','Active High-Pass Desk','active-high-pass-desk',verifyActiveHighPass,'Electronics & Circuits'],
  ['C04-053','Band-Pass Filter Desk','band-pass-filter-desk',verifyBandPass,'Electronics & Circuits'],
  ['C04-054','Notch Selectivity Lab','notch-selectivity-lab',verifyNotchSelectivity,'Electronics & Circuits'],
  ['C04-055','All-Pass Phase Desk','all-pass-phase-desk',verifyAllPassPhase,'Electronics & Circuits'],
  ['C04-056','Filter Roll-Off Desk','filter-roll-off-desk',verifyFilterRollOff,'Electronics & Circuits'],
  ['C04-057','Filter Group Delay Desk','filter-group-delay-desk',verifyFilterGroupDelay,'Electronics & Circuits'],
  ['C04-058','Filter Rise Time Desk','filter-rise-time-desk',verifyFilterRiseTime,'Electronics & Circuits'],
  ['C04-059','Filter Settling Time Desk','filter-settling-time-desk',verifyFilterSettlingTime,'Electronics & Circuits'],
  ['C04-060','Filter Design Lab','filter-design-lab',verifyFilterDesign,'Electronics & Circuits'],
  ['C04-061','Regulator Dropout Desk','regulator-dropout-desk',verifyRegulatorDropout,'Electronics & Circuits'],
  ['C04-062','Regulator Thermal Desk','regulator-thermal-desk',verifyRegulatorThermal,'Electronics & Circuits'],
  ['C04-063','Buck Converter Desk','buck-converter-desk',verifyBuckConverter,'Electronics & Circuits'],
  ['C04-064','Boost Converter Desk','boost-converter-desk',verifyBoostConverter,'Electronics & Circuits'],
  ['C04-065','Inverting Buck-Boost Desk','inverting-buck-boost-desk',verifyInvertingBuckBoost,'Electronics & Circuits'],
  ['C04-066','Inductor Ripple Desk','inductor-ripple-desk',verifyInductorRipple,'Electronics & Circuits'],
  ['C04-067','Output Ripple Desk','output-ripple-desk',verifyOutputRipple,'Electronics & Circuits'],
  ['C04-068','Converter Efficiency Desk','converter-efficiency-desk',verifyConverterEfficiency,'Electronics & Circuits'],
  ['C04-069','Peak Current Limit Desk','peak-current-limit-desk',verifyPeakCurrentLimit,'Electronics & Circuits'],
  ['C04-070','Buck Power Design Lab','buck-power-design-lab',verifyBuckPowerDesign,'Electronics & Circuits'],
  ['C04-071','Comparator Threshold Desk','comparator-threshold-desk',verifyComparatorThreshold,'Electronics & Circuits'],
  ['C04-072','Schmitt Trigger Desk','schmitt-trigger-desk',verifySchmittTrigger,'Electronics & Circuits'],
  ['C04-073','Window Comparator Desk','window-comparator-desk',verifyWindowComparator,'Electronics & Circuits'],
  ['C04-074','Switch Debounce Desk','switch-debounce-desk',verifySwitchDebounce,'Electronics & Circuits'],
  ['C04-075','Retriggerable Pulse Desk','retriggerable-pulse-desk',verifyRetriggerablePulse,'Electronics & Circuits'],
  ['C04-076','Non-Retriggerable Pulse Desk','non-retriggerable-pulse-desk',verifyNonRetriggerablePulse,'Electronics & Circuits'],
  ['C04-077','PWM Heating Desk','pwm-heating-desk',verifyPwmHeating,'Electronics & Circuits'],
  ['C04-078','Sample-and-Hold Desk','sample-hold-timing-desk',verifySampleHoldTiming,'Electronics & Circuits'],
  ['C04-079','Sample Hold Droop Desk','sample-hold-droop-desk',verifySampleHoldDroop,'Electronics & Circuits'],
  ['C04-080','Hold Capacitor Design Lab','hold-capacitor-design-lab',verifyHoldCapacitorDesign,'Electronics & Circuits'],
  ['C04-081','SAR Conversion Desk','sar-conversion-desk',verifySarConversion,'Electronics & Circuits'],
  ['C04-082','Flash ADC Desk','flash-adc-desk',verifyFlashAdc,'Electronics & Circuits'],
  ['C04-083','R–2R Ladder DAC Desk','r-2r-ladder-dac-desk',verifyLadderDac,'Electronics & Circuits'],
  ['C04-084','ADC Code Step Desk','adc-code-step-desk',verifyAdcCodeStep,'Electronics & Circuits'],
  ['C04-085','ADC Calibration Desk','adc-calibration-desk',verifyAdcCalibration,'Electronics & Circuits'],
  ['C04-086','ADC Missing Code Desk','adc-missing-code-desk',verifyAdcMissingCode,'Electronics & Circuits'],
  ['C04-087','ADC Reference Drift Desk','adc-reference-drift-desk',verifyAdcReferenceDrift,'Electronics & Circuits'],
  ['C04-088','DAC Monotonicity Desk','dac-monotonicity-desk',verifyDacMonotonicity,'Electronics & Circuits'],
  ['C04-089','DAC Settling Trace Desk','dac-settling-trace-desk',verifyDacSettlingTrace,'Electronics & Circuits'],
  ['C04-090','ADC Selection Lab','adc-selection-lab',verifyAdcSelection,'Electronics & Circuits'],
  ['C04-091','Divider Fault Desk','divider-fault-desk',verifyDividerFault,'Electronics & Circuits'],
  ['C04-092','LED Fault Desk','led-fault-desk',verifyLedFault,'Electronics & Circuits'],
  ['C04-093','MOSFET Switch Fault Desk','mosfet-switch-fault-desk',verifyMosfetSwitchFault,'Electronics & Circuits'],
  ['C04-094','Capacitor Fault Desk','capacitor-fault-desk',verifyCapacitorFault,'Electronics & Circuits'],
  ['C04-095','Relay Coil Fault Desk','relay-coil-fault-desk',verifyRelayCoilFault,'Electronics & Circuits'],
  ['C04-096','Supply Sag Desk','supply-sag-desk',verifySupplySag,'Electronics & Circuits'],
  ['C04-097','Ground Return Fault Desk','ground-return-fault-desk',verifyGroundReturnFault,'Electronics & Circuits'],
  ['C04-098','Amplifier Chain Fault Desk','amplifier-chain-fault-desk',verifyAmplifierChainFault,'Electronics & Circuits'],
  ['C04-099','Bench Supply Limit Desk','bench-supply-limit-desk',verifyBenchSupplyLimit,'Electronics & Circuits'],
  ['C04-100','Circuit Troubleshooting Lab','circuit-troubleshooting-lab',verifyCircuitTroubleshooting,'Electronics & Circuits'],
];

async function verifyOhmsLaw(page,activate,heading) {
  await activate('Power circuit');
  await heading('Choose a resistor');
  await activate('Back to desk');
  for(const [resistance,result] of [[150,'Current too high'],[600,'Current too low']]){
    await activate(resistance+' Ω');
    await activate('Power circuit');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [voltage,resistance,current,next] of [[6,300,20,'Next test'],[9,900,10,'Next test'],[12,300,40,'Replay tests']]){
    await activate(resistance+' Ω');
    await activate('Power circuit');
    await heading('Target current reached');
    assert.equal(await page.locator('#result-detail').textContent(),voltage+' V across '+resistance+' Ω gives '+current+' mA.');
    await activate(next);
  }
}

async function verifySeriesResistor(page,activate,heading) {
  await activate('Check pair');
  await heading('Choose two resistors');
  await activate('Back to desk');
  await activate('100 Ω');
  await activate('220 Ω');
  await activate('Check pair');
  await heading('Resistance differs');
  await activate('Back to desk');
  await activate('220 Ω');
  assert.equal(await page.locator('#state').textContent(),'1/2 resistors selected');
  for(const [first,second,next] of [[100,370,'Next test'],[220,440,'Next test'],[330,670,'Replay tests']]){
    if(first!==100) await activate(first+' Ω');
    await activate(second+' Ω');
    await activate('Check pair');
    await heading('Series target reached');
    assert.equal(await page.locator('#result-detail').textContent(),first+' Ω + '+second+' Ω = '+(first+second)+' Ω.');
    await activate(next);
  }
}

async function verifyParallelResistor(page,activate,heading) {
  await activate('Check branches');
  await heading('Choose a resistor');
  await activate('Back to desk');
  for(const [resistor,result] of [[100,'Resistance too low'],[400,'Resistance too high']]){
    await activate(resistor+' Ω');
    await activate('Check branches');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [fixed,resistor,equivalent,next] of [[200,200,100,'Next test'],[300,600,200,'Next test'],[120,240,80,'Replay tests']]){
    await activate(resistor+' Ω');
    await activate('Check branches');
    await heading('Parallel target reached');
    assert.equal(await page.locator('#result-detail').textContent(),fixed+' Ω ∥ '+resistor+' Ω = '+equivalent+' Ω.');
    await activate(next);
  }
}

async function verifyVoltageDivider(page,activate,heading) {
  await activate('Check voltage');
  await heading('Choose a resistor');
  await activate('Back to desk');
  for(const [resistor,result] of [[500,'Voltage too low'],[2000,'Voltage too high']]){
    await activate(resistor+' Ω');
    await activate('Check voltage');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [supply,upper,lower,output,next] of [[12,1000,1000,6,'Next test'],[9,2000,1000,3,'Next test'],[5,1000,4000,4,'Replay tests']]){
    await activate(lower+' Ω');
    await activate('Check voltage');
    await heading('Output target reached');
    assert.equal(await page.locator('#result-detail').textContent(),supply+' V × '+lower+' / ('+upper+' + '+lower+') = '+output+' V.');
    await activate(next);
  }
}

async function verifyResistorPower(page,activate,heading) {
  await activate('Check rating');
  await heading('Choose a rating');
  await activate('Back to desk');
  for(const [rating,result] of [[0.125,'Rating too low'],[0.5,'Smaller rating fits']]){
    await activate(rating+' W');
    await activate('Check rating');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [power,rating,next] of [[0.25,0.25,'Next test'],[0.5,0.5,'Next test'],[0.8,1,'Replay tests']]){
    await activate(rating+' W');
    await activate('Check rating');
    await heading('Rating matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Dissipation · '+power+' W. Smallest matching rating · '+rating+' W.');
    await activate(next);
  }
}

async function verifyCurrentJunction(page,activate,heading) {
  await activate('Check junction');
  await heading('Choose a branch current');
  await activate('Back to desk');
  await activate('5 mA in');
  await activate('Check junction');
  await heading('Current does not balance');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [current,next] of [['5 mA out','Next test'],['6 mA in','Next test'],['0 mA','Replay tests']]){
    await activate(current);
    await activate('Check junction');
    await heading('Junction balanced');
    assert.equal(await page.locator('#result-detail').textContent(),'The missing branch carries '+current+'.');
    await activate(next);
  }
}

async function verifyVoltageLoop(page,activate,heading) {
  await activate('Check loop');
  await heading('Choose a voltage change');
  await activate('Back to desk');
  await activate('5 V rise');
  await activate('Check loop');
  await heading('Voltage sum differs');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,next] of [['5 V drop','Next test'],['6 V rise','Next test'],['0 V','Replay tests']]){
    await activate(change);
    await activate('Check loop');
    await heading('Loop balanced');
    assert.equal(await page.locator('#result-detail').textContent(),'Missing change · '+change+'.');
    await activate(next);
  }
}

async function verifyDividerLoad(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose a voltage');
  await activate('Back to desk');
  await activate('6 V');
  await activate('Measure output');
  await heading('Check the loaded divider');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,resistance,next] of [[4,500,'Next test'],[5,1000,'Next test'],[2.25,333.33,'Replay tests']]){
    await activate(output+' V');
    await activate('Measure output');
    await heading('Output measured');
    assert.equal(await page.locator('#result-detail').textContent(),'Loaded output · '+output+' V. Lower leg · '+resistance+' Ω.');
    await activate(next);
  }
}

async function verifyLedCurrent(page,activate,heading) {
  await activate('Power circuit');
  await heading('Choose a resistor');
  await activate('Back to desk');
  for(const [resistor,result] of [[150,'Current too high'],[600,'Current too low']]){
    await activate(resistor+' Ω');
    await activate('Power circuit');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [drop,resistor,current,next] of [[3,300,10,'Next test'],[6,300,20,'Next test'],[1.2,240,5,'Replay tests']]){
    await activate(resistor+' Ω');
    await activate('Power circuit');
    await heading('Target current reached');
    assert.equal(await page.locator('#result-detail').textContent(),drop+' V across '+resistor+' Ω gives '+current+' mA.');
    await activate(next);
  }
}

async function verifyMixedResistor(page,activate,heading) {
  await activate('Check network');
  await heading('Choose a resistance');
  await activate('Back to desk');
  await activate('500 Ω');
  await activate('Check network');
  await heading('Check the network reduction');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [total,parallel,next] of [[200,100,'Next test'],[320,200,'Next test'],[550,80,'Replay tests']]){
    await activate(total+' Ω');
    await activate('Check network');
    await heading('Network reduced');
    assert.equal(await page.locator('#result-detail').textContent(),'Parallel pair · '+parallel+' Ω. Total · '+total+' Ω.');
    await activate(next);
  }
}

async function verifyRcTimeConstant(page,activate,heading) {
  await activate('Check timing');
  await heading('Choose a capacitor');
  await activate('Back to desk');
  for(const [capacitance,result] of [[5,'Time constant too short'],[20,'Time constant too long']]){
    await activate(capacitance+' µF');
    await activate('Check timing');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [resistance,capacitance,next] of [[2,10,'Next test'],[5,5,'Next test'],[10,20,'Replay tests']]){
    await activate(capacitance+' µF');
    await activate('Check timing');
    await heading('Timing matched');
    assert.equal(await page.locator('#result-detail').textContent(),resistance+' kΩ × '+capacitance+' µF = '+(resistance*capacitance)+' ms.');
    await activate(next);
  }
}

async function verifyCapacitorDischarge(page,activate,heading) {
  await activate('Check voltage');
  await heading('Choose a voltage');
  await activate('Back to desk');
  await activate('0 V');
  await activate('Check voltage');
  await heading('Check the decay');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [elapsed,voltage,next] of [[0,10,'Next test'],[1,3.68,'Next test'],[2,0.68,'Replay tests']]){
    await activate(voltage+' V');
    await activate('Check voltage');
    await heading('Discharge matched');
    assert.equal(await page.locator('#result-detail').textContent(),'After '+elapsed+' τ, '+voltage+' V remains.');
    await activate(next);
  }
}

async function verifyParallelCapacitor(page,activate,heading) {
  await activate('Check pair');
  await heading('Choose two capacitors');
  await activate('Back to desk');
  await activate('10 µF');
  await activate('15 µF');
  await activate('Check pair');
  await heading('Capacitance differs');
  await activate('Back to desk');
  await activate('15 µF');
  assert.equal(await page.locator('#state').textContent(),'1/2 capacitors selected');
  await activate('Reset activity');
  for(const [first,second,next] of [[10,22,'Next test'],[16,47,'Next test'],[47,100,'Replay tests']]){
    await activate(first+' µF');
    await activate(second+' µF');
    await activate('Check pair');
    await heading('Capacitance matched');
    assert.equal(await page.locator('#result-detail').textContent(),first+' µF + '+second+' µF = '+(first+second)+' µF.');
    await activate(next);
  }
}

async function verifySeriesCapacitor(page,activate,heading) {
  await activate('Check capacitance');
  await heading('Choose a capacitor');
  await activate('Back to desk');
  for(const [value,result] of [[20,'Capacitance too low'],[80,'Capacitance too high']]){
    await activate(value+' µF');
    await activate('Check capacitance');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [fixed,selected,total,next] of [[40,40,20,'Next test'],[30,60,20,'Next test'],[60,20,15,'Replay tests']]){
    await activate(selected+' µF');
    await activate('Check capacitance');
    await heading('Series capacitance matched');
    assert.equal(await page.locator('#result-detail').textContent(),fixed+' µF in series with '+selected+' µF = '+total+' µF.');
    await activate(next);
  }
}

async function verifyCapacitorEnergy(page,activate,heading) {
  await activate('Check energy');
  await heading('Choose an energy');
  await activate('Back to desk');
  await activate('100 µJ');
  await activate('Check energy');
  await heading('Check the voltage squared');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [stored,next] of [[200,'Next test'],[800,'Next test'],[1600,'Replay tests']]){
    await activate(stored+' µJ');
    await activate('Check energy');
    await heading('Energy matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Stored energy · '+stored+' µJ.');
    await activate(next);
  }
}

async function verifyChargeThreshold(page,activate,heading) {
  await activate('Check timing');
  await heading('Choose a time');
  await activate('Back to desk');
  for(const [time,result] of [[0,'Threshold still ahead'],[2,'Threshold reached earlier']]){
    await activate(time+' τ');
    await activate('Check timing');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [time,voltage,next] of [[1,6.32,'Next test'],[2,4.32,'Next test'],[3,11.4,'Replay tests']]){
    await activate(time+' τ');
    await activate('Check timing');
    await heading('Threshold reached');
    assert.equal(await page.locator('#result-detail').textContent(),'At '+time+' τ · '+voltage+' V. First crossing · '+time+' τ.');
    await activate(next);
  }
}

async function verifyLowPassCutoff(page,activate,heading) {
  await activate('Measure cutoff');
  await heading('Choose a capacitor');
  await activate('Back to desk');
  await activate('1 µF');
  await activate('Measure cutoff');
  await heading('Cutoff too high');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [capacitance,cutoff,next] of [[10,'15.92','Next test'],[2,'39.79','Next test'],[5,'6.37','Replay tests']]){
    await activate(capacitance+' µF');
    await activate('Measure cutoff');
    await heading('Cutoff in range');
    assert.equal(await page.locator('#result-detail').textContent(),'Measured cutoff · '+cutoff+' Hz.');
    await activate(next);
  }
}

async function verifyHighPassSignal(page,activate,heading) {
  await activate('Measure signal');
  await heading('Choose a voltage');
  await activate('Back to desk');
  await activate('10 V');
  await activate('Measure signal');
  await heading('Check the frequency ratio');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [amplitude,next] of [[0,'Next test'],[7.07,'Next test'],[4.47,'Replay tests']]){
    await activate(amplitude+' V');
    await activate('Measure signal');
    await heading('Signal measured');
    assert.equal(await page.locator('#result-detail').textContent(),'Output amplitude · '+amplitude+' V.');
    await activate(next);
  }
}

async function verifyPulseFilter(page,activate,heading) {
  await activate('0.2 τ');
  await activate('Test pulses');
  await heading('Review the pulse peaks');
  await activate('Back to desk');
  await activate('0.2 τ');
  assert.equal(await page.getByRole('button',{name:'0.2 τ',exact:true}).getAttribute('aria-pressed'),'false');
  for(const [widths,detail,next] of [
    [[1,2],'0.2 τ → 0.91 V · 1 τ → 3.16 V · 2 τ → 4.32 V.','Next test'],
    [[2],'0.5 τ → 3.93 V · 1 τ → 6.32 V · 2 τ → 8.65 V.','Next test'],
    [[2.5],'1 τ → 3.16 V · 1.5 τ → 3.88 V · 2.5 τ → 4.59 V.','Replay tests']
  ]){
    for(const width of widths) await activate(width+' τ');
    await activate('Test pulses');
    await heading('Pulses classified');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyTwoToneFilter(page,activate,heading) {
  await activate('Test filter');
  await heading('Choose a cutoff');
  await activate('Back to desk');
  for(const [cutoff,result] of [[10,'Wanted signal too weak'],[40,'Too much interference']]){
    await activate(cutoff+' Hz cutoff');
    await activate('Test filter');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [cutoff,wanted,interference,next] of [
    [20,'89.4','19.6','Next test'],[35,'86.8','21.4','Next test'],[100,'89.4','16.4','Replay tests']
  ]){
    await activate(cutoff+' Hz cutoff');
    await activate('Test filter');
    await heading('Filter tuned');
    assert.equal(await page.locator('#result-detail').textContent(),'Wanted · '+wanted+'%. Interference · '+interference+'%.');
    await activate(next);
  }
}

async function verifyDiodeBias(page,activate,heading) {
  await activate('Check diode');
  await heading('Choose a diode state');
  await activate('Back to desk');
  await activate('Below threshold');
  await activate('Check diode');
  await heading('Check the terminal voltages');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [state,difference,next] of [
    ['Conducting',0.7,'Next test'],
    ['Reverse biased',-0.7,'Next test'],
    ['Below threshold',0.3,'Next test'],
    ['Conducting',0.7,'Replay tests']
  ]){
    await activate(state);
    await activate('Check diode');
    await heading('Diode state matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Anode minus cathode · '+difference+' V. '+state+'.');
    await activate(next);
  }
}

async function verifyHalfWave(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('0, 4, 0, 4 V');
  await activate('Check trace');
  await heading('Check the negative samples');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,next] of [['0, 4, 0, 0','Next test'],['0, 0, 3, 0','Next test'],['1, 2, 0, 0','Replay tests']]){
    await activate(output+' V');
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyBridgeRectifier(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('0, 4, 0, 4 V');
  await activate('Check trace');
  await heading('Check the two diode drops');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,next] of [['0, 2.6, 0, 2.6','Next test'],['1.6, 0, 0, 1.6','Next test'],['0, 1, 0, 2','Replay tests']]){
    await activate(output+' V');
    await activate('Check trace');
    await heading('Bridge trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyRippleSmoothing(page,activate,heading) {
  await activate('Check ripple');
  await heading('Choose a capacitor');
  await activate('Back to desk');
  for(const [value,result] of [[220,'Ripple too high'],[1000,'Smaller capacitor fits']]){
    await activate(value+' µF');
    await activate('Check ripple');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [value,ripple,next] of [[470,'0.43','Next test'],[220,'0.45','Next test'],[1000,'0.25','Replay tests']]){
    await activate(value+' µF');
    await activate('Check ripple');
    await heading('Ripple within budget');
    assert.equal(await page.locator('#result-detail').textContent(),'Ripple · '+ripple+' V. Smallest fit · '+value+' µF.');
    await activate(next);
  }
}

async function verifyZenerRegulation(page,activate,heading) {
  await activate('Check regulation');
  await heading('Choose a regulation state');
  await activate('Back to desk');
  await activate('Too little current');
  await activate('Check regulation');
  await heading('Check the current budget');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [state,current,next] of [
    ['Regulates',2,'Next test'],['Too little current',1,'Next test'],
    ['Too much current',17,'Next test'],['Regulates',15,'Replay tests']
  ]){
    await activate(state);
    await activate('Check regulation');
    await heading('Regulation state matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Current available to Zener at 5 V · '+current+' mA. '+state+'.');
    await activate(next);
  }
}

async function verifyDiodeClipper(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('-4, -1, 1, 2 V');
  await activate('Check trace');
  await heading('Check both voltage limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,next] of [['-2, -1, 1, 2','Next test'],['-1, -1, 3, 3','Next test'],['0, 0, 1, 2','Replay tests']]){
    await activate(output+' V');
    await activate('Check trace');
    await heading('Clipped trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyDiodeSteering(page,activate,heading) {
  await activate('Check source');
  await heading('Choose a source');
  await activate('Back to desk');
  await activate('Source A');
  await activate('Check source');
  await heading('Compare after the diode drops');
  await activate('Back to desk');
  for(const [source,detail,next] of [
    ['Source B','4.5 V. Source B supplies the load.','Next test'],
    ['Source A','4.7 V. Source A supplies the load.','Next test'],
    ['Neither','0 V. Neither source conducts.','Replay tests']
  ]){
    await activate(source);
    await activate('Check source');
    await heading('Source matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+detail);
    await activate(next);
  }
}

async function verifyDiodeClamper(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('-3, 0, 3, 0 V');
  await activate('Check trace');
  await heading('Check the waveform shift');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,next] of [
    ['0, 3, 6, 3','Next test'],['-6, -3, 0, -3','Next test'],['1, 3, 5, 3','Replay tests']
  ]){
    await activate(output+' V');
    await activate('Check trace');
    await heading('Clamped trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyFlybackDiode(page,activate,heading) {
  await activate('Switch off');
  await heading('Choose a diode placement');
  await activate('Back to desk');
  for(const [choice,result] of [['No diode','No flyback path'],['Cathode at B','Diode reversed']]){
    await activate(choice);
    await activate('Switch off');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [terminal,next] of [['A','Next test'],['Right','Next test'],['2','Replay tests']]){
    await activate('Cathode at '+terminal);
    await activate('Switch off');
    await heading('Switch protected');
    assert.equal(await page.locator('#result-detail').textContent(),'The coil current recirculates through the diode after switch-off.');
    await activate(next);
  }
}

async function verifyDiodeCircuit(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('Clipper');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Convert AC to one polarity');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['Bridge rectifier','Smoothing capacitor','Zener regulator'],'Next test'],
    [['Clipper','Clamper','Steering diodes'],'Next test'],
    [['Flyback diode','Half-wave rectifier','Series resistor'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Circuit selection complete');
    await activate(next);
  }
}

async function verifyTransistorSwitch(page,activate,heading) {
  await activate('Test switch');
  await heading('Choose a base resistor');
  await activate('Back to desk');
  for(const [resistance,result] of [[470,'Base current too high'],[4700,'Base current too low']]){
    await activate(resistance+' Ω');
    await activate('Test switch');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [resistance,current,next] of [[1000,'2.60','Next test'],[2200,'1.95','Next test'],[470,'3.83','Replay tests']]){
    await activate(resistance+' Ω');
    await activate('Test switch');
    await heading('Switch drive matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Base current · '+current+' mA.');
    await activate(next);
  }
}

async function verifyTransistorRegion(page,activate,heading) {
  await activate('Check region');
  await heading('Choose a region');
  await activate('Back to desk');
  await activate('Active');
  await activate('Check region');
  await heading('Check the load limit');
  await activate('Back to desk');
  for(const [region,current,next] of [
    ['Cutoff',0,'Next test'],['Active',10,'Next test'],['Saturation',20,'Next test'],['Saturation',25,'Replay tests']
  ]){
    await activate(region);
    await activate('Check region');
    await heading('Region matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Collector current · '+current+' mA. '+region+'.');
    await activate(next);
  }
}

async function verifyMosfetGate(page,activate,heading) {
  await activate('Check drive');
  await heading('Choose a drive state');
  await activate('Back to desk');
  await activate('Weak drive');
  await activate('Check drive');
  await heading('Check gate-to-source voltage');
  await activate('Back to desk');
  for(const [state,drive,next] of [
    ['Off',1,'Next test'],['Weak drive',3,'Next test'],['Ready',4,'Next test'],['Weak drive',2,'Replay tests']
  ]){
    await activate(state);
    await activate('Check drive');
    await heading('Drive state matched');
    assert.equal(await page.locator('#result-detail').textContent(),'VGS · '+drive+' V. '+state+'.');
    await activate(next);
  }
}

async function verifyMosfetLoss(page,activate,heading) {
  await activate('Measure loss');
  await heading('Choose an on-resistance');
  await activate('Back to desk');
  for(const [value,result] of [[50,'Loss too high'],[10,'Higher resistance fits']]){
    await activate(value+' mΩ');
    await activate('Measure loss');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [value,loss,next] of [[25,100,'Next test'],[10,90,'Next test'],[15,240,'Replay tests']]){
    await activate(value+' mΩ');
    await activate('Measure loss');
    await heading('Loss within budget');
    assert.equal(await page.locator('#result-detail').textContent(),'Conduction loss · '+loss+' mW. Largest fit · '+value+' mΩ.');
    await activate(next);
  }
}

async function verifyPushPullSwitch(page,activate,heading) {
  await activate('Test output');
  await heading('Output differs');
  await activate('Back to desk');
  await activate('Upper switch · Off');
  await activate('Lower switch · Off');
  await activate('Test output');
  await heading('Supply short');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choice,output,next] of [
    ['Upper switch · Off','High','Next test'],
    ['Lower switch · Off','Low','Next test'],
    [null,'High impedance','Replay tests']
  ]){
    if(choice) await activate(choice);
    await activate('Test output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output · '+output+'.');
    await activate(next);
  }
}

async function verifyPwmDuty(page,activate,heading) {
  await activate('Measure average');
  await heading('Choose a duty cycle');
  await activate('Back to desk');
  for(const [duty,result] of [[0,'Average too low'],[100,'Average too high']]){
    await activate(duty+'%');
    await activate('Measure average');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [duty,voltage,next] of [[25,2,'Next test'],[50,5,'Next test'],[75,9,'Replay tests']]){
    await activate(duty+'%');
    await activate('Measure average');
    await heading('Average matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Average · '+voltage+' V at '+duty+'% duty.');
    await activate(next);
  }
}

async function verifyDeadTimeSwitch(page,activate,heading) {
  await activate('Test transition');
  await heading('Choose a delay');
  await activate('Back to desk');
  for(const [delay,result] of [[0,'Switches overlap'],[90,'Shorter delay fits']]){
    await activate(delay+' ns');
    await activate('Test transition');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [delay,starts,stops,next] of [[60,80,80,'Next test'],[30,55,50,'Next test'],[90,100,90,'Replay tests']]){
    await activate(delay+' ns');
    await activate('Test transition');
    await heading('Transition matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Incoming starts at '+starts+' ns. Outgoing stops at '+stops+' ns.');
    await activate(next);
  }
}

async function verifyOpenDrainBus(page,activate,heading) {
  await activate('Read bus');
  await heading('Choose a bus level');
  await activate('Back to desk');
  await activate('High');
  await activate('Read bus');
  await heading('Check the active paths');
  await activate('Back to desk');
  await activate('Reset activity');
  const cases=[
    ['Low','At least one device pulls the bus low.','Next test'],
    ['High','Both devices release the bus and the resistor pulls it high.','Next test'],
    ['Floating','Both devices release the bus and there is no pull-up.','Next test'],
    ['Low','At least one device pulls the bus low.','Replay tests']
  ];
  for(const [level,reason,next] of cases){
    await activate(level);
    await activate('Read bus');
    await heading('Bus level matched');
    assert.equal(await page.locator('#result-detail').textContent(),reason);
    await activate(next);
  }
}

async function verifyPullUpResistor(page,activate,heading) {
  await activate('Test pull-up');
  await heading('Choose a pull-up');
  await activate('Back to desk');
  for(const [resistance,result] of [[1,'Sink current too high'],[4.7,'Rise too slow']]){
    await activate(resistance+' kΩ');
    await activate('Test pull-up');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [resistance,current,time,next] of [
    [2.2,'1.50',483,'Next test'],[4.7,'0.70',516,'Next test'],[1,'5.00',439,'Replay tests']
  ]){
    await activate(resistance+' kΩ');
    await activate('Test pull-up');
    await heading('Pull-up matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Sink · '+current+' mA. Rise · '+time+' ns.');
    await activate(next);
  }
}

async function verifySwitchingDesign(page,activate,heading) {
  await activate('Apply');
  await heading('Choose an option');
  await activate('Back to desk');
  await activate('50%');
  await activate('Apply');
  await heading('Review your choice');
  assert.equal(await page.locator('#task').textContent(),'Set the PWM duty cycle');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [choices,next] of [
    [['25%','30 ns','25 mΩ'],'Next test'],
    [['50%','60 ns','10 mΩ'],'Next test'],
    [['75%','90 ns','15 mΩ'],'Replay tests']
  ]){
    for(const choice of choices){
      await activate(choice);
      await activate('Apply');
    }
    await heading('Switching design matched');
    await activate(next);
  }
}

async function verifyInvertingAmplifier(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose a feedback resistor');
  await activate('Back to desk');
  await activate('2 kΩ');
  await activate('Measure output');
  await heading('Output differs');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [resistance,gain,output,next] of [
    [6,-3,-3,'Next test'],[4,-4,2,'Next test'],[2,-0.5,-1,'Replay tests']
  ]){
    await activate(resistance+' kΩ');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Gain · '+gain+'×. Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyNonInvertingAmplifier(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose a feedback resistor');
  await activate('Back to desk');
  await activate('4 kΩ');
  await activate('Measure output');
  await heading('Output differs');
  assert.equal(await page.locator('#result-detail').textContent(),'Gain · 3×. Output · 3 V.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [resistance,gain,output,next] of [
    [6,4,4,'Next test'],[4,5,-2.5,'Next test'],[2,1.5,3,'Replay tests']
  ]){
    await activate(resistance+' kΩ');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Gain · '+gain+'×. Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyAmplifierRail(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('6 V');
  await activate('Measure output');
  await heading('Check the rail limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [ideal,output,next] of [[6,5,'Next test'],[-8,-6,'Next test'],[-2,-2,'Replay tests']]){
    await activate(output+' V');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Ideal · '+ideal+' V. Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyAmplifierSlew(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('8 V');
  await activate('Measure output');
  await heading('Check the slew rate');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,output,next] of [[6,6,'Next test'],[6,-2,'Next test'],[4,1,'Replay tests']]){
    await activate(output+' V');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Maximum change · '+change+' V. Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyAmplifierOffset(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('0 mV');
  await activate('Measure output');
  await heading('Check the input offset');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [input,output,next] of [[2,20,'Next test'],[-2,-40,'Next test'],[0,0,'Replay tests']]){
    await activate(output+' mV');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Effective input · '+input+' mV. Output · '+output+' mV.');
    await activate(next);
  }
}

async function verifyDifferentialAmplifier(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('880 mV');
  await activate('Measure output');
  await heading('Check the input difference');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [difference,output,next] of [[20,80,'Next test'],[-20,-100,'Next test'],[0,0,'Replay tests']]){
    await activate(output+' mV');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Difference · '+difference+' mV. Output · '+output+' mV.');
    await activate(next);
  }
}

async function verifyCommonModeRejection(page,activate,heading) {
  await activate('Check leakage');
  await heading('Choose an error');
  await activate('Back to desk');
  await activate('0 mV');
  await activate('Check leakage');
  await heading('Check the rejection ratio');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [common,ratio,error,next] of [[400,100,4,'Next test'],[-800,200,-4,'Next test'],[1500,1000,1.5,'Replay tests']]){
    await activate(error+' mV');
    await activate('Check leakage');
    await heading('Leakage matched');
    assert.equal(await page.locator('#result-detail').textContent(),common+' mV ÷ '+ratio+' = '+error+' mV.');
    await activate(next);
  }
}

async function verifyAmplifierBandwidth(page,activate,heading) {
  await activate('Check bandwidth');
  await heading('Choose a bandwidth');
  await activate('Back to desk');
  await activate('10 kHz');
  await activate('Check bandwidth');
  await heading('Check the gain');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [product,gain,bandwidth,next] of [[1000,10,100,'Next test'],[2400,40,60,'Next test'],[500,4,125,'Replay tests']]){
    await activate(bandwidth+' kHz');
    await activate('Check bandwidth');
    await heading('Bandwidth matched');
    assert.equal(await page.locator('#result-detail').textContent(),product+' kHz ÷ '+gain+' = '+bandwidth+' kHz.');
    await activate(next);
  }
}

async function verifySummingAmplifier(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('4 V');
  await activate('Measure output');
  await heading('Check the weighted sum');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [sum,output,next] of [[4,-4,'Next test'],[-1,1,'Next test'],[0,0,'Replay tests']]){
    await activate(output+' V');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Weighted sum · '+sum+' V. Output · '+output+' V.');
    await activate(next);
  }
}

async function verifyAmplifierDesign(page,activate,heading) {
  await activate('Test gain');
  await heading('Choose a gain');
  await activate('Back to desk');
  for(const gain of [2,6]){
    await activate(gain+'×');
    await activate('Test gain');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [output,bandwidth,next] of [[2,25,'Next test'],[4,60,'Next test'],[2,50,'Replay tests']]){
    await activate('4×');
    await activate('Test gain');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Peak demand · '+output+' V. Bandwidth · '+bandwidth+' kHz.');
    await activate(next);
  }
}

async function verifyActiveLowPass(page,activate,heading) {
  await activate('Measure amplitude');
  await heading('Choose an amplitude');
  await activate('Back to desk');
  await activate('71%');
  await activate('Measure amplitude');
  await heading('Check the filter response');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [ratio,percent,next] of [[0,100,'Next test'],[1,71,'Next test'],[2,45,'Replay tests']]){
    await activate(percent+'%');
    await activate('Measure amplitude');
    await heading('Amplitude matched');
    assert.equal(await page.locator('#result-detail').textContent(),ratio+'× cutoff · '+percent+'% of input amplitude.');
    await activate(next);
  }
}

async function verifyActiveHighPass(page,activate,heading) {
  await activate('Measure amplitude');
  await heading('Choose an amplitude');
  await activate('Back to desk');
  await activate('100%');
  await activate('Measure amplitude');
  await heading('Check the filter response');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [ratio,percent,next] of [[0,0,'Next test'],[1,71,'Next test'],[2,89,'Replay tests']]){
    await activate(percent+'%');
    await activate('Measure amplitude');
    await heading('Amplitude matched');
    assert.equal(await page.locator('#result-detail').textContent(),ratio+'× cutoff · '+percent+'% of input amplitude.');
    await activate(next);
  }
}

async function verifyBandPass(page,activate,heading) {
  await activate('Measure amplitude');
  await heading('Choose an amplitude');
  await activate('Back to desk');
  await activate('100%');
  await activate('Measure amplitude');
  await heading('Check both stages');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [stages,percent,next] of [['0% × 100%',0,'Next test'],['89% × 89%',80,'Next test'],['97% × 71%',69,'Replay tests']]){
    await activate(percent+'%');
    await activate('Measure amplitude');
    await heading('Amplitude matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Stage amplitudes ≈ '+stages+'. Combined · '+percent+'%.');
    await activate(next);
  }
}

async function verifyNotchSelectivity(page,activate,heading) {
  await activate('Test Q');
  await heading('Choose a quality factor');
  await activate('Back to desk');
  for(const [quality,result] of [[0.5,'Signal too weak'],[2,'Try a lower Q']]){
    await activate('Q '+quality);
    await activate('Test Q');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [quality,amplitude,minimum,next] of [[1,'83.2',80,'Next test'],[2,'94.9',90,'Next test'],[4,'95.8',95,'Replay tests']]){
    await activate('Q '+quality);
    await activate('Test Q');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Signal amplitude · '+amplitude+'%. Minimum · '+minimum+'%.');
    await activate(next);
  }
}

async function verifyAllPassPhase(page,activate,heading) {
  await activate('Measure phase');
  await heading('Choose a phase shift');
  await activate('Back to desk');
  await activate('-45°');
  await activate('Measure phase');
  await heading('Check the phase lag');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [degrees,next] of [[0,'Next test'],[-90,'Next test'],[-127,'Replay tests']]){
    await activate(degrees+'°');
    await activate('Measure phase');
    await heading('Phase matched');
    assert.equal(await page.locator('#result-detail').textContent(),degrees+'° phase shift · 100% amplitude.');
    await activate(next);
  }
}

async function verifyFilterRollOff(page,activate,heading) {
  await activate('Check order');
  await heading('Choose a filter order');
  await activate('Back to desk');
  await activate('Order 2');
  await activate('Check order');
  await heading('Check the roll-off');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [order,slope,next] of [[1,20,'Next test'],[2,40,'Next test'],[3,60,'Replay tests']]){
    await activate('Order '+order);
    await activate('Check order');
    await heading('Order matched');
    assert.equal(await page.locator('#result-detail').textContent(),slope+' dB/decade · Order '+order+'.');
    await activate(next);
  }
}

async function verifyFilterGroupDelay(page,activate,heading) {
  await activate('Measure delay');
  await heading('Choose a delay');
  await activate('Back to desk');
  await activate('50 µs');
  await activate('Measure delay');
  await heading('Check the phase slope');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [drop,interval,delay,next] of [[36,1000,100,'Next test'],[36,2000,50,'Next test'],[18,250,200,'Replay tests']]){
    await activate(delay+' µs');
    await activate('Measure delay');
    await heading('Delay matched');
    assert.equal(await page.locator('#result-detail').textContent(),drop+'° across '+interval+' Hz · '+delay+' µs.');
    await activate(next);
  }
}

async function verifyFilterRiseTime(page,activate,heading) {
  await activate('Measure rise');
  await heading('Choose a rise time');
  await activate('Back to desk');
  await activate('159 µs');
  await activate('Measure rise');
  await heading('Check the rise time');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [bandwidth,rise,next] of [[1,350,'Next test'],[5,70,'Next test'],[10,35,'Replay tests']]){
    await activate(rise+' µs');
    await activate('Measure rise');
    await heading('Rise time matched');
    assert.equal(await page.locator('#result-detail').textContent(),bandwidth+' kHz bandwidth · '+rise+' µs rise time.');
    await activate(next);
  }
}

async function verifyFilterSettlingTime(page,activate,heading) {
  await activate('Measure settling');
  await heading('Choose a settling time');
  await activate('Back to desk');
  await activate('230 µs');
  await activate('Measure settling');
  await heading('Check the error band');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [tolerance,settling,next] of [[5,300,'Next test'],[1,461,'Next test'],[2,196,'Replay tests']]){
    await activate(settling+' µs');
    await activate('Measure settling');
    await heading('Settling time matched');
    assert.equal(await page.locator('#result-detail').textContent(),tolerance+'% error band · '+settling+' µs settling time.');
    await activate(next);
  }
}

async function verifyFilterDesign(page,activate,heading) {
  await activate('Test cutoff');
  await heading('Choose a cutoff');
  await activate('Back to desk');
  for(const cutoff of [100,400]){
    await activate(cutoff+' Hz');
    await activate('Test cutoff');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [cutoff,wanted,noise,next] of [[200,'89.4','19.6','Next test'],[600,'83.2','24.3','Next test'],[800,'70.7','19.6','Replay tests']]){
    await activate(cutoff+' Hz');
    await activate('Test cutoff');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Wanted · '+wanted+'%. Noise · '+noise+'%.');
    await activate(next);
  }
}

async function verifyRegulatorDropout(page,activate,heading) {
  await activate('Measure output');
  await heading('Choose an output');
  await activate('Back to desk');
  await activate('5.5 V');
  await activate('Measure output');
  await heading('Check the headroom');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,mode,next] of [[5,'Regulating','Next test'],[4.7,'Dropout','Next test'],[3.3,'Regulating','Replay tests']]){
    await activate(output+' V');
    await activate('Measure output');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),mode+' · '+output+' V output.');
    await activate(next);
  }
}

async function verifyRegulatorThermal(page,activate,heading) {
  await activate('Measure temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('50 °C');
  await activate('Measure temperature');
  await heading('Check the heat rise');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [temperature,power,next] of [[75,1,'Next test'],[90,2,'Next test'],[55,0.2,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Measure temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),power+' W dissipated · '+temperature+' °C junction.');
    await activate(next);
  }
}

async function verifyBuckConverter(page,activate,heading) {
  await activate('Test duty cycle');
  await heading('Choose a duty cycle');
  await activate('Back to desk');
  await activate('50%');
  await activate('Test duty cycle');
  await heading('Check the duty cycle');
  assert.equal(await page.locator('#result-detail').textContent(),'50% on-time · 6 V output.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [duty,output,next] of [[25,3,'Next test'],[60,12,'Next test'],[80,8,'Replay tests']]){
    await activate(duty+'%');
    await activate('Test duty cycle');
    await heading('Target matched');
    assert.equal(await page.locator('#result-detail').textContent(),duty+'% on-time · '+output+' V output.');
    await activate(next);
  }
}

async function verifyBoostConverter(page,activate,heading) {
  await activate('Test duty cycle');
  await heading('Choose a duty cycle');
  await activate('Back to desk');
  await activate('25%');
  await activate('Test duty cycle');
  await heading('Check the duty cycle');
  assert.equal(await page.locator('#result-detail').textContent(),'25% on-time · 8 V output.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [duty,output,next] of [[50,12,'Next test'],[40,15,'Next test'],[75,20,'Replay tests']]){
    await activate(duty+'%');
    await activate('Test duty cycle');
    await heading('Target matched');
    assert.equal(await page.locator('#result-detail').textContent(),duty+'% on-time · '+output+' V output.');
    await activate(next);
  }
}

async function verifyInvertingBuckBoost(page,activate,heading) {
  await activate('Test duty cycle');
  await heading('Choose a duty cycle');
  await activate('Back to desk');
  await activate('50%');
  await activate('Test duty cycle');
  await heading('Check the duty cycle');
  assert.equal(await page.locator('#result-detail').textContent(),'50% on-time · -12 V output.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [duty,output,next] of [[25,-4,'Next test'],[50,-8,'Next test'],[75,-15,'Replay tests']]){
    await activate(duty+'%');
    await activate('Test duty cycle');
    await heading('Target matched');
    assert.equal(await page.locator('#result-detail').textContent(),duty+'% on-time · '+output+' V output.');
    await activate(next);
  }
}

async function verifyInductorRipple(page,activate,heading) {
  await activate('Measure ripple');
  await heading('Choose a ripple current');
  await activate('Back to desk');
  await activate('150 mA');
  await activate('Measure ripple');
  await heading('Check the current rise');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [ripple,next] of [[300,'Next test'],[600,'Next test'],[300,'Replay tests']]){
    await activate(ripple+' mA');
    await activate('Measure ripple');
    await heading('Ripple matched');
    assert.equal(await page.locator('#result-detail').textContent(),ripple+' mA peak-to-peak.');
    await activate(next);
  }
}

async function verifyOutputRipple(page,activate,heading) {
  await activate('Measure ripple');
  await heading('Choose a ripple voltage');
  await activate('Back to desk');
  await activate('20 mV');
  await activate('Measure ripple');
  await heading('Check the capacitor ripple');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [ripple,next] of [[10,'Next test'],[5,'Next test'],[25,'Replay tests']]){
    await activate(ripple+' mV');
    await activate('Measure ripple');
    await heading('Ripple matched');
    assert.equal(await page.locator('#result-detail').textContent(),ripple+' mV peak-to-peak.');
    await activate(next);
  }
}

async function verifyConverterEfficiency(page,activate,heading) {
  await activate('Measure efficiency');
  await heading('Choose an efficiency');
  await activate('Back to desk');
  await activate('80%');
  await activate('Measure efficiency');
  await heading('Check the power ratio');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [efficiency,loss,next] of [[90,'1.0','Next test'],[80,'2.4','Next test'],[95,'0.5','Replay tests']]){
    await activate(efficiency+'%');
    await activate('Measure efficiency');
    await heading('Efficiency matched');
    assert.equal(await page.locator('#result-detail').textContent(),efficiency+'% efficient · '+loss+' W lost.');
    await activate(next);
  }
}

async function verifyPeakCurrentLimit(page,activate,heading) {
  await activate('Test load');
  await heading('Choose a load current');
  await activate('Back to desk');
  for(const [load,result] of [[600,'Load can increase'],[1000,'Peak exceeds limit']]){
    await activate(load+' mA');
    await activate('Test load');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [load,peak,next] of [[800,1000,'Next test'],[1200,1500,'Next test'],[750,900,'Replay tests']]){
    await activate(load+' mA');
    await activate('Test load');
    await heading('Limit matched');
    assert.equal(await page.locator('#result-detail').textContent(),load+' mA load · '+peak+' mA peak.');
    await activate(next);
  }
}

async function verifyBuckPowerDesign(page,activate,heading) {
  await activate('Test stage');
  await heading('Choose an output stage');
  await activate('Back to desk');
  for(const option of ['300 mA / 20 µF','600 mA / 80 µF']){
    await activate(option);
    await activate('Test stage');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [option,peak,ripple,next] of [['400 mA / 40 µF',1000,10,'Next test'],['400 mA / 40 µF',1200,10,'Next test'],['600 mA / 80 µF',800,7.5,'Replay tests']]){
    await activate(option);
    await activate('Test stage');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Peak · '+peak+' mA. Ripple · '+ripple+' mV.');
    await activate(next);
  }
}

async function verifyComparatorThreshold(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose a logic trace');
  await activate('Back to desk');
  await activate('101');
  await activate('Check trace');
  await heading('Check the reference');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [bits,next] of [['010','Next test'],['110','Next test'],['011','Replay tests']]){
    await activate(bits);
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output trace · '+bits+'.');
    await activate(next);
  }
}

async function verifySchmittTrigger(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose a logic trace');
  await activate('Back to desk');
  await activate('0100');
  await activate('Check trace');
  await heading('Check the retained state');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [bits,next] of [['0110','Next test'],['1101','Next test'],['0011','Replay tests']]){
    await activate(bits);
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output trace · '+bits+'.');
    await activate(next);
  }
}

async function verifyWindowComparator(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose a logic trace');
  await activate('Back to desk');
  await activate('101');
  await activate('Check trace');
  await heading('Check both limits');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [bits,next] of [['010','Next test'],['110','Next test'],['011','Replay tests']]){
    await activate(bits);
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output trace · '+bits+'.');
    await activate(next);
  }
}

async function verifySwitchDebounce(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose a logic trace');
  await activate('Back to desk');
  await activate('10111');
  await activate('Check trace');
  await heading('Check consecutive samples');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [bits,next] of [['00011','Next test'],['11100','Next test'],['00000','Replay tests']]){
    await activate(bits);
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output trace · '+bits+'.');
    await activate(next);
  }
}

async function verifyRetriggerablePulse(page,activate,heading) {
  await activate('Check pulse');
  await heading('Choose an end time');
  await activate('Back to desk');
  await activate('5 ms');
  await activate('Check pulse');
  await heading('Check the last trigger');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [end,next] of [[8,'Next test'],[13,'Next test'],[10,'Replay tests']]){
    await activate(end+' ms');
    await activate('Check pulse');
    await heading('End time matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Final pulse ends at '+end+' ms.');
    await activate(next);
  }
}

async function verifyNonRetriggerablePulse(page,activate,heading) {
  await activate('Check pulse');
  await heading('Choose an end time');
  await activate('Back to desk');
  await activate('8 ms');
  await activate('Check pulse');
  await heading('Check which triggers count');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [end,next] of [[5,'Next test'],[10,'Next test'],[12,'Replay tests']]){
    await activate(end+' ms');
    await activate('Check pulse');
    await heading('End time matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Final pulse ends at '+end+' ms.');
    await activate(next);
  }
}

async function verifyPwmHeating(page,activate,heading) {
  await activate('Measure heating');
  await heading('Choose a power');
  await activate('Back to desk');
  await activate('1.5 W');
  await activate('Measure heating');
  await heading('Check the on-time power');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [average,onPower,next] of [[6,24,'Next test'],[10,20,'Next test'],[12,16,'Replay tests']]){
    await activate(average+' W');
    await activate('Measure heating');
    await heading('Heating matched');
    assert.equal(await page.locator('#result-detail').textContent(),onPower+' W while on · '+average+' W average.');
    await activate(next);
  }
}

async function verifySampleHoldTiming(page,activate,heading) {
  await activate('Check trace');
  await heading('Choose an output trace');
  await activate('Back to desk');
  await activate('1 · 4 · 2 · 3');
  await activate('Check trace');
  await heading('Check the hold steps');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [voltages,next] of [['1 · 1 · 2 · 2','Next test'],['0 · 2 · 2 · 1','Next test'],['3 · 1 · 1 · 1','Replay tests']]){
    await activate(voltages);
    await activate('Check trace');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Output trace · '+voltages+' V.');
    await activate(next);
  }
}

async function verifySampleHoldDroop(page,activate,heading) {
  await activate('Measure droop');
  await heading('Choose a voltage drop');
  await activate('Back to desk');
  await activate('40 mV');
  await activate('Measure droop');
  await heading('Check the lost charge');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [droop,next] of [[20,'Next test'],[10,'Next test'],[30,'Replay tests']]){
    await activate(droop+' mV');
    await activate('Measure droop');
    await heading('Droop matched');
    assert.equal(await page.locator('#result-detail').textContent(),droop+' mV lost during the hold.');
    await activate(next);
  }
}

async function verifyHoldCapacitorDesign(page,activate,heading) {
  await activate('Test capacitor');
  await heading('Choose a capacitor');
  await activate('Back to desk');
  for(const [value,time,droop] of [[2,20,20],[8,80,5]]){
    await activate(value+' µF');
    await activate('Test capacitor');
    await heading('Design missed a limit');
    assert.equal(await page.locator('#result-detail').textContent(),'Acquisition · '+time+' ms. Droop · '+droop+' mV.');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [value,time,droop,next] of [[4,40,10,'Next test'],[3,15,10,'Next test'],[2,40,12,'Replay tests']]){
    await activate(value+' µF');
    await activate('Test capacitor');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Acquisition · '+time+' ms. Droop · '+droop+' mV.');
    await activate(next);
  }
}

async function verifySarConversion(page,activate,heading) {
  await activate('Check code');
  await heading('Choose a code');
  await activate('Back to desk');
  await activate('110');
  await activate('Check code');
  await heading('Check the trial bits');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [code,trials,next] of [['101','100 → 110 → 101','Next test'],['011','100 → 010 → 011','Next test'],['111','100 → 110 → 111','Replay tests']]){
    await activate(code);
    await activate('Check code');
    await heading('Code matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Trials · '+trials+'. Final code · '+code+'.');
    await activate(next);
  }
}

async function verifyFlashAdc(page,activate,heading) {
  await activate('Check code');
  await heading('Choose a code');
  await activate('Back to desk');
  await activate('01');
  await activate('Check code');
  await heading('Check the thresholds');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [code,levels,next] of [['00','000','Next test'],['10','110','Next test'],['11','111','Replay tests']]){
    await activate(code);
    await activate('Check code');
    await heading('Code matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Comparators · '+levels+'. Code · '+code+'.');
    await activate(next);
  }
}

async function verifyLadderDac(page,activate,heading) {
  await activate('Measure voltage');
  await heading('Choose a voltage');
  await activate('Back to desk');
  await activate('4 V');
  await activate('Measure voltage');
  await heading('Check the bit weights');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [output,detail,next] of [[5,'4 + 0 + 1 = 5 V.','Next test'],[1.5,'0 + 1 + 0.5 = 1.5 V.','Next test'],[7,'4 + 2 + 1 = 7 V.','Replay tests']]){
    await activate(output+' V');
    await activate('Measure voltage');
    await heading('Voltage matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyAdcCodeStep(page,activate,heading) {
  await activate('Measure code step');
  await heading('Choose a code width');
  await activate('Back to desk');
  await activate('5 mV');
  await activate('Measure code step');
  await heading('Check the bin count');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [width,bins,next] of [[10,256,'Next test'],[2.5,1024,'Next test'],[1,4096,'Replay tests']]){
    await activate(width+' mV');
    await activate('Measure code step');
    await heading('Code width matched');
    assert.equal(await page.locator('#result-detail').textContent(),bins+' bins · '+width+' mV per bin.');
    await activate(next);
  }
}

async function verifyAdcCalibration(page,activate,heading) {
  await activate('Check correction');
  await heading('Choose a corrected voltage');
  await activate('Back to desk');
  await activate('1100 mV');
  await activate('Check correction');
  await heading('Check the correction order');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [voltage,next] of [[1000,'Next test'],[1000,'Next test'],[500,'Replay tests']]){
    await activate(voltage+' mV');
    await activate('Check correction');
    await heading('Correction matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Corrected input · '+voltage+' mV.');
    await activate(next);
  }
}

async function verifyAdcMissingCode(page,activate,heading) {
  await activate('Check bin');
  await heading('Choose a missing code');
  await activate('Back to desk');
  await activate('Code 2');
  await activate('Check bin');
  await heading('This code has a bin');
  assert.equal(await page.locator('#result-detail').textContent(),'Code 2 · 20 mV wide · DNL 1 LSB.');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [code,next] of [[1,'Next test'],[0,'Next test'],[2,'Replay tests']]){
    await activate('Code '+code);
    await activate('Check bin');
    await heading('Missing code found');
    assert.equal(await page.locator('#result-detail').textContent(),'Code '+code+' · 0 mV wide · DNL -1 LSB.');
    await activate(next);
  }
}

async function verifyAdcReferenceDrift(page,activate,heading) {
  await activate('Check voltage');
  await heading('Choose an input voltage');
  await activate('Back to desk');
  await activate('2500 mV');
  await activate('Check voltage');
  await heading('Check the measured reference');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [input,estimate,next] of [[2400,2500,'Next test'],[1300,1250,'Next test'],[3000,3072,'Replay tests']]){
    await activate(input+' mV');
    await activate('Check voltage');
    await heading('Voltage matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Measured ref · '+input+' mV. Nominal ref · '+estimate+' mV.');
    await activate(next);
  }
}

async function verifyDacMonotonicity(page,activate,heading) {
  await activate('Check steps');
  await heading('Choose a step');
  await activate('Back to desk');
  await activate('No drop');
  await activate('Check steps');
  await heading('Check adjacent readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [option,detail,next] of [['Code 3','Code 3 drops 2 mV.','Next test'],['No drop','No downward step.','Next test'],['Code 2','Code 2 drops 4 mV.','Replay tests']]){
    await activate(option);
    await activate('Check steps');
    await heading('Trace matched');
    assert.equal(await page.locator('#result-detail').textContent(),detail);
    await activate(next);
  }
}

async function verifyDacSettlingTrace(page,activate,heading) {
  await activate('Check settling');
  await heading('Choose a settling time');
  await activate('Back to desk');
  await activate('1 µs');
  await activate('Check settling');
  await heading('Check the full trace');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [settling,next] of [[3,'Next test'],[2,'Next test'],[4,'Replay tests']]){
    await activate(settling+' µs');
    await activate('Check settling');
    await heading('Settling time matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Last outside at '+(settling-1)+' µs. Settled at '+settling+' µs.');
    await activate(next);
  }
}

async function verifyAdcSelection(page,activate,heading) {
  await activate('Test ADC');
  await heading('Choose an ADC');
  await activate('Back to desk');
  for(const option of ['8 bit / 40 kS/s','12 bit / 20 kS/s']){
    await activate(option);
    await activate('Test ADC');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [option,width,rate,next] of [['10 bit / 25 kS/s',4,25,'Next test'],['12 bit / 8 kS/s',0.5,8,'Next test'],['8 bit / 60 kS/s',4,60,'Replay tests']]){
    await activate(option);
    await activate('Test ADC');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Step · '+width+' mV. Sample rate · '+rate+' kS/s.');
    await activate(next);
  }
}

async function verifyDividerFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Lower leg open');
  await activate('Check diagnosis');
  await heading('Check the midpoint');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,reading,next] of [['Upper leg open',0,'Next test'],['Lower leg open',8,'Next test'],['Both legs intact',5,'Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · '+reading+' V measured.');
    await activate(next);
  }
}

async function verifyLedFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('LED shorted');
  await activate('Check diagnosis');
  await heading('Check voltage and current');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,voltage,current,next] of [['LED open',6,0,'Next test'],['LED shorted',0,20,'Next test'],['LED healthy',2.1,13,'Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · '+voltage+' V across LED · '+current+' mA.');
    await activate(next);
  }
}

async function verifyMosfetSwitchFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Healthy switch');
  await activate('Check diagnosis');
  await heading('Check both gate states');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,low,high,next] of [['Stuck open',5,5,'Next test'],['Stuck closed',0,0,'Next test'],['Healthy switch',5,0,'Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · Drain '+low+' V → '+high+' V.');
    await activate(next);
  }
}

async function verifyCapacitorFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Capacitor healthy');
  await activate('Check diagnosis');
  await heading('Check the charging response');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,early,late,next] of [['Capacitor open',5,5,'Next test'],['Capacitor shorted',0,0,'Next test'],['Capacitor healthy',1,4.8,'Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · Node '+early+' V → '+late+' V.');
    await activate(next);
  }
}

async function verifyRelayCoilFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Open coil');
  await activate('Check diagnosis');
  await heading('Check voltage and current');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,detail,next] of [['Healthy coil','240 Ω from 12 V and 50 mA.','Next test'],['Open coil','No current at 12 V.','Next test'],['Low resistance','60 Ω from 6 V and 100 mA.','Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · '+detail);
    await activate(next);
  }
}

async function verifySupplySag(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Excess resistance');
  await activate('Check diagnosis');
  await heading('Check the unloaded voltage and sag');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [diagnosis,resistance,next] of [['Healthy supply',0.5,'Next test'],['Excess resistance',1,'Next test'],['Low set point',0.5,'Replay tests']]){
    await activate(diagnosis);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),diagnosis+' · '+resistance+' Ω effective source resistance.');
    await activate(next);
  }
}

async function verifyGroundReturnFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('B–C');
  await activate('Check diagnosis');
  await heading('Compare adjacent nodes');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [connection,voltage,next] of [['A–B',300,'Next test'],['B–C',230,'Next test'],['C–D',240,'Replay tests']]){
    await activate(connection);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),voltage+' mV across '+connection+'.');
    await activate(next);
  }
}

async function verifyAmplifierChainFault(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Stage 3');
  await activate('Check diagnosis');
  await heading('Check each stage gain');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [stage,gains,next] of [[1,'1× → 2× → 2×','Next test'],[2,'2× → 1× → 2×','Next test'],[3,'2× → 2× → 1×','Replay tests']]){
    await activate('Stage '+stage);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Stage '+stage+' gain 1×. Chain gains · '+gains+'.');
    await activate(next);
  }
}

async function verifyBenchSupplyLimit(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Current limiting');
  await activate('Check diagnosis');
  await heading('Compare demand with the limit');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [mode,voltage,current,next] of [['Voltage regulation',12,0.5,'Next test'],['Current limiting',6,1,'Next test'],['At the boundary',10,0.5,'Replay tests']]){
    await activate(mode);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),mode+' · '+voltage+' V output · '+current+' A load.');
    await activate(next);
  }
}

async function verifyCircuitTroubleshooting(page,activate,heading) {
  await activate('Check diagnosis');
  await heading('Choose a diagnosis');
  await activate('Back to desk');
  await activate('Gain fault');
  await activate('Check diagnosis');
  await heading('Check all three readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [fault,supply,gain,ground,next] of [['Supply fault',4,2,20,'Next test'],['Gain fault',5,1,30,'Next test'],['Return fault',5,2,220,'Replay tests']]){
    await activate(fault);
    await activate('Check diagnosis');
    await heading('Diagnosis matched');
    assert.equal(await page.locator('#result-detail').textContent(),fault+' · '+supply+' V supply · '+gain+'× gain · '+ground+' mV return drop.');
    await activate(next);
  }
}
