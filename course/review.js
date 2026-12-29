/* Chapter labels, review status, links between chapters, deep links, keyboard access. Runs last. */
(function(){
/* checked = month the rules and key claims were compared with a published source. Leave out if never done.
   every = months until it should be checked again. tech = month a certified technician reviewed it. Leave out until that really happens. */
const REV={
 safety:{checked:'2026-12',every:12,note:'spring-brake explanation corrected'},hvac:{checked:'2026-12',every:6},networks:{checked:'2026-12',every:12},
 aftertreatment:{checked:'2026-12',every:3,note:'DEF derate rules are changing quickly'},regs:{checked:'2026-12',every:6},brakes:{checked:'2026-12',every:12,note:'stroke, lining and warning limits only'},suspension:{checked:'2026-12',every:12,note:'wheel torque only'},chassisadv:{checked:'2026-12',every:12,note:'wheel torque only'}};
const NOCHECK=new Set(['quiz','glossary']);
const fmt=s=>{const [y,m]=s.split('-');return new Date(+y,m-1,1).toLocaleDateString('en-US',{month:'short',year:'numeric'});};
const due=r=>{const [y,m]=r.checked.split('-');return new Date(+y,+m-1+r.every,1);};
const late=r=>due(r)<new Date();
const info={};NAV.forEach(g=>g.items.forEach(([id,n])=>info[id]={n,g:g.g}));
CHAPTERS.forEach(id=>{const sec=document.getElementById(id);if(!sec||!info[id])return;
  const k=sec.querySelector('.kicker');if(k&&id!=='start')k.textContent='Chapter '+info[id].n+' · '+info[id].g;
  sec.querySelectorAll('.reviewed').forEach(e=>e.remove());
  const t=sec.querySelector('h2.title');if(!t||NOCHECK.has(id))return;
  const r=REV[id]||{},b=document.createElement('div');b.className='revbadge';
  const add=(l,v,c)=>{const s=document.createElement('span');if(c)s.className=c;const x=document.createElement('b');x.textContent=l+' ';s.append(x,v);b.append(s);};
  add('Sources checked:',r.checked?fmt(r.checked)+(r.note?' ('+r.note+')':''):'not yet');
  add('Technician review:',r.tech?fmt(r.tech):'not yet');
  if(r.checked&&late(r))add('Check overdue:','confirm before you rely on it','due');
  t.after(b);});
const sc=document.getElementById('statCh');if(sc)sc.textContent=CHAPTERS.length;

/* review table on the Start page */
const start=document.getElementById('start');
if(start){const d=document.createElement('details');d.className='icase';
  d.innerHTML='<summary>How current is each chapter?</summary><div class="in"><p>This course was written with AI help. A certified technician has not reviewed it yet. This list shows which chapters have been compared with published sources and when they need checking again.</p><div class="twrap"><table><thead><tr><th>Chapter</th><th>Sources checked</th><th>Check again by</th><th>Technician review</th></tr></thead><tbody></tbody></table></div></div>';
  const tb=d.querySelector('tbody');CHAPTERS.filter(c=>!NOCHECK.has(c)).forEach(id=>{const r=REV[id]||{},tr=document.createElement('tr');
    [info[id].n+' · '+NAMES[id],r.checked?fmt(r.checked):'not yet',r.checked?due(r).toLocaleDateString('en-US',{month:'short',year:'numeric'})+(late(r)?' (overdue)':''):'now',r.tech?fmt(r.tech):'not yet'].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td);});tb.append(tr);});
  start.append(d);}

/* links between related chapters, for the newer chapters */
const LINKS={safety:['brakes','electrical','hv','hydraulics','practical'],workflow:['diagthink','codes','cases','partsqc'],hvac:['cooling','electrical','trailer','regs'],elecdiag:['electrical','networks','sensors','cases'],networks:['elecdiag','codes','sensors','trailer'],adas:['brakes','chassisadv','networks','elecdiag'],hv:['safety','electrical','brakes','cooling'],hydraulics:['safety','drivetrain','electrical'],chassisadv:['suspension','drivetrain','brakes','adas'],regs:['dot','pm','aftertreatment','hvac'],platforms:['cummins','detroit','drivetrain','brakes'],partsqc:['worn','workflow','economics'],practical:['safety','workflow','procedures'],cases:['workflow','diagthink','elecdiag','troubleshoot']};
Object.entries(LINKS).forEach(([id,l])=>{const sec=document.getElementById(id);if(!sec||sec.querySelector('.connrow'))return;const d=document.createElement('div');d.className='connrow';d.innerHTML='<b>Connected chapters</b>'+l.map(c=>'<span class="connchip" onclick="go(\''+c+'\')">'+NAMES[c]+'</span>').join('');
  const b=sec.querySelector('.learnbtn');b?b.before(d):sec.append(d);});

/* keyboard and screen-reader access for clickable things that are not real buttons */
const SKIP='button,a[href],input,select,textarea,summary,#soverlay,#certoverlay,#lbov,.overlay';
const fix=root=>{root.querySelectorAll('[onclick],.nitem').forEach(e=>{if(e.matches(SKIP)||e.hasAttribute('tabindex'))return;e.tabIndex=0;e.setAttribute('role','button');});
  root.querySelectorAll('button[title]:not([aria-label])').forEach(b=>{if(!b.textContent.trim()||b.textContent.trim().length<3)b.setAttribute('aria-label',b.title.replace(/^\d+ · /,'').replace('→','- open'));});
  root.querySelectorAll('.fig img:not([tabindex])').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');});};
fix(document);new MutationObserver(l=>{if(l.some(m=>m.addedNodes.length))fix(document);}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[role="button"]:not(button)')){e.preventDefault();e.target.click();}});
const si=document.getElementById('sinput');if(si)si.setAttribute('aria-label','Search the course');

/* deep links: /brakes or #brakes opens that chapter, and the browser Back button works */
const valid=id=>id==='home'||CHAPTERS.includes(id);let moving=false;
const _go=go;go=function(id){_go(id);if(!moving&&location.hash.slice(1)!==id)history.pushState(null,'','#'+id);};
const fromUrl=()=>{const h=location.hash.slice(1),p=location.pathname.split('/').filter(Boolean).pop()||'';return valid(h)?h:valid(p)?p:'home';};
addEventListener('popstate',()=>{moving=true;go(fromUrl());moving=false;});
moving=true;go(fromUrl());moving=false;

renderProgress();buildIndex();
})();
