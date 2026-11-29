const assert = require('node:assert/strict');

module.exports = [
  ['C05-003','Sensor Sensitivity Desk','sensor-sensitivity-desk',verifySensitivity,'Sensors & Measurement'],
  ['C05-004','Sensor Display Resolution Desk','sensor-display-resolution-desk',verifyDisplayResolution,'Sensors & Measurement'],
  ['C05-005','Sensor Repeatability Desk','sensor-repeatability-desk',verifyRepeatability,'Sensors & Measurement'],
  ['C05-006','Sensor Hysteresis Desk','sensor-hysteresis-desk',verifySensorHysteresis,'Sensors & Measurement'],
  ['C05-007','Sensor Drift Desk','sensor-drift-desk',verifySensorDrift,'Sensors & Measurement'],
  ['C05-008','Sensor Linearity Desk','sensor-linearity-desk',verifySensorLinearity,'Sensors & Measurement'],
  ['C05-009','Sensor Response Time Desk','sensor-response-time-desk',verifySensorResponseTime,'Sensors & Measurement'],
  ['C05-010','Sensor Selection Lab','sensor-selection-lab',verifySensorSelection,'Sensors & Measurement'],
  ['C05-011','RTD Resistance Desk','rtd-resistance-desk',verifyRtdResistance,'Sensors & Measurement'],
  ['C05-012','RTD Lead Compensation Desk','rtd-lead-compensation-desk',verifyRtdLeadCompensation,'Sensors & Measurement'],
  ['C05-013','NTC Calibration Desk','ntc-calibration-desk',verifyNtcCalibration,'Sensors & Measurement'],
  ['C05-014','NTC Interpolation Desk','ntc-interpolation-desk',verifyNtcInterpolation,'Sensors & Measurement'],
  ['C05-015','Thermistor Self-Heating Desk','thermistor-self-heating-desk',verifyThermistorSelfHeating,'Sensors & Measurement'],
  ['C05-016','Thermocouple Reference Desk','thermocouple-reference-desk',verifyThermocoupleReference,'Sensors & Measurement'],
  ['C05-017','Analog Temperature Offset Desk','analog-temperature-offset-desk',verifyAnalogTemperatureOffset,'Sensors & Measurement'],
  ['C05-018','Signed Temperature Register Desk','signed-temperature-register-desk',verifySignedTemperature,'Sensors & Measurement'],
  ['C05-019','Temperature Current Loop Desk','temperature-current-loop-desk',verifyTemperatureCurrentLoop,'Sensors & Measurement'],
  ['C05-020','Sensor Excitation Design Lab','sensor-excitation-design-lab',verifySensorExcitation,'Sensors & Measurement'],
  ['C05-021','Load Cell Force Desk','load-cell-force-desk',verifyLoadCellForce,'Sensors & Measurement'],
  ['C05-022','Load Cell Tare Desk','load-cell-tare-desk',verifyLoadCellTare,'Sensors & Measurement'],
  ['C05-023','Load Cell Creep Desk','load-cell-creep-desk',verifyLoadCellCreep,'Sensors & Measurement'],
  ['C05-024','Strain Gauge Factor Desk','strain-gauge-factor-desk',verifyStrainGaugeFactor,'Sensors & Measurement'],
  ['C05-025','Quarter-Bridge Strain Desk','quarter-bridge-strain-desk',verifyQuarterBridgeStrain,'Sensors & Measurement'],
  ['C05-026','Half-Bridge Strain Desk','half-bridge-strain-desk',verifyHalfBridgeStrain,'Sensors & Measurement'],
  ['C05-027','Bridge Common-Mode Desk','bridge-common-mode-desk',verifyBridgeCommonMode,'Sensors & Measurement'],
  ['C05-028','Load Cell Gain Desk','load-cell-gain-desk',verifyLoadCellGain,'Sensors & Measurement'],
  ['C05-029','Load Cell Capacity Desk','load-cell-capacity-desk',verifyLoadCellCapacity,'Sensors & Measurement'],
  ['C05-030','Weighing System Design Lab','weighing-system-design-lab',verifyWeighingSystemDesign,'Sensors & Measurement'],
  ['C05-031','Gauge Pressure Desk','gauge-pressure-desk',verifyGaugePressure,'Sensors & Measurement'],
  ['C05-032','Filter Pressure Drop Desk','filter-pressure-drop-desk',verifyFilterPressureDrop,'Sensors & Measurement'],
  ['C05-033','Hydrostatic Depth Desk','hydrostatic-depth-desk',verifyHydrostaticDepth,'Sensors & Measurement'],
  ['C05-034','Sealed Tank Level Desk','sealed-tank-level-desk',verifySealedTankLevel,'Sensors & Measurement'],
];

