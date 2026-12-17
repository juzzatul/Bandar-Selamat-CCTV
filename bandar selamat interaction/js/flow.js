export function makeFlow(device,problem){
 const category=device.category;
 const analog=category==='Analog PTZ Camera';
 const power=analog?'Inspect the camera power supply and local fuse. Do not assume PoE.':category==='Wireless AP'||category==='IP PTZ Camera'||category==='Static IP Bullet Camera'?'Inspect the documented power supply or PoE source, if fitted, and check the cable.':'Inspect the equipment power source and status indicators.';
 const signal=analog?'Check the video output and transmission cable to the receiver; inspect the PTZ controller path separately.':'Check the Ethernet link indication and the documented upstream connection.';
 return [
 {kind:'inspect',title:'Confirm and inspect',body:`Confirm the reported symptom: ${problem}. Check the equipment visually and record any indicator state or physical damage.`,next:1},
 {kind:'decision',title:'Is power present and stable?',body:power,yes:2,no:3},
 {kind:'action',title:'Check the signal or network path',body:signal,next:4},
 {kind:'action',title:'Restore power safely',body:`Check the local supply, connector, and cable. Restore only the documented supply; if power remains absent, stop and escalate to the electrical/network technician.`,next:4},
 {kind:'decision',title:'Did the corrective action restore service?',body:'Retest the original reported function and confirm with the operator.',yes:5,no:6},
 {kind:'outcome',title:'Resolved',body:'Record the confirmed cause and corrective action, then close the session.'},
 {kind:'decision',title:'Is the issue isolated to this device?',body:'Compare a known-good adjacent device or inspect the shared AP, bridge, repeater, and upstream path. Avoid changing IP settings unless verified against approved records.',yes:7,no:8},
 {kind:'action',title:'Device-level follow-up',body:'Inspect the device connector, configuration against the approved record, and device-side fault indicators. Do not guess network values. Retest after each change.',next:9},
 {kind:'action',title:'Shared path follow-up',body:'Trace the relevant upstream link from this location toward the control room. Check link indicators at each hop and identify the first failed segment.',next:9},
 {kind:'decision',title:'Is service restored after follow-up?',body:'Retest the reported function and verify operator access.',yes:5,no:10},
 {kind:'outcome',title:'Unresolved — escalate',body:'Capture the last known good point, failed segment or device, indicators, steps performed, and escalation notes. Status is operator recorded.'}
 ];
}
