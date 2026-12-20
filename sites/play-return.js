(() => {
 const key='adigun-play-return:'+location.pathname;
 let target=history.state?.adigunPlayReturn;
 try{
  const pending=sessionStorage.getItem(key);
  sessionStorage.removeItem(key);
  if(pending){
   target=pending;
   history.replaceState({...history.state,adigunPlayReturn:target},'');
  }
 }catch{}
 const link=document.querySelector('header a');
 if(!link||typeof target!=='string'||!/^#demo\/home\/play-now(?:\?|$)/.test(target))return;
 link.hash=target;
 link.textContent='↶ Results';
 link.setAttribute('aria-label','Back to results');
})();

// These native desks use fixed traces with single-choice answers. Only those
// desks expose a checkpoint. No HTML, URLs, scripts or user identity in files.
(() => {
 const desk=location.pathname.match(/^\/sites\/([a-z0-9-]+)\/(?:index\.html)?$/)?.[1];
 const supported=new Set(`
active-high-pass-desk
active-low-pass-desk
adc-calibration-desk
adc-code-step-desk
adc-missing-code-desk
adc-reference-drift-desk
adc-selection-lab
all-pass-phase-desk
amplifier-bandwidth-desk
amplifier-chain-fault-desk
amplifier-design-lab
amplifier-offset-desk
amplifier-rail-desk
amplifier-slew-desk
analog-temperature-offset-desk
band-pass-filter-desk
bench-supply-limit-desk
benchmark-speedup-desk
boost-converter-desk
bottleneck-trace-desk
bridge-common-mode-desk
bridge-rectifier-desk
buck-converter-desk
buck-power-design-lab
cache-hit-rate-desk
canary-rollout-desk
capacitor-discharge-desk
capacitor-energy-desk
capacitor-fault-desk
charge-threshold-desk
checkpoint-recovery-desk
circuit-troubleshooting-lab
common-mode-rejection-desk
comparator-threshold-desk
converter-efficiency-desk
current-junction-desk
dac-monotonicity-desk
dac-settling-trace-desk
dead-time-switch-desk
differential-amplifier-desk
diode-bias-desk
diode-clamper-desk
diode-clipper-desk
diode-steering-desk
divider-fault-desk
divider-load-desk
error-budget-desk
filter-design-lab
filter-group-delay-desk
filter-pressure-drop-desk
filter-rise-time-desk
filter-roll-off-desk
filter-settling-time-desk
flash-adc-desk
flyback-diode-desk
gauge-pressure-desk
ground-return-fault-desk
half-bridge-strain-desk
half-wave-rectifier-desk
high-pass-signal-desk
hold-capacitor-design-lab
hydrostatic-depth-desk
inductor-ripple-desk
inverting-buck-boost-desk
led-current-desk
led-fault-desk
load-cell-capacity-desk
load-cell-creep-desk
load-cell-force-desk
load-cell-gain-desk
load-cell-tare-desk
low-pass-cutoff-desk
memory-retention-desk
mixed-resistor-lab
mosfet-gate-desk
mosfet-loss-desk
mosfet-switch-fault-desk
non-retriggerable-pulse-desk
notch-selectivity-lab
ntc-calibration-desk
ntc-interpolation-desk
ohms-law-desk
open-drain-bus-desk
output-ripple-desk
parallel-resistor-desk
peak-current-limit-desk
profiler-sample-desk
pull-up-resistor-desk
pwm-duty-desk
pwm-heating-desk
quarter-bridge-strain-desk
queue-capacity-desk
r-2r-ladder-dac-desk
rc-time-constant-desk
regulator-dropout-desk
regulator-thermal-desk
relay-coil-fault-desk
replica-failover-desk
resistor-power-desk
restore-point-desk
retriggerable-pulse-desk
ripple-smoothing-desk
rtd-lead-compensation-desk
rtd-resistance-desk
safe-retry-desk
sample-hold-droop-desk
sample-hold-timing-desk
sar-conversion-desk
schmitt-trigger-desk
sealed-tank-level-desk
sensor-display-resolution-desk
sensor-drift-desk
sensor-excitation-design-lab
sensor-hysteresis-desk
sensor-linearity-desk
sensor-repeatability-desk
sensor-response-time-desk
sensor-selection-lab
sensor-sensitivity-desk
series-capacitor-desk
signed-temperature-register-desk
strain-gauge-factor-desk
summing-amplifier-desk
supply-sag-desk
switch-debounce-desk
tail-latency-desk
temperature-current-loop-desk
thermistor-self-heating-desk
thermocouple-reference-desk
transistor-region-desk
transistor-switch-desk
two-tone-filter-lab
voltage-divider-desk
voltage-loop-desk
weighing-system-design-lab
window-comparator-desk
zener-regulation-desk
 `.trim().split(/\s+/));
 if(!supported.has(desk) || typeof restart!=='function' || !Array.isArray(traces))return;
 const buttons=()=>Array.from(choices.children);
 function read(){
   return {desk,exercise:index,trace:JSON.stringify(traces[index]),
     choice:buttons().findIndex(button=>button.getAttribute('aria-pressed')==='true')};
 }
 function apply(exercise,choice){
   index=exercise;
   restart();
   if(choice>=0) {
     const button=buttons()[choice];
     if(!button || button.tagName!=='BUTTON')throw Error('invalid-choice');
     button.click();
   }
   if(read().choice!==choice)throw Error('invalid-choice');
 }
 function restore(data){
   if(data?.desk!==desk || !Number.isSafeInteger(data.exercise) || data.exercise<0 ||
      data.exercise>=traces.length || data.trace!==JSON.stringify(traces[data.exercise]) ||
      !Number.isSafeInteger(data.choice)||data.choice< -1||data.choice>127)throw Error('invalid-checkpoint');
   const previous=read();
   try{apply(data.exercise,data.choice)}
   catch(error){apply(previous.exercise,previous.choice);throw error}
   for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
   return read();
 }
 Object.defineProperty(window,'iotDeskCheckpoint',{value:Object.freeze({read,restore})});
})();