async function verifySensitivity(page,activate,heading) {
  await activate('Check sensitivity');
  await heading('Choose a sensitivity');
  await activate('Back to desk');
  await activate('2 mV/°C');
  await activate('Check sensitivity');
  await heading('Check the output change');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,interval,value,next] of [[60,20,3,'Next test'],[-50,10,-5,'Next test'],[20,40,0.5,'Replay tests']]){
    await activate(value+' mV/°C');
    await activate('Check sensitivity');
    await heading('Sensitivity matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' mV ÷ '+interval+' °C = '+value+' mV/°C.');
    await activate(next);
  }
}

async function verifyDisplayResolution(page,activate,heading) {
  await activate('Check display');
  await heading('Choose a display change');
  await activate('Back to desk');
  await activate('0.3 °C');
  await activate('Check display');
  await heading('Round each reading first');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,display,next] of [[0,'20 → 20','Next test'],[1,'20 → 21','Next test'],[-0.5,'21.5 → 21','Replay tests']]){
    await activate(change+' °C');
    await activate('Check display');
    await heading('Display change matched');
    assert.equal(await page.locator('#result-detail').textContent(),display+' °C displayed.');
    await activate(next);
  }
}

async function verifyRepeatability(page,activate,heading) {
  await activate('Check repeatability');
  await heading('Choose a verdict');
  await activate('Back to desk');
  await activate('Over limit');
  await activate('Check repeatability');
  await heading('Compare the spread');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [verdict,spread,limit,next] of [['Within limit',3,5,'Next test'],['Over limit',8,5,'Next test'],['Within limit',4,4,'Replay tests']]){
    await activate(verdict);
    await activate('Check repeatability');
    await heading('Verdict matched');
    assert.equal(await page.locator('#result-detail').textContent(),spread+' mV spread · '+limit+' mV limit.');
    await activate(next);
  }
}

async function verifySensorHysteresis(page,activate,heading) {
  await activate('Check sweeps');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('20 °C');
  await activate('Check sweeps');
  await heading('Compare the paired readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [temperature,gap,next] of [[10,5,'Next test'],[20,7,'Next test'],[30,8,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check sweeps');
    await heading('Hysteresis matched');
    assert.equal(await page.locator('#result-detail').textContent(),gap+' mV maximum gap at '+temperature+' °C.');
    await activate(next);
  }
}

async function verifySensorDrift(page,activate,heading) {
  await activate('Check drift');
  await heading('Choose a drift rate');
  await activate('Back to desk');
  await activate('6 mV/h');
  await activate('Check drift');
  await heading('Compare both readings');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,hours,rate,next] of [[6,3,2,'Next test'],[-6,2,-3,'Next test'],[0,5,0,'Replay tests']]){
    await activate(rate+' mV/h');
    await activate('Check drift');
    await heading('Drift rate matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' mV ÷ '+hours+' h = '+rate+' mV/h.');
    await activate(next);
  }
}

async function verifySensorLinearity(page,activate,heading) {
  await activate('Check residuals');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('20 °C');
  await activate('Check residuals');
  await heading('Compare with the ideal line');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [temperature,error,next] of [[10,4,'Next test'],[20,7,'Next test'],[30,5,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check residuals');
    await heading('Residual matched');
    assert.equal(await page.locator('#result-detail').textContent(),error+' mV absolute error at '+temperature+' °C.');
    await activate(next);
  }
}

async function verifySensorResponseTime(page,activate,heading) {
  await activate('Check response');
  await heading('Choose a time');
  await activate('Back to desk');
  await activate('20 ms');
  await activate('Check response');
  await heading('Check the first crossing');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [threshold,time,next] of [[90,10,'Next test'],[180,20,'Next test'],[135,30,'Replay tests']]){
    await activate(time+' ms');
    await activate('Check response');
    await heading('Response time matched');
    assert.equal(await page.locator('#result-detail').textContent(),threshold+' mV threshold · First reached at '+time+' ms.');
    await activate(next);
  }
}

async function verifySensorSelection(page,activate,heading) {
  await activate('Test sensor');
  await heading('Choose a sensor');
  await activate('Back to desk');
  for(const choice of ['2 mV/°C / 30 ms','8 mV/°C / 60 ms']){
    await activate(choice);
    await activate('Test sensor');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [choice,resolution,time,next] of [['4 mV/°C / 40 ms',1,40,'Next test'],['4 mV/°C / 20 ms',0.5,20,'Next test'],['6 mV/°C / 20 ms',1,20,'Replay tests']]){
    await activate(choice);
    await activate('Test sensor');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Resolution · '+resolution+' °C. T90 · '+time+' ms.');
    await activate(next);
  }
}

