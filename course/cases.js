/* Renders the interactive cases from cases-data.js into the Cases chapter. */
(function(){
const box=document.getElementById('caselab');if(!box||!window.CASES)return;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const para=(label,text)=>{const p=el('p');p.append(el('strong','',label+' '),text);return p;};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
box.append(el('h3','','Work these yourself'));
box.append(el('p','','In the next cases you choose the next step. Pick an answer to see why it is a good or a poor move. The root cause stays hidden until you have worked through every step. All readings are training numbers.'));
CASES.forEach((k,ci)=>{
  const d=el('details','icase'),s=el('summary');s.append(el('span','','Case '+(16+ci)+': '+k.t),el('span','chip b',k.tag));d.append(s);
  const b=el('div','in');d.append(b);
  b.append(para('Complaint:',k.c),para('History:',k.h));
  const t=el('table','qdata'),tb=el('tbody');k.d.forEach(r=>{const tr=el('tr'),th=el('th','',r[0]);th.scope='row';tr.append(th,el('td','',r[1]));tb.append(tr);});t.append(tb);b.append(t);
  const end=el('div','done');end.hidden=true;
  end.append(para('Root cause:',k.r),para('Proof it was fixed:',k.v),para('The lesson:',k.w));
  k.s.forEach((st,si)=>{
    const w=el('div','step');w.hidden=si>0;w.append(el('b','',(si+1)+'. '+st[0]));
    const o=el('div','opts');
    mix(st[1]).forEach(([text,good,why])=>{
      const btn=el('button','labbtn',text);btn.type='button';
      btn.onclick=()=>{btn.disabled=true;btn.classList.add(good?'good':'bad');btn.append(el('span','',(good?'✓ ':'✗ ')+why));
        if(good){o.querySelectorAll('button').forEach(x=>x.disabled=true);const n=w.nextElementSibling;if(n)n.hidden=false;}};
      o.append(btn);});
    w.append(o);b.append(w);});
  b.append(end);box.append(d);
});
})();
