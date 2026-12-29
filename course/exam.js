/* Final knowledge exam: fixed blueprint by ASE subject area, weak-area report, required review before a retry.
   This is the course's own exam. It is not an ASE exam. */
(function(){
const AREAS=[
 {id:'SAFE',n:'Shop safety and workflow',ase:'Course requirement',ch:['safety','workflow'],q:6},
 {id:'T2',n:'Diesel engines',ase:'T2',real:55,ch:['diesel','air','fuel','lube','cooling','aftertreatment','cummins','detroit'],q:12},
 {id:'T3',n:'Drive train',ase:'T3',real:40,ch:['drivetrain','platforms'],q:5},
 {id:'T4',n:'Brakes',ase:'T4',real:50,ch:['brakes'],q:8},
 {id:'T5',n:'Suspension and steering',ase:'T5',real:50,ch:['suspension','chassisadv'],q:6},
 {id:'T6',n:'Electrical and electronic systems',ase:'T6',real:50,ch:['electrical','elecdiag','networks','sensors','codes'],q:8},
 {id:'T7',n:'Heating, ventilation and A/C',ase:'T7',real:40,ch:['hvac'],q:5},
 {id:'T8',n:'Preventive maintenance inspection',ase:'T8',real:50,ch:['pm','dot','regs','winter','trailer','procedures'],q:6},
 {id:'MOD',n:'Modern and specialized systems',ase:'Course requirement',ch:['adas','hv','hydraulics'],q:4}];
const PASS=85,AREAPASS=70,CHECK=6,CHECKPASS=5;
const TOTAL=AREAS.reduce((a,b)=>a+b.q,0);
const byId=id=>AREAS.find(a=>a.id===id),areaOf=ch=>AREAS.find(a=>a.ch.includes(ch));
const pool=a=>QZ.filter(q=>a.ch.includes(q[0]));
const pick=(a,n)=>qzShuffle(pool(a).slice()).slice(0,n).map(d=>({k:'m',d}));
const st=()=>store.get('exam',{checks:{},review:{}}),save=s=>store.set('exam',s);
const el=document.getElementById('exampanel');
let mode=null;

function begin(items,m){mode=m;qzPool=items;qzIdx=0;qzScore=0;qzMisses=[];qzByCh={};
  document.getElementById('qzhome').style.display='none';document.getElementById('qzdone').style.display='none';el.style.display='none';
  document.getElementById('qzplay').style.display='block';qzRender();window.scrollTo({top:0});}
const blocked=()=>Object.keys(st().review||{});
window.examStart=()=>{if(!st().checks.SAFE||blocked().length)return;begin(qzShuffle(AREAS.flatMap(a=>pick(a,a.q))),{t:'final'});};
window.examCheck=id=>{const r=(st().review||{})[id];if(r&&r.read.length<r.ch.length)return;begin(pick(byId(id),CHECK),{t:'check',id});};

const pc=(r,t)=>t?Math.round(r/t*100):0;
function tally(){const o={};Object.entries(qzByCh).forEach(([ch,s])=>{const a=areaOf(ch);if(!a)return;const x=o[a.id]=o[a.id]||{r:0,t:0};x.r+=s.r;x.t+=s.t;});return o;}
const _finish=qzFinish;
qzFinish=function(){
  const m=mode;_finish();el.style.display='';
  if(!m){draw();return;}
  const s=st(),done=document.getElementById('qzdone'),rank=done.querySelector('.rank'),msg=rank&&rank.nextElementSibling;let head,txt;
  if(m.t==='check'){
    const ok=qzScore>=CHECKPASS;
    if(ok){s.checks[m.id]=Date.now();if(s.review)delete s.review[m.id];}
    head=ok?'Check passed':'Not yet';
    txt=ok?byId(m.id).n+' is cleared.'+(m.id==='SAFE'?' The final exam is open.':''):'You need '+CHECKPASS+' of '+CHECK+'. Read the misses below, then try again.';
  }else{
    const t=tally(),pct=pc(qzScore,qzPool.length),fail=AREAS.filter(a=>pc(t[a.id].r,t[a.id].t)<AREAPASS);
    const ok=pct>=PASS&&!fail.length;
    s.last={pct,date:new Date().toLocaleDateString(),t,ok};
    if(ok){store.set('cert',{pct,date:s.last.date,n:qzPool.length,v:2});s.review={};}
    else{let list=fail;if(!list.length){const missed=new Set(qzMisses.map(q=>areaOf(q[0]).id));list=AREAS.filter(a=>missed.has(a.id)).sort((x,y)=>pc(t[x.id].r,t[x.id].t)-pc(t[y.id].r,t[y.id].t)).slice(0,2);}
      s.review={};list.forEach(a=>{const ch=[...new Set(qzMisses.map(q=>q[0]).filter(c=>a.ch.includes(c)))];s.review[a.id]={ch,read:[]};});}
    head=ok?'Exam passed':'Not passed yet';
    txt=ok?'You reached '+pct+'% and cleared every area. Your course-completion certificate is ready below.':'You need '+PASS+'% overall and at least '+AREAPASS+'% in every area. Review the areas listed below, then try again.';
  }
  save(s);mode=null;if(rank)rank.textContent=head;if(msg)msg.textContent=txt;
  done.querySelectorAll('.qzscore .qzstart').forEach((b,i)=>{if(i===0)b.remove();else b.textContent='Back to the exam page';});
  checkAch();draw();
};
const _home=qzHome;
qzHome=function(){mode=null;_home();el.style.display='';draw();};
const _go=go;
go=function(id){_go(id);const s=st();let ch=false;Object.values(s.review||{}).forEach(r=>{if(r.ch.includes(id)&&!r.read.includes(id)){r.read.push(id);ch=true;}});if(ch){save(s);}if(id==='quiz')draw();};
window.certNote=()=>'Supervised practical sign-offs recorded separately on this device: '+(window.paPassed?paPassed():0)+' of '+(window.PA_TOTAL||15)+' (not checked by this site)';

function draw(){
  const s=st(),m=store.get('mastery',{}),cert=store.get('cert',null),rev=Object.entries(s.review||{}),safe=!!s.checks.SAFE;
  const rows=AREAS.map(a=>{let r=0,t=0;a.ch.forEach(c=>{if(m[c]){r+=m[c].r;t+=m[c].t;}});const p=pc(r,t),l=s.last&&s.last.t[a.id];
    return '<tr><td><b>'+a.n+'</b><br><small>'+a.ase+'</small></td><td>'+a.q+'</td><td>'+(t<5?'<small>not enough yet</small>':'<span class="'+(p>=80?'ok':p<AREAPASS?'no':'')+'">'+p+'%</span>')+'</td><td>'+(l?'<span class="'+(pc(l.r,l.t)>=AREAPASS?'ok':'no')+'">'+l.r+' of '+l.t+'</span>':'<small>none</small>')+'</td></tr>';}).join('');
  let action;
  if(!safe)action='<p><b>First, the safety check.</b> Read Shop Safety, then get '+CHECKPASS+' of '+CHECK+' right. It opens the final exam.</p><button type="button" class="examgo" onclick="examCheck(\'SAFE\')">Take the safety check</button><button type="button" class="examgo examsub" onclick="go(\'safety\')">Read Shop Safety</button>';
  else if(rev.length)action='<p><b>Review before you retry.</b> For each area: open the chapters you missed, then pass its short check ('+CHECKPASS+' of '+CHECK+').</p><ul>'+rev.map(([id,r])=>'<li><b>'+byId(id).n+':</b> '+r.ch.map(c=>'<button type="button" class="linkish" onclick="go(\''+c+'\')">'+(NAMES[c]||c)+'</button>'+(r.read.includes(c)?' ✓':'')).join(', ')+' <button type="button" class="examgo examsub" '+(r.read.length<r.ch.length?'disabled':'')+' onclick="examCheck(\''+id+'\')">Take the check</button></li>').join('')+'</ul>';
  else action='<button type="button" class="examgo" onclick="examStart()">Start the final exam: '+TOTAL+' questions</button>';
  el.innerHTML='<div class="exam"><h3>Final knowledge exam</h3><p>'+TOTAL+' questions, drawn fresh each time in fixed amounts from each subject. To pass you need <b>'+PASS+'% overall and at least '+AREAPASS+'% in every area</b>. One strong subject cannot hide a weak one.</p>'+action
   +(cert?'<button type="button" class="examgo examsub" onclick="showCert()">'+(cert.v===2?'Your certificate':'Your earlier quiz certificate')+'</button>':'')
   +'<div class="twrap" style="margin-top:20px"><table><thead><tr><th>Subject area</th><th>Questions</th><th>Your practice</th><th>Last exam</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
   +'<p style="font-size:13.5px;margin-top:12px">The areas follow the subjects of ASE tests T2 to T8 so you can see what to study. <b>This is not an ASE exam</b>, and passing it earns no ASE credential. The real ones are longer and are taken at a test center: T2 has 55 scored questions; T4, T5, T6 and T8 have 50; T3 and T7 have 40. Source: <a href="https://ase.com/tests/t1-t8/" target="_blank" rel="noopener">ase.com</a>, checked December 2026.</p></div>';
}
draw();
window.EXAM={AREAS,pool};
})();