async function verifyRtdResistance(page,activate,heading) {
  await activate('Check temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('8 °C');
  await activate('Check temperature');
  await heading('Check the resistance change');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,temperature,next] of [[8,20,'Next test'],[-4,-10,'Next test'],[20,50,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' Ω ÷ 0.4 Ω/°C = '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyRtdLeadCompensation(page,activate,heading) {
  await activate('Check compensation');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('25 °C');
  await activate('Check compensation');
  await heading('Check both leads');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [element,temperature,next] of [[108,20,'Next test'],[100,0,'Next test'],[96,-10,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check compensation');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),element+' Ω element · '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyNtcCalibration(page,activate,heading) {
  await activate('Check temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('20 °C');
  await activate('Check temperature');
  await heading('Check the calibration row');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [resistance,temperature,next] of [[10,25,'Next test'],[8,30,'Next test'],[12.5,20,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),resistance+' kΩ corresponds to '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyNtcInterpolation(page,activate,heading) {
  await activate('Check temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('21.25 °C');
  await activate('Check temperature');
  await heading('Check the interval fraction');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [percent,temperature,next] of [[50,22.5,'Next test'],[25,26.25,'Next test'],[50,32.5,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),percent+'% of the interval · '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyThermistorSelfHeating(page,activate,heading) {
  await activate('Check heating');
  await heading('Choose a temperature rise');
  await activate('Back to desk');
  await activate('2 °C');
  await activate('Check heating');
  await heading('Check power and dissipation');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [power,rise,next] of [[2,1,'Next test'],[8,4,'Next test'],[8,2,'Replay tests']]){
    await activate(rise+' °C');
    await activate('Check heating');
    await heading('Rise matched');
    assert.equal(await page.locator('#result-detail').textContent(),power+' mW · '+rise+' °C above ambient.');
    await activate(next);
  }
}

async function verifyThermocoupleReference(page,activate,heading) {
  await activate('Check temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('20 °C');
  await activate('Check temperature');
  await heading('Include the reference junction');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [reference,difference,temperature,next] of [[25,20,45,'Next test'],[30,-10,20,'Next test'],[18,0,18,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),reference+' °C reference + ('+difference+' °C difference) = '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyAnalogTemperatureOffset(page,activate,heading) {
  await activate('Check temperature');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('75 °C');
  await activate('Check temperature');
  await heading('Remove the offset first');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [difference,temperature,next] of [[250,25,'Next test'],[-80,-8,'Next test'],[0,0,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check temperature');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),difference+' mV after offset · '+temperature+' °C.');
    await activate(next);
  }
}

async function verifySignedTemperature(page,activate,heading) {
  await activate('Decode register');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('45 °C');
  await activate('Decode register');
  await heading('Check the sign bit');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [count,temperature,next] of [[45,22.5,'Next test'],[-15,-7.5,'Next test'],[-128,-64,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Decode register');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),'Signed count '+count+' · '+temperature+' °C.');
    await activate(next);
  }
}

async function verifyTemperatureCurrentLoop(page,activate,heading) {
  await activate('Check loop');
  await heading('Choose a temperature');
  await activate('Back to desk');
  await activate('0 °C');
  await activate('Check loop');
  await heading('Use the 4 mA baseline');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [percent,temperature,next] of [[0,-20,'Next test'],[50,20,'Next test'],[87.5,70,'Replay tests']]){
    await activate(temperature+' °C');
    await activate('Check loop');
    await heading('Temperature matched');
    assert.equal(await page.locator('#result-detail').textContent(),percent+'% of span · '+temperature+' °C.');
    await activate(next);
  }
}

async function verifySensorExcitation(page,activate,heading) {
  await activate('Test current');
  await heading('Choose an excitation current');
  await activate('Back to desk');
  for(const current of [0.5,2]){
    await activate(current+' mA');
    await activate('Test current');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [current,voltage,rise,next] of [[1,2,0.5,'Next test'],[0.5,0.5,0.125,'Next test'],[0.25,1,0.125,'Replay tests']]){
    await activate(current+' mA');
    await activate('Test current');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Signal · '+voltage+' V. Rise · '+rise+' °C.');
    await activate(next);
  }
}

async function verifyLoadCellForce(page,activate,heading) {
  await activate('Check force');
  await heading('Choose a force');
  await activate('Back to desk');
  await activate('25 N');
  await activate('Check force');
  await heading('Check the full-load signal');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [fullLoad,force,next] of [[10,50,'Next test'],[20,25,'Next test'],[16,75,'Replay tests']]){
    await activate(force+' N');
    await activate('Check force');
    await heading('Force matched');
    assert.equal(await page.locator('#result-detail').textContent(),fullLoad+' mV at 100 N · '+force+' N measured.');
    await activate(next);
  }
}

async function verifyLoadCellTare(page,activate,heading) {
  await activate('Check force');
  await heading('Capture the tare');
  await activate('Back to desk');
  await activate('Tare');
  await activate('42 N');
  await activate('Check force');
  await heading('Subtract the tare');
  await activate('Back to desk');
  await activate('Reset activity');
  await activate('Check force');
  await heading('Capture the tare');
  await activate('Back to desk');
  for(const [empty,gross,net,next] of [[12,42,30,'Next test'],[25,65,40,'Next test'],[18,18,0,'Replay tests']]){
    await activate('Tare');
    assert.equal(await page.locator('#tare').isDisabled(),true);
    await activate(net+' N');
    await activate('Check force');
    await heading('Net force matched');
    assert.equal(await page.locator('#result-detail').textContent(),gross+' N − '+empty+' N = '+net+' N net.');
    await activate(next);
  }
}

async function verifyLoadCellCreep(page,activate,heading) {
  await activate('Check creep');
  await heading('Choose a creep value');
  await activate('Back to desk');
  await activate('3.33%');
  await activate('Check creep');
  await heading('Use the full-scale rating');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,percent,next] of [[2,2,'Next test'],[-4,-2,'Next test'],[0.25,0.5,'Replay tests']]){
    await activate(percent+'%');
    await activate('Check creep');
    await heading('Creep matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' N change · '+percent+'% of full scale.');
    await activate(next);
  }
}

async function verifyStrainGaugeFactor(page,activate,heading) {
  await activate('Check strain');
  await heading('Choose a strain');
  await activate('Back to desk');
  await activate('1000 µε');
  await activate('Check strain');
  await heading('Apply the gauge factor');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [change,strain,next] of [[120,500,'Next test'],[-140,-200,'Next test'],[350,400,'Replay tests']]){
    await activate(strain+' µε');
    await activate('Check strain');
    await heading('Strain matched');
    assert.equal(await page.locator('#result-detail').textContent(),change+' mΩ change · '+strain+' µε.');
    await activate(next);
  }
}

async function verifyQuarterBridgeStrain(page,activate,heading) {
  await activate('Check bridge');
  await heading('Choose an output voltage');
  await activate('Back to desk');
  await activate('4 mV');
  await activate('Check bridge');
  await heading('Check the quarter-bridge factor');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [voltage,next] of [[1,'Next test'],[-1,'Next test'],[4,'Replay tests']]){
    await activate(voltage+' mV');
    await activate('Check bridge');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),voltage+' mV differential output.');
    await activate(next);
  }
}

async function verifyHalfBridgeStrain(page,activate,heading) {
  await activate('Check bridge');
  await heading('Choose an output voltage');
  await activate('Back to desk');
  await activate('1 mV');
  await activate('Check bridge');
  await heading('Subtract gauge B');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [difference,voltage,next] of [[800,2,'Next test'],[0,0,'Next test'],[-500,-1,'Replay tests']]){
    await activate(voltage+' mV');
    await activate('Check bridge');
    await heading('Output matched');
    assert.equal(await page.locator('#result-detail').textContent(),difference+' µε difference · '+voltage+' mV output.');
    await activate(next);
  }
}

async function verifyBridgeCommonMode(page,activate,heading) {
  await activate('Check input range');
  await heading('Choose a range verdict');
  await activate('Back to desk');
  await activate('Out of range');
  await activate('Check input range');
  await heading('Check the input average');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [verdict,common,differential,next] of [['In range',2500,12,'Next test'],['Out of range',3400,6,'Next test'],['In range',1000,-20,'Replay tests']]){
    await activate(verdict);
    await activate('Check input range');
    await heading('Range matched');
    assert.equal(await page.locator('#result-detail').textContent(),common+' mV common mode · '+differential+' mV differential.');
    await activate(next);
  }
}

async function verifyLoadCellGain(page,activate,heading) {
  await activate('Test gain');
  await heading('Choose a gain');
  await activate('Back to desk');
  for(const gain of [50,200]){
    await activate(gain+'×');
    await activate('Test gain');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [gain,minimum,maximum,next] of [[100,200,1200,'Next test'],[50,200,1000,'Next test'],[200,200,1600,'Replay tests']]){
    await activate(gain+'×');
    await activate('Test gain');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Small signal · '+minimum+' mV. Large signal · '+maximum+' mV.');
    await activate(next);
  }
}

async function verifyLoadCellCapacity(page,activate,heading) {
  await activate('Test capacity');
  await heading('Choose a capacity');
  await activate('Back to desk');
  for(const [capacity,result] of [[80,'Capacity too low'],[150,'A smaller rating fits']]){
    await activate(capacity+' N');
    await activate('Test capacity');
    await heading(result);
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [capacity,gross,required,next] of [[100,80,100,'Next test'],[150,100,150,'Next test'],[200,170,170,'Replay tests']]){
    await activate(capacity+' N');
    await activate('Test capacity');
    await heading('Capacity matched');
    assert.equal(await page.locator('#result-detail').textContent(),gross+' N gross · '+required+' N required.');
    await activate(next);
  }
}

async function verifyWeighingSystemDesign(page,activate,heading) {
  await activate('Test setup');
  await heading('Choose a setup');
  await activate('Back to desk');
  for(const choice of ['64 N / 128 bins','128 N / 64 bins']){
    await activate(choice);
    await activate('Test setup');
    await heading('Design missed a limit');
    await activate('Back to desk');
  }
  await activate('Reset activity');
  for(const [choice,gross,step,next] of [['128 N / 128 bins',80,1,'Next test'],['256 N / 256 bins',160,1,'Next test'],['64 N / 128 bins',45,0.5,'Replay tests']]){
    await activate(choice);
    await activate('Test setup');
    await heading('Design passed');
    assert.equal(await page.locator('#result-detail').textContent(),'Gross · '+gross+' N. Step · '+step+' N per bin.');
    await activate(next);
  }
}

async function verifyGaugePressure(page,activate,heading) {
  await activate('Check pressure');
  await heading('Choose a gauge pressure');
  await activate('Back to desk');
  await activate('145 kPa');
  await activate('Check pressure');
  await heading('Subtract the local atmosphere');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [absolute,atmosphere,gauge,next] of [[145,100,45,'Next test'],[75,98,-23,'Next test'],[102,102,0,'Replay tests']]){
    await activate(gauge+' kPa');
    await activate('Check pressure');
    await heading('Pressure matched');
    assert.equal(await page.locator('#result-detail').textContent(),absolute+' − '+atmosphere+' = '+gauge+' kPa gauge.');
    await activate(next);
  }
}

async function verifyFilterPressureDrop(page,activate,heading) {
  await activate('Check filter');
  await heading('Choose a filter verdict');
  await activate('Back to desk');
  await activate('Service filter');
  await activate('Check filter');
  await heading('Compare the pressure drop');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [verdict,drop,limit,next] of [['Keep in service',4,8,'Next test'],['Service filter',12,8,'Next test'],['Service filter',10,10,'Replay tests']]){
    await activate(verdict);
    await activate('Check filter');
    await heading('Verdict matched');
    assert.equal(await page.locator('#result-detail').textContent(),drop+' kPa drop · '+limit+' kPa service threshold.');
    await activate(next);
  }
}

async function verifyHydrostaticDepth(page,activate,heading) {
  await activate('Check depth');
  await heading('Choose a depth');
  await activate('Back to desk');
  await activate('1 m');
  await activate('Check depth');
  await heading('Check pressure and density');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [pressure,depth,next] of [[19.6,2,'Next test'],[19.6,2.5,'Next test'],[4.9,0.5,'Replay tests']]){
    await activate(depth+' m');
    await activate('Check depth');
    await heading('Depth matched');
    assert.equal(await page.locator('#result-detail').textContent(),pressure+' kPa · '+depth+' m below surface.');
    await activate(next);
  }
}

async function verifySealedTankLevel(page,activate,heading) {
  await activate('Check level');
  await heading('Choose a depth');
  await activate('Back to desk');
  await activate('4 m');
  await activate('Check level');
  await heading('Subtract headspace pressure');
  await activate('Back to desk');
  await activate('Reset activity');
  for(const [drop,depth,next] of [[19.6,2,'Next test'],[19.6,2,'Next test'],[14.7,1.5,'Replay tests']]){
    await activate(depth+' m');
    await activate('Check level');
    await heading('Depth matched');
    assert.equal(await page.locator('#result-detail').textContent(),drop+' kPa across water · '+depth+' m depth.');
    await activate(next);
  }
}
