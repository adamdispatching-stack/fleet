/* Extra task sheets (PA-11 to PA-15) and the supervisor sign-off record. Kept separate from the knowledge exam on purpose. */
(function(){
const more=document.getElementById('pamore');if(!more)return;
const SHEETS=[
['PA-11','Battery & Charging System Test','Links to: Electrical & Charging',
 'Battery tester made for this battery type; meter; eye protection and gloves; maker’s test values',
 'Batteries give off explosive gas: no sparks or flames; never test or charge a frozen, cracked or swollen battery; remove jewelry',
 'Engine off long enough for the surface charge to fade; each battery separated from the bank so it is tested alone',
 'Inspect cases, terminals and hold-downs; test every battery by itself; reconnect; start the engine; measure charging voltage at the batteries, first unloaded and then with lights and blower on; check AC ripple',
 'Result and temperature for each battery; charging voltage, unloaded and loaded; ripple; the maker’s limits used',
 'every battery tested alone; charging voltage and ripple inside the maker’s limits','bank tested as one unit, or a weak battery left in the set',
 'Testing right after a drive; trusting resting voltage alone; condemning the alternator before testing the batteries'],
['PA-12','Wiring-Diagram Fault Tracing','Links to: Advanced Electrical Diagnosis',
 'Correct wiring diagram for this VIN; meter; correct-size test leads; terminal pull-test pin',
 'Never pierce insulation; do not push meter probes into the front of a terminal; keep clear of moving parts; stay out of orange-cable circuits',
 'Supervisor has set or identified a real low-voltage fault, such as one dead lamp',
 'Mark the power path and the ground path on the diagram; predict the reading at each point before measuring; test from the middle and move toward the fault; find the exact point; repair by the maker’s method',
 'Predicted and actual reading at each point; exact location of the fault; voltage drop after the repair',
 'fault found by measurement and shown on the diagram; repair sealed and proven under load','parts swapped until it worked, or terminals damaged by probing',
 'Skipping the diagram; checking only the power side; stretching terminals with oversize probes'],
['PA-13','Wheel-Bearing Adjustment (manually adjusted hubs only)','Links to: Suspension & Wheel End. High-risk task',
 'Hub or axle maker’s written procedure; torque wrench in calibration; dial indicator; correct sockets; new locking parts as required',
 'Supervisor present throughout; opposite wheels chocked; rated stands carrying the load; pre-adjusted and unitized hubs are NOT adjusted this way',
 'Hub type identified by the supervisor; bearings and seal inspected and approved for use',
 'Follow the maker’s steps exactly: seat the bearings while turning the wheel, back off, set the nut, lock it; then measure end play with the dial indicator; if it is outside the limit, start again',
 'Hub type; each torque used; end-play reading; lock type fitted; lubricant type and level',
 'end play inside the maker’s range on the dial indicator; lock fully seated; no roughness when turned','no dial-indicator reading, wrong procedure for the hub, or lock not seated',
 'Adjusting by feel; using a procedure from a different hub; leaving out the lock check'],
['PA-14','Fuel-Supply Test (low-pressure side only)','Links to: Fuel System',
 'Low-pressure gauge and vacuum gauge; clear test hose; catch pan; absorbent; maker’s limits',
 'NEVER open or feel along the high-pressure side: it can inject fuel through skin; no ignition sources; wipe up spills at once; let the engine cool',
 'Engine off; fuel level confirmed; fuel sample checked for water and dirt',
 'Drain the water separator and look at the sample; fit the gauges where the maker shows; read suction restriction and supply pressure at the stated engine speeds; watch the clear hose for bubbles',
 'Suction restriction; supply pressure; engine speed for each; bubbles yes or no; what the fuel sample looked like',
 'both readings inside the maker’s limits, no bubbles, fittings dry afterwards','any work on the high-pressure side, or air left in the system',
 'Blaming injectors before checking supply; leaving a pinched seal in the filter housing; not priming correctly'],
['PA-15','Post-Repair Verification','Links to: Service-Information Workflow',
 'Repair order; scan tool; torque records; road-test route approved by the shop',
 'Only a licensed, authorized driver takes the truck on the road; brakes, steering, wheels and coupling are checked first',
 'Repair complete; tools and rags counted; guards and covers back in place',
 'Read the original complaint again; check fluids and look for leaks; scan for faults; recreate the conditions that caused the complaint; scan again; look again for leaks after the test',
 'Conditions of the test (load, speed, temperature); fault scan before and after; key readings before and after the repair',
 'the complaint is gone under the original conditions, no new faults, and it is written on the repair order','tested only at idle in the bay, or nothing written down',
 'Clearing codes and calling it fixed; testing cold when the fault only happened hot']
];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const li=s=>'<ul>'+s.split('; ').map(x=>'<li>'+esc(x.charAt(0).toUpperCase()+x.slice(1))+'</li>').join('')+'</ul>';
more.innerHTML=SHEETS.map(s=>'<div class="pa"><div class="pahd"><b>'+s[0]+' · '+esc(s[1])+'</b><small>'+esc(s[2])+'</small></div><div class="pabody"><h6>Required tools</h6>'+li(s[3])+'<h6>Safety precautions</h6>'+li(s[4])+'<h6>Starting condition</h6>'+li(s[5])+'<h6>Procedure</h6><ol>'+s[6].split('; ').map(x=>'<li>'+esc(x.charAt(0).toUpperCase()+x.slice(1))+'</li>').join('')+'</ol><h6>Measurements to record</h6>'+li(s[7])+'<div class="passfail"><div class="pf p"><b>PASS:</b> '+esc(s[8])+'</div><div class="pf f"><b>FAIL:</b> '+esc(s[9])+'</div></div><h6>Common mistakes</h6>'+li(s[10])+'<div class="signoff">Learner: <span></span> Supervisor: <span></span> Date: <span></span> Unit/VIN: <span></span></div></div></div>').join('');

const sheets=[...document.querySelectorAll('#practical .pa')];
const idOf=p=>p.querySelector('.pahd b').textContent.split(' ')[0];
window.PA_TOTAL=sheets.length;
window.paPassed=()=>Object.values(store.get('pa',{})).filter(r=>r.result==='pass').length;
const sum=document.createElement('div');sum.className='pasum';sheets[0].before(sum);
const drawSum=()=>{sum.innerHTML='<b>Supervised sign-offs recorded: '+paPassed()+' of '+PA_TOTAL+'</b><br>These are separate from the knowledge exam, and passing one does not count toward the other. They are saved only in this browser. Print and sign the paper copy: that is the record to keep. <button type="button" class="linkish">Print all task sheets</button>';
  sum.querySelector('button').onclick=()=>{document.body.classList.add('printpa');window.print();document.body.classList.remove('printpa');};};
sheets.forEach(p=>{
  const id=idOf(p),d=document.createElement('details');d.className='paform';
  d.innerHTML='<summary>Record this sign-off <span class="pastate"></span></summary><div class="g"><label>Learner<input name="learner" autocomplete="off"></label><label>Supervisor<input name="supervisor" autocomplete="off"></label><label>Date<input name="date" type="date"></label><label>Unit or VIN<input name="unit" autocomplete="off"></label><label>Result<select name="result"><option value="">Choose…</option><option value="pass">Pass</option><option value="again">Needs more practice</option></select></label></div><label>Measurements and notes<textarea name="notes" rows="3"></textarea></label><div class="labbtns"><button type="button" class="labbtn sv">Save</button><button type="button" class="labbtn cl">Clear</button></div><div class="pamsg" role="status"></div>';
  p.querySelector('.pabody').append(d);
  const F=[...d.querySelectorAll('[name]')],msg=d.querySelector('.pamsg'),st=d.querySelector('.pastate');
  const show=()=>{const r=store.get('pa',{})[id];F.forEach(f=>f.value=r?r[f.name]||'':'');st.className='pastate'+(r?(r.result==='pass'?' p':' f'):'');st.textContent=r?(r.result==='pass'?'✓ passed '+r.date:'needs more practice'):'';drawSum();};
  d.querySelector('.sv').onclick=()=>{const r={};F.forEach(f=>r[f.name]=f.value.trim());const need=F.filter(f=>f.name!=='notes'&&!r[f.name]);
    if(need.length){msg.textContent='Fill in every box first. A sign-off needs a learner, a supervisor, a date, a vehicle and a result.';need[0].focus();return;}
    if(r.learner.toLowerCase()===r.supervisor.toLowerCase()){msg.textContent='The learner and the supervisor must be two different people.';return;}
    const a=store.get('pa',{});a[id]=r;store.set('pa',a);msg.textContent='Saved in this browser.';show();};
  d.querySelector('.cl').onclick=()=>{const a=store.get('pa',{});delete a[id];store.set('pa',a);msg.textContent='Cleared.';show();};
  show();
});
})();
