/* Shared menu and light/dark switch for every page. Loaded in <head> so the colours are right from the first moment. */
(function(){
var D=document,R=D.documentElement;
function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function put(k,v){try{localStorage.setItem(k,v);}catch(e){}}
/* one choice for the whole site; older pages kept their own, so read those the first time */
var t=get('site_theme');
if(!t){t=/dark/.test([get('cmj_theme'),get('rp_theme'),get('sop_theme'),get('cmj_lease_theme'),get('cmj_shops_theme')].join(' '))?'dark':'light';}
function apply(v){t=v;R.setAttribute('data-theme',v);put('site_theme',v);['cmj_theme','rp_theme','sop_theme','cmj_shops_theme'].forEach(function(k){put(k,JSON.stringify(v));});put('cmj_lease_theme',v);
  var b=D.querySelector('.sb-theme');if(b){b.setAttribute('aria-label',v==='dark'?'Switch to light':'Switch to dark');b.title=b.getAttribute('aria-label');b.innerHTML=v==='dark'?SUN:MOON;}}
var MOON='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
var SUN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
apply(t);
window.addEventListener('storage',function(e){if(e.key==='site_theme'&&e.newValue&&e.newValue!==t)apply(e.newValue);});
var LINKS=[['/','Learn'],['/model','3D truck'],['/troubleshoot','Fix a problem'],0,['/recruiting','Recruiting'],['/onboarding','Onboarding'],['/lease','Lease'],['/shops','Shops']];
function here(){var pg=D.querySelector('.page.active');if(pg&&D.querySelector('.sidebar'))return pg.id==='troubleshoot'?'/troubleshoot':'/';var p=location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/';if(p==='/index')p='/';if(p==='/onboarding-oo')p='/onboarding';
  return LINKS.some(function(l){return l&&l[0]===p;})?p:'/';}
function mark(){var p=here();D.querySelectorAll('.sb-nav a').forEach(function(a){if(a.getAttribute('href')===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
D.addEventListener('DOMContentLoaded',function(){
  if(/[?&]embed/.test(location.search))return;
  var h=D.createElement('header');h.className='sitebar';
  h.innerHTML='<button class="sb-btn sb-contents" type="button">Contents</button><a class="sb-logo" href="/">CMJ</a><nav class="sb-nav" id="sbnav" aria-label="Main menu">'
    +LINKS.map(function(l){return l?'<a href="'+l[0]+'">'+l[1]+'</a>':'<i></i>';}).join('')+'</nav><div class="sb-right"><button class="sb-btn sb-theme" type="button"></button><button class="sb-btn sb-menu" type="button" aria-expanded="false" aria-controls="sbnav">Menu</button></div>';
  D.body.insertBefore(h,D.body.firstChild);
  var right=h.querySelector('.sb-right'),nav=h.querySelector('.sb-nav'),menu=h.querySelector('.sb-menu'),$=function(s){return D.querySelector(s);};
  h.querySelector('.sb-theme').onclick=function(){apply(t==='dark'?'light':'dark');};apply(t);mark();
  function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
  menu.onclick=function(e){e.stopPropagation();menu.setAttribute('aria-expanded',nav.classList.toggle('open'));};
  D.addEventListener('click',function(e){if(!nav.contains(e.target))close();});
  D.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  /* Masterclass: search goes in the menu, progress and text size in the side list */
  var s=$('.tb-search'),side=$('.sidebar'),other=$('#side');
  if(s)right.insertBefore(s,right.firstChild);
  if(side){var pr=$('#progwrap'),z=$('#zoombtn'),f=$('.sidefoot');if(pr)side.insertBefore(pr,side.firstChild);if(z&&f)f.insertBefore(z,f.firstChild);}
  if(side||other){D.body.classList.add('has-side');h.querySelector('.sb-contents').onclick=function(){close();if(side)side.classList.toggle('open');else $('#menuBtn').click();};}
  if(side)D.addEventListener('click',function(e){if(side.classList.contains('open')&&!side.contains(e.target)&&!h.contains(e.target))side.classList.remove('open');});
  /* onboarding: print button and count sit next to the two tabs */
  var tabs=$('.soptabs');if(tabs){var w=D.createElement('div');w.className='pagetools';tabs.parentNode.insertBefore(w,tabs);w.appendChild(tabs);[$('#prog'),$('#printBtn')].forEach(function(x){if(x)w.appendChild(x);});}
  /* moving between chapters happens without loading a new page */
  if(typeof window.go==='function'){var g=window.go;window.go=function(id){g(id);setTimeout(mark,0);};
    nav.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey)return;var p=a.getAttribute('href');if(p==='/'||p==='/troubleshoot'){e.preventDefault();close();window.go(p==='/'?'home':'troubleshoot');}});
    h.querySelector('.sb-logo').addEventListener('click',function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();window.go('home');});
    window.addEventListener('popstate',function(){setTimeout(mark,0);});setTimeout(mark,0);}
});
})();
