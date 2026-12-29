/* "See it in 3D" links under each chapter title. They open the matching part or moving system on /model. */
(function(){
const L={
 start:[['tour','Take the 3D tour of the truck']],diesel:[['flow-engine','Inside the engine'],['ec_piston','Pistons'],['ec_crank','Crankshaft']],
 air:[['flow-exhaust','Air in, exhaust out'],['turbo','Turbo'],['cac','Charge air cooler']],fuel:[['flow-fuel','Fuel path'],['rail','Common rail and injectors'],['fuelfilter','Fuel filters']],
 lube:[['flow-oil','Oil path'],['flow-grease','Where to grease']],cooling:[['flow-cool','Coolant path'],['radiator','Radiator'],['thermostat','Thermostat']],
 aftertreatment:[['flow-regen','A regen, step by step'],['flow-def','DEF path'],['light-dpf','DPF light']],sensors:[['flow-sensors','Sensors and the ECM'],['s_ckp','Crank sensor']],
 detroit:[['flow-engine','Inside the engine'],['flow-jakein','Inside the engine brake']],drivetrain:[['flow-power','Power to the wheels'],['flow-diff','Inside the differential'],['trans','Gearbox']],
 electrical:[['flow-elec','Starting and charging'],['alternator','Alternator'],['batteries','Batteries']],networks:[['flow-can','Computers talking'],['ecm','ECM']],codes:[['light-cel','Check Engine light'],['light-stop','Stop Engine light']],
 brakes:[['flow-air','The whole air system'],['flow-brake','Inside a drum brake'],['flow-disc','Inside a disc brake'],['bk_spring','Spring brake']],suspension:[['flow-steer','Steering'],['flow-airsusp','Air ride'],['flow-wheelend','Wheel end and ABS']],
 chassisadv:[['steertires','Steer tires'],['frame','Frame']],trailer:[['flow-couple','Hooking a trailer'],['fwjaws','Fifth wheel jaws']],dot:[['pretrip','3D pre-trip walk-around'],['lights-on','Truck lights on']],pm:[['pretrip','3D pre-trip walk-around'],['flow-grease','Where to grease']],
 hvac:[['flow-hvac','A/C path']],adas:[['s_radar','Front radar'],['s_cam','Camera']],capstone:[['tour','Tour the whole truck in 3D']]
};
const css=document.createElement('style');css.textContent='.see3d{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 18px;font-family:var(--sans)}.see3d b{font-size:13px;color:var(--ink-mute)}.see3d a{display:inline-flex;align-items:center;min-height:36px;padding:0 13px;border:1px solid var(--line);border-radius:999px;background:var(--paper);color:var(--accent-deep,var(--accent));font-size:13.5px;font-weight:600;text-decoration:none}.see3d a:hover{border-color:var(--accent)}@media print{.see3d{display:none}}';
document.head.appendChild(css);
Object.keys(L).forEach(id=>{const sec=document.getElementById(id);if(!sec)return;const at=sec.querySelector('.lede')||sec.querySelector('h1,h2');if(!at)return;
  const d=document.createElement('div');d.className='see3d';d.innerHTML='<b>See it in 3D:</b>'+L[id].map(([h,t])=>'<a href="/model#'+h+'">'+t+'</a>').join('');at.after(d);});
window.LINKS3D=L;
})();
