/* Realistic part shapes for the 3D truck page. Called once by model.html after the basic truck is built.
   Every shape keeps the position of the simple part it replaces, so animations, labels and flow lines still fit.
   Shapes are original and simplified. They show what a part looks like, not exact dimensions. */
window.MODEL_SHAPES=function(K){
const {THREE,PARTS,M,mat,add,truck,fanG,pickables,cyls,BK,DF,DK,dch,stackPath}=K;
const V=THREE.Vector3,V2=THREE.Vector2,PI=Math.PI,U=THREE.BufferGeometryUtils;
if(!THREE.BufferGeometry.prototype.applyQuaternion)THREE.BufferGeometry.prototype.applyQuaternion=function(q){return this.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));};
/* ---- materials: g = grain (surface roughness of the casting) ---- */
const mm=(c,r,m,g,o)=>{const x=mat(c,Object.assign({roughness:r,metalness:m,side:THREE.DoubleSide,shadowSide:THREE.BackSide},o||{}));if(g)x.userData.grain=g;return x;};
const A={al:mm('#868D94',.46,.85,.45),al2:mm('#6F767D',.55,.75,.6),fe:mm('#4C5054',.72,.55,.75),block:mm('#59626B',.62,.45,.6),blk:mm('#1C1E21',.48,.35,.22),frame:mm('#212428',.55,.4,.3),
 mach:mm('#B4B9BE',.22,1),zn:mm('#C4B27A',.38,.9,.15),bolt:mm('#9AA0A6',.35,.95),ss:mm('#97938B',.3,.98,.1),heat:mm('#8B6A50',.42,.9,.2),rust:mm('#5A3D31',.85,.3,.9),
 pl:mm('#1E2023',.62,.02,.18),rub:mm('#131415',.9,0,.25,{side:THREE.DoubleSide}),brass:mm('#C29A45',.35,.95),white:mm('#E6E8EA',.5,.02,.12),milk:mm('#E9EDEF',.45,0,.1,{transparent:true,opacity:.62}),
 cool:mm('#D8567C',.25,0,0,{transparent:true,opacity:.75}),label:mm('#E8E4D8',.7,0),yel:mm('#E8B51E',.45,.05),red:mm('#B8241E',.4,.05),blue:mm('#2157B8',.4,.05),green:mm('#237A46',.45,.05),
 cu:mm('#B4693C',.35,.95),gear:mm('#8E959C',.3,.95,.12),glass:mm('#CFE3EE',.05,.1,0,{transparent:true,opacity:.45}),bowl:mm('#E6C46A',.12,0,0,{transparent:true,opacity:.6})};
/* ---- geometry helpers. Each returns one geometry already moved into place ---- */
const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),ee=new THREE.Euler();
const at=(g,x,y,z,rx,ry,rz,s)=>{const G=g.index?g.toNonIndexed():g.clone();G.applyMatrix4(m4.compose(new V(x||0,y||0,z||0),qq.setFromEuler(ee.set(rx||0,ry||0,rz||0)),typeof s==='number'?new V(s,s,s):s?new V(...s):new V(1,1,1)));return G;};
const rb=(w,h,d,r,n)=>THREE.RoundedBoxGeometry&&Math.max(w,h,d)>.052?new THREE.RoundedBoxGeometry(w,h,d,n||2,Math.min(r==null?.008:r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d);
const B=(w,h,d,x,y,z,r,rot)=>at(rb(w,h,d,r),x,y,z,...(rot||[]));
const ROT={x:[0,0,-PI/2],'-x':[0,0,PI/2],y:[0,0,0],'-y':[PI,0,0],z:[PI/2,0,0],'-z':[-PI/2,0,0]};
const C=(r,l,ax,x,y,z,r2,seg)=>at(new THREE.CylinderGeometry(r2==null?r:r2,r,l,seg||24),x,y,z,...ROT[ax]); // r at the start, r2 at the end
/* turned part: p = [[radius, distance along axis], ...]; sharp corners stay sharp, curves stay smooth */
function L(p,ax,x,y,z,seg){let q0=0;for(let i=1;i<p.length;i++)q0+=(p[i][0]+p[i-1][0])*(p[i][1]-p[i-1][1]);if(q0<-1e-9)p=p.slice().reverse();const runs=[[p[0]]];for(let i=1;i<p.length;i++){runs[runs.length-1].push(p[i]);if(i<p.length-1){const a=Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]),b=Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0]);let d=Math.abs(a-b);if(d>PI)d=2*PI-d;if(d>.55)runs.push([p[i]]);}}
  return J(runs.map(r=>{const G=at(new THREE.LatheGeometry(r.map(q=>new V2(Math.max(q[0],1e-4),q[1])),seg||32),x,y,z,...ROT[ax]);return G;}));}
const arcP=(cr,ct,r,a0,a1,n)=>Array.from({length:(n||6)+1},(_,i)=>{const a=a0+(a1-a0)*i/(n||6);return [cr+r*Math.cos(a),ct+r*Math.sin(a)];});
const J=l=>U.mergeBufferGeometries(l.map(g=>{const G=g.index?g.toNonIndexed():g;for(const k in G.attributes)if(!['position','normal','uv'].includes(k))G.deleteAttribute(k);return G;}),false);
const cat=(pts,t)=>new THREE.CatmullRomCurve3(pts.map(p=>new V(...p)),false,'catmullrom',t==null?.5:t);
const T=(pts,r,seg,n)=>at(new THREE.TubeGeometry(cat(pts),n||pts.length*8,r,r<.02?Math.min(seg||8,8):seg||10,false));
const R=(a,b,r,r2,seg)=>{const P=new V(...a),Q=new V(...b),d=Q.clone().sub(P),l=d.length();const g=new THREE.CylinderGeometry(r2==null?r:r2,r,l,seg||14).toNonIndexed();g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()));const c=P.add(Q).multiplyScalar(.5);g.translate(c.x,c.y,c.z);return g;};
const S=(r,x,y,z,s)=>at(new THREE.SphereGeometry(r,20,14),x,y,z,0,0,0,s);
const O=(r,t,ax,x,y,z,seg)=>{const e={x:[0,PI/2,0],y:[PI/2,0,0],z:[0,0,0]}[ax];return at(new THREE.TorusGeometry(r,t,8,seg||32),x,y,z,...e);};
const hexG=new THREE.CylinderGeometry(1,1,1,6);
const hex=(s,ax,x,y,z,h)=>J([at(hexG,x,y,z,...ROT[ax],[s,h||s*1.1,s]),at(new THREE.CylinderGeometry(1,1,1,16),x,y,z,...ROT[ax],[s*1.35,(h||s*1.1)*.35,s*1.35])]);
const ringB=(n,rad,ax,x,y,z,s,ph)=>J(Array.from({length:n},(_,i)=>{const a=(i/n)*2*PI+(ph||0),c=rad*Math.cos(a),d=rad*Math.sin(a);return ax.endsWith('x')?hex(s,ax,x,y+c,z+d):ax.endsWith('y')?hex(s,ax,x+c,y,z+d):hex(s,ax,x+c,y+d,z);}));
const X=(pts,depth,bev,holes)=>{const s=new THREE.Shape(pts.map(p=>new V2(p[0],p[1])));(holes||[]).forEach(h=>{const q=new THREE.Path();if(h.length===3)q.absarc(h[0],h[1],h[2],0,2*PI,true);else h.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));s.holes.push(q);});
  const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:2,curveSegments:16});g.translate(0,0,-depth/2);return g;};
const circ=(r,n,a0,a1,cx,cy)=>Array.from({length:n+1},(_,i)=>{const a=(a0||0)+((a1==null?2*PI:a1)-(a0||0))*i/n;return [(cx||0)+r*Math.cos(a),(cy||0)+r*Math.sin(a)];});
/* hose with worm clamps at both ends */
function hose(id,pts,r,m,par,cl){put(id,m||A.rub,[T(pts,r,14,pts.length*12)],par);if(cl===false)return;const c=cat(pts),q=[];[.03,.97].forEach(u=>{const p=c.getPointAt(u),t=c.getTangentAt(u);const g=new THREE.CylinderGeometry(r*1.09,r*1.09,Math.max(.012,r*.35),20,1,true).toNonIndexed();g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),t));g.translate(p.x,p.y,p.z);q.push(g);const b=at(rb(.012,.012,.018,.003),0,r*1.12,0);b.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),t));b.translate(p.x,p.y+r*.4,p.z);q.push(b);});put(id,A.mach,q,par);}
/* snail housing of a turbo or pump, axis along x */
function volute(R0,r0,r1,x,y,z,start,flip){const N=44,m=16,pos=[],uv=[],idx=[];for(let i=0;i<=N;i++){const u=i/N,a=start+(flip?-1:1)*u*1.93*PI,r=r0+(r1-r0)*u,c=R0+r*.75;for(let j=0;j<=m;j++){const b=j/m*2*PI,q=c+r*Math.cos(b);pos.push(x+r*Math.sin(b)*.95,y+q*Math.cos(a),z+q*Math.sin(a));uv.push(u,j/m);}}
  for(let i=0;i<N;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;if(flip)idx.push(a,b,a+1,b,b+1,a+1);else idx.push(a,a+1,b,b,a+1,b+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g.toNonIndexed();}
function put(id,m,list,par){return add(id,J(list),m,null,null,par);}
function wipe(id,keep){const p=PARTS[id];p.meshes=p.meshes.filter(o=>{if(keep&&keep(o))return true;o.parent.remove(o);const i=pickables.indexOf(o);if(i>=0)pickables.splice(i,1);return false;});}
const isTube=o=>o.geometry.type==='TubeGeometry';
/* ribbed pulley */
const pulley=(r,w,x,y,z)=>J([L([[0,-w/2],[r,-w/2],...Array.from({length:12},(_,i)=>[r-(i%2?.005:0),-w/2+w*(i+.5)/12]),[r,w/2],[r*.82,w/2],[r*.78,w/2-.01],[r*.35,w/2-.01],[r*.3,w/2+.006],[0,w/2+.006]],'x',x,y,z,36),hex(.014,'x',x+w/2+.012,y,z)]);
/* small electrical plug with wire tail */
const plug=(id,x,y,z,d,par)=>{put(id,A.pl,[B(.034,.024,.03,x,y,z,.004),T([[x,y,z],[x+d[0]*.4,y+d[1]*.4+.012,z+d[2]*.4],[x+d[0],y+d[1],z+d[2]]],.005,6)],par);};

/* ================= engine bay ================= */
wipe('engine');
put('engine',A.block,[B(1.2,.5,.52,2.45,1.42,0,.03),B(1.2,.12,.6,2.45,1.2,0,.03),B(1.2,.1,.58,2.45,1.7,0,.02),B(1.18,.12,.5,2.45,1.81,0,.02),
 ...Array.from({length:7},(_,i)=>B(.03,.44,.05,1.9+i*.183,1.42,-.27,.012)),...Array.from({length:7},(_,i)=>B(.03,.44,.05,1.9+i*.183,1.42,.27,.012)),B(1.14,.03,.05,2.45,1.52,-.275,.01),B(1.14,.03,.05,2.45,1.33,.275,.01)]);
put('engine',A.mach,Array.from({length:6},(_,i)=>i).flatMap(i=>[-1,1].map(s=>L([[.03,0],[.03,.012],[.022,.012],[.02,.005],[0,.005]],s>0?'z':'-z',1.99+i*.183,1.42,s*.26,20))));
put('engine',A.al,[X([[-.26,-.36],[.26,-.36],[.27,.1],[.2,.42],[-.2,.42],[-.27,.1]],.05,.012)].map(g=>at(g,3.07,1.44,0,0,PI/2,0)).concat([L([[.1,0],[.1,.02],[.07,.03],[0,.03]],'x',3.1,1.72,.02,28),L([[.12,0],[.12,.015],[.06,.03],[.06,.045]],'x',3.095,1.12,0,28)]));
put('engine',A.bolt,[...[-.24,.24].flatMap(z=>[1.14,1.27,1.4,1.54].map(y=>hex(.009,'x',3.115,y,z))),...[-.17,-.06,.06,.17].map(z=>hex(.009,'x',3.115,1.83,z)),...Array.from({length:9},(_,i)=>1.93+i*.13).flatMap(x=>[-.285,.285].map(z=>hex(.009,'-y',x,1.125,z)))]);
put('engine',A.pl,[B(1.02,.14,.46,2.5,1.03,0,.05),B(.5,.12,.4,2.75,.95,0,.05)]);put('engine',A.zn,[hex(.017,'-y',2.72,.885,.05)]);
put('engine',A.yel,[T([[2.72,1.12,-.3],[2.7,1.5,-.36],[2.62,1.86,-.33]],.007,8),O(.022,.006,'x',2.62,1.885,-.33,18)]);
put('engine',A.blk,[pulley(.1,.045,3.13,1.12,0)]);
wipe('jake');
put('jake',A.blk,[L([[0,-.02],[.055,-.02],[.055,0],[0,.004]],'y',2.88,2.062,.02,24),B(.012,.028,.075,2.88,2.075,.02,.004)]);
put('jake',A.blk,[B(1.14,.1,.36,2.45,1.925,.02,.03),B(1.08,.07,.27,2.45,2.0,.02,.035),...Array.from({length:9},(_,i)=>B(.02,.022,.24,1.99+i*.115,2.034,.02,.008)),B(1.06,.02,.02,2.45,2.04,-.06,.006),B(1.06,.02,.02,2.45,2.04,.1,.006)]);
put('jake',A.bolt,Array.from({length:7},(_,i)=>1.93+i*.173).flatMap(x=>[-.145,.185].map(z=>hex(.01,'y',x,1.982,z))));
wipe('oilfilter');
put('oilfilter',A.al,[B(.24,.12,.13,1.98,1.29,.36,.02),L([[.085,0],[.085,.03],[.075,.045],[0,.045]],'y',1.95,1.21,.45,28)]);
put('oilfilter',A.pl,[L([[0,-.24],[.03,-.24],[.05,-.225],[.068,-.2],[.07,0],[.08,.005],[.08,.03]],'y',1.95,1.22,.45,32),hex(.024,'-y',1.95,.968,.45,.03),...Array.from({length:14},(_,i)=>{const a=i/14*2*PI;return B(.007,.16,.007,1.95+.071*Math.cos(a),1.12,.45+.071*Math.sin(a),.003);})]);
wipe('oilcooler');
put('oilcooler',A.al,[B(.56,.18,.03,2.4,1.3,.3,.012),...Array.from({length:7},(_,i)=>B(.46-i%2*.02,.13,.008,2.4,1.3,.322+i*.009,.003)),L([[.032,0],[.032,.05],[.026,.055]],'z',2.2,1.33,.37,20),L([[.032,0],[.032,.05],[.026,.055]],'z',2.6,1.27,.37,20)]);
put('oilcooler',A.bolt,[2.14,2.27,2.4,2.53,2.66].flatMap(x=>[1.225,1.375].map(y=>hex(.008,'z',x,y,.32))));
wipe('intakeman');
put('intakeman',A.al,[J([L([[0,-.52],[.045,-.52],[.065,-.5],[.066,.5],[.045,.52],[0,.52]],'x',2.45,1.72,-.38,24)]),...cyls.map(x=>J([C(.036,.1,'-z',x,1.74,-.31,.042,20),B(.1,.1,.016,x,1.74,-.262,.008)])),L([[.055,0],[.055,.06],[.068,.062],[.068,.078],[.05,.078]],'y',2.5,1.755,-.4,24)]);
put('intakeman',A.bolt,cyls.flatMap(x=>[[-.038,.038],[.038,-.038]].map(([a,b])=>hex(.008,'-z',x+a,1.74+b,-.275))));
wipe('exhman');
put('exhman',A.rust,[...[[1.9,2.24],[2.28,2.62],[2.66,3.04]].map(([a,b])=>L([[.04,0],[.052,.01],[.052,b-a-.01],[.04,b-a]],'x',a,1.6,.4,20)),...[2.26,2.64].map(x=>L([[.056,-.018],[.062,-.01],[.062,.01],[.056,.018]],'x',x,1.6,.4,22)),...cyls.map(x=>J([T([[x,1.66,.29],[x,1.66,.35],[x,1.62,.39]],.034,14,10),B(.1,.09,.016,x,1.66,.298,.008)])),L([[.055,0],[.055,.12],[.075,.125],[.075,.145]],'y',2.38,1.62,.42,24)]);
put('exhman',A.zn,cyls.flatMap(x=>[-.036,.036].map(a=>hex(.009,'z',x+a,1.66,.312))));
wipe('egr');
put('egr',A.ss,[B(.44,.13,.1,2.78,1.86,.42,.025),...[2.58,2.68,2.78,2.88,2.98].map(x=>B(.012,.14,.11,x,1.86,.42,.01)),L([[.045,0],[.045,.04],[.062,.045],[.062,.06]],'x',2.99,1.86,.42,22),L([[.045,0],[.045,.04],[.062,.045],[.062,.06]],'-x',2.57,1.86,.42,22),T([[3.05,1.86,.42],[3.1,1.88,.38],[3.09,1.88,.3]],.042,16,16)]);
put('egr',A.al,[B(.12,.11,.12,3.08,1.88,.27,.02),L([[.04,0],[.04,.06],[.034,.07],[0,.07]],'y',3.08,1.93,.27,22)]);
hose('egr',[[2.66,1.92,.42],[2.66,1.98,.4],[2.7,2.0,.3]],.016);put('egr',A.bolt,[ringB(4,.052,'x',3.055,1.86,.42,.007,.78),ringB(4,.045,'y',3.08,1.99,.27,.006,.78)]);
wipe('turbo');
{const y=1.89,z=.52;
 put('turbo',A.al,[volute(.062,.026,.05,2.115,y,z,1.2),L([[.1,.035],[.11,.03],[.112,0],[.098,-.03],[.075,-.04],[.062,-.055],[.062,-.12],[.069,-.122],[.069,-.135],[.055,-.135],[.05,-.06]],'x',2.12,y,z,40),L([[.05,0],[.05,.09],[.058,.092],[.058,.105]],'y',2.115,y+.09,z+.075,24)]);
 put('turbo',A.rust,[volute(.06,.026,.05,2.38,y,z,3.6),L([[.1,-.035],[.112,-.03],[.112,.025],[.095,.04],[.072,.045],[.068,.075],[.085,.08],[.085,.1],[.06,.1],[.055,.05]],'x',2.38,y,z,40)]);
 put('turbo',A.fe,[L([[.09,-.095],[.09,-.075],[.055,-.06],[.045,-.02],[.045,.04],[.06,.06],[.09,.08],[.09,.095]],'x',2.25,y,z,32),B(.05,.06,.05,2.25,y-.05,z,.012)]);
 put('turbo',A.mach,[O(.094,.007,'x',2.163,y,z,36),O(.096,.007,'x',2.338,y,z,36),L([[.0,0],[.012,0],[.012,.02],[0,.028]],'-x',2.05,y,z,14),...Array.from({length:12},(_,i)=>{const a=i/12*2*PI;return at(rb(.03,.036,.0035,.001),2.045,y+.03*Math.cos(a),z+.03*Math.sin(a),a,0,.5);})]);
 put('turbo',A.bolt,[ringB(8,.1,'x',2.46,y,z,.007)]);
 put('turbo',A.ss,[T([[2.25,1.83,.52],[2.24,1.55,.45],[2.25,1.2,.33]],.017,12),T([[2.25,1.94,.52],[2.2,2.05,.45],[2.1,2.06,.26]],.008,8)]);}
wipe('cac',o=>o.geometry.type!=='TubeGeometry'&&!(o.geometry.type==='CylinderGeometry'));
put('cac',A.al,[T([[2.115,2.085,.6],[2.16,2.13,.64],[2.4,2.13,.68],[2.68,2.1,.68]],.05,18),T([[2.86,2.08,.68],[3.1,2.04,.68],[3.36,1.94,.66],[3.44,1.8,.6]],.05,18),T([[3.44,1.8,-.6],[3.34,1.95,-.64],[3.1,1.99,-.62],[2.96,1.97,-.59]],.05,18),T([[2.8,1.92,-.55],[2.62,1.87,-.46],[2.5,1.84,-.4]],.05,18)]);
hose('cac',[[2.64,2.105,.68],[2.77,2.095,.68],[2.9,2.075,.68]],.057,A.blue);hose('cac',[[3.0,1.975,-.6],[2.88,1.95,-.575],[2.76,1.905,-.53]],.057,A.blue);
put('cac',A.al,[...Array.from({length:9},(_,i)=>[-1,1].map(s=>B(.1,.012,.1,3.45,1.05+i*.1,s*.57,.004))).flat(),L([[.05,0],[.05,.05],[.056,.052]],'z',3.45,1.78,.6,20),L([[.05,0],[.05,.05],[.056,.052]],'-z',3.45,1.78,-.6,20)]);
wipe('alternator',o=>false);
put('alternator',A.al,[L([[0,-.09],[.05,-.09],[.085,-.075],[.1,-.05],[.1,-.022],[.094,-.02],[.094,.02],[.1,.022],[.1,.05],[.085,.07],[.03,.075]],'x',2.99,1.55,.42,32),B(.05,.05,.03,2.99,1.45,.42,.01),B(.05,.03,.06,2.99,1.65,.42,.01)]);
put('alternator',A.pl,Array.from({length:18},(_,i)=>{const a=i/18*2*PI;return [-.055,.055].map(d=>at(rb(.018,.004,.013,.001),2.98+d*.75,1.55+.0985*Math.cos(a),.42+.0985*Math.sin(a),a,0,0));}).flat());
put('alternator',A.blk,[pulley(.045,.036,3.115,1.55,.42)]);put('alternator',A.cu,[C(.006,.03,'-x',2.89,1.58,.46)]);put('alternator',A.red,[C(.012,.02,'-x',2.893,1.52,.45)]);
wipe('accompressor');
put('accompressor',A.al,[L([[0,-.12],[.055,-.12],[.07,-.105],[.072,.06],[.055,.075]],'x',2.86,1.3,.42,28),...[[0,.075],[2.1,.075],[4.2,.075]].map(([a,r])=>B(.17,.026,.026,2.84,1.3+r*Math.cos(a),.42+r*Math.sin(a),.008)),B(.06,.05,.05,2.79,1.38,.42,.01)]);
put('accompressor',A.blk,[pulley(.06,.036,3.115,1.3,.42),C(.045,.14,'x',3.0,1.3,.42,.045),L([[.022,0],[.05,0],[.05,.008],[.022,.008]],'x',3.14,1.3,.42,26)]);put('accompressor',A.bolt,[ringB(5,.05,'-x',2.735,1.3,.42,.007),hex(.01,'y',2.77,1.41,.42),hex(.01,'y',2.81,1.41,.42)]);
wipe('waterpump');
put('waterpump',A.al,[volute(.055,.022,.04,3.06,1.28,.2,.6),L([[.075,-.03],[.08,0],[.06,.03],[.04,.045]],'x',3.06,1.28,.2,28),B(.05,.09,.06,3.06,1.36,.27,.015)]);
put('waterpump',A.blk,[pulley(.07,.036,3.118,1.28,.22)]);put('waterpump',A.bolt,[ringB(6,.066,'x',3.09,1.28,.2,.007)]);
wipe('thermostat');
put('thermostat',A.al,[B(.11,.09,.16,3.05,1.94,0,.02),L([[.055,0],[.05,.03],[.04,.05],[.04,.09],[.046,.092],[.046,.1]],'x',3.09,1.95,0,24)]);put('thermostat',A.bolt,[-.06,.06].flatMap(z=>[1.91,1.97].map(y=>hex(.008,'x',3.11,y,z))));
wipe('surgetank');
put('surgetank',A.milk,[B(.34,.18,.28,2.0,1.975,-.7,.035)]);put('surgetank',A.cool,[B(.32,.09,.26,2.0,1.937,-.7,.03)]);
put('surgetank',A.milk,[B(.352,.012,.292,2.0,1.985,-.7,.005),B(.012,.17,.29,2.05,1.975,-.7,.005),L([[.046,0],[.046,.03]],'y',1.93,2.06,-.7,24)]);
put('surgetank',A.blk,[L([[0,.045],[.045,.045],[.052,.035],[.052,.005],[.048,0]],'y',1.93,2.075,-.7,28),...Array.from({length:12},(_,i)=>{const a=i/12*2*PI;return B(.008,.028,.008,1.93+.052*Math.cos(a),2.095,-.7+.052*Math.sin(a),.002);}),B(.36,.012,.03,2.0,1.89,-.6,.004),B(.36,.012,.03,2.0,1.89,-.8,.004)]);
put('surgetank',A.label,[B(.09,.05,.002,2.1,2.0,-.8425,.001)]);hose('surgetank',[[2.12,1.9,-.62],[2.2,1.86,-.55],[2.4,1.84,-.5]],.014);
wipe('radiator',o=>o.geometry.type==='BoxGeometry'&&o.geometry.parameters.height>.5);
put('radiator',A.pl,[B(.14,.09,1.18,3.3,1.965,0,.03),B(.14,.09,1.18,3.3,.935,0,.03),...Array.from({length:11},(_,i)=>[1.965,.935].map(y=>B(.148,.07,.012,3.3,y,-.55+i*.11,.004))).flat()]);
put('radiator',A.al,[-1,1].map(s=>B(.12,.98,.022,3.3,1.45,s*.6,.006)));
hose('radiator',[[3.18,1.95,0],[3.21,2.02,.1],[3.24,2.03,.26],[3.27,1.97,.36]],.038);hose('radiator',[[3.27,.95,.4],[3.2,.95,.36],[3.13,1.06,.3],[3.07,1.33,.27]],.038);
wipe('fan');
{const blades=[];for(let i=0;i<9;i++){const g=new THREE.BoxGeometry(.012,.33,.13,1,10,6),p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k)+.165,z=p.getZ(k),w=(.75+.5*y/.33),tw=.95-1.1*y;const zz=z*w+.05*Math.sin(y*5),xx=p.getX(k)+.35*zz*zz*4;p.setXYZ(k,xx*Math.cos(tw)-zz*Math.sin(tw)*.75,y+.085,xx*Math.sin(tw)+zz*Math.cos(tw));}g.computeVertexNormals();blades.push(at(g,0,0,0,i/9*2*PI,0,0));}
 put('fan',A.pl,[...blades,L([[.095,-.03],[.1,-.03],[.1,.03],[.095,.03]],'x',0,0,0,36)],fanG);
 put('fan',A.al,[L([[0,-.05],[.05,-.05],[.09,-.03],[.092,.02],[.06,.035],[.03,.05],[0,.05]],'x',0,0,0,36),...Array.from({length:20},(_,i)=>{const a=i/20*2*PI;return at(rb(.012,.03,.004,.001),.034,.072*Math.cos(a),.072*Math.sin(a),a,0,0);})],fanG);put('fan',A.bolt,[ringB(6,.045,'x',.045,0,0,.006)],fanG);
 put('fan',A.pl,[L([[.47,-.05],[.455,-.045],[.452,.02],[.47,.05],[.5,.055],[.5,.045],[.476,.04],[.462,.015],[.465,-.04],[.47,-.05]],'x',3.2,1.48,0,64)]);
 put('fan',A.pl,[X([[-.58,-.5],[.58,-.5],[.58,.5],[-.58,.5]],.012,0,[[0,.02,.475]])].map(g=>at(g,3.245,1.46,0,0,PI/2,0)));}
wipe('aircleaner');
put('aircleaner',A.pl,[L([[0,-.29],[.15,-.29],[.185,-.27],[.195,-.24],...Array.from({length:14},(_,i)=>[.2+(i%2?.008:0),-.22+i*.028]),[.205,.18],[.215,.185],[.215,.205],[.205,.21],[.2,.25],[.17,.275],[.07,.285]],'x',1.75,1.85,.75,44),B(.16,.12,.14,1.62,1.68,.72,.03)]);
put('aircleaner',A.mach,[0,1.57,3.14,4.71].map(a=>at(rb(.05,.012,.022,.003),1.945,1.85+.222*Math.cos(a+.4),.75+.222*Math.sin(a+.4),a+.4,0,0)));put('aircleaner',A.yel,[C(.018,.05,'y',1.92,2.075,.72,.018,16)]);
hose('aircleaner',[[2.0,1.85,.75],[2.03,1.87,.72],[2.02,1.89,.6],[2.0,1.89,.53]],.066);
wipe('starter');
put('starter',A.blk,[L([[0,-.19],[.06,-.19],[.075,-.175],[.078,.06],[.07,.075],[0,.075]],'x',1.79,1.12,-.36,28),L([[0,-.09],[.036,-.09],[.04,-.08],[.04,.07],[.03,.08],[0,.08]],'x',1.77,1.225,-.375,22)]);
put('starter',A.al,[L([[.074,0],[.085,.02],[.07,.06],[.045,.075]],'-x',1.72,1.12,-.36,24),B(.05,.15,.1,1.73,1.17,-.365,.015)]);put('starter',A.cu,[C(.008,.035,'x',1.875,1.24,-.39),C(.008,.035,'x',1.875,1.21,-.36),B(.004,.07,.022,1.87,1.18,-.37,.001)]);
hose('starter',[[1.885,1.24,-.39],[1.96,1.25,-.4],[1.98,1.16,-.42],[1.9,1.05,-.45]],.012,A.red,null,false);
wipe('compressor',o=>isTube(o));
put('compressor',A.fe,[B(.26,.17,.17,2.74,1.31,-.46,.03),L([[.075,0],[.09,.01],[.09,.03],[.06,.04]],'-x',2.62,1.31,-.46,28),...Array.from({length:6},(_,i)=>B(.27,.009,.18,2.74,1.405+i*.018,-.46,.003))]);
put('compressor',A.al,[B(.27,.055,.18,2.74,1.535,-.46,.015),L([[.022,0],[.022,.03],[.028,.032],[.028,.045]],'-z',2.68,1.535,-.55,18),L([[.022,0],[.022,.03],[.028,.032],[.028,.045]],'-z',2.8,1.535,-.55,18),B(.055,.08,.045,2.9,1.45,-.5,.01),L([[.02,0],[.02,.03],[.012,.04],[0,.04]],'y',2.9,1.49,-.5,18)]);
put('compressor',A.bolt,[2.63,2.74,2.85].flatMap(x=>[-.53,-.39].map(z=>hex(.009,'y',x,1.568,z))));
hose('compressor',[[2.8,1.535,-.6],[2.82,1.45,-.66],[2.75,1.2,-.66],[2.55,1.12,-.64]],.017,A.ss);
wipe('fuelpump');
put('fuelpump',A.al,[L([[0,-.12],[.07,-.12],[.078,-.11],[.078,.05],[.095,.055],[.095,.08],[.05,.085]],'-x',2.18,1.18,-.41,28),B(.06,.09,.07,2.15,1.27,-.41,.012),B(.06,.09,.07,2.24,1.27,-.41,.012)]);
put('fuelpump',A.mach,[2.15,2.24].map(x=>J([hex(.022,'y',x,1.33,-.41,.03),C(.01,.03,'y',x,1.355,-.41)])));put('fuelpump',A.bolt,[ringB(4,.082,'-x',2.09,1.18,-.41,.009,.78)]);plug('fuelpump',2.3,1.24,-.44,[.08,.04,-.02]);
wipe('fuelfilter');
put('fuelfilter',A.al,[B(.36,.07,.13,2.12,1.535,-.45,.018),B(.05,.12,.04,1.99,1.55,-.39,.01),B(.05,.12,.04,2.25,1.55,-.39,.01)]);
put('fuelfilter',A.white,[2.03,2.21].map(x=>L([[0,-.2],[.04,-.2],[.057,-.185],[.058,-.01],[.063,0],[.063,.012]],'y',x,1.49,-.45,30)));put('fuelfilter',A.label,[2.03,2.21].map(x=>L([[.0588,-.14],[.0588,-.05]],'y',x,1.49,-.45,30)));
put('fuelfilter',A.bowl,[L([[0,-.09],[.03,-.09],[.05,-.075],[.053,0]],'y',2.12,1.36,-.45,28)]);put('fuelfilter',A.pl,[L([[.058,0],[.06,.025],[.058,.13]],'y',2.12,1.36,-.45,28),C(.012,.035,'-y',2.12,1.255,-.45),B(.04,.01,.012,2.12,1.243,-.45,.003),L([[.022,0],[.022,.025],[0,.03]],'y',2.29,1.565,-.45,18)]);
hose('fuelfilter',[[1.95,1.54,-.46],[1.86,1.52,-.5],[1.82,1.35,-.54],[1.72,1.18,-.56]],.013,null,null,false);
wipe('rail');
put('rail',A.mach,[L([[0,-.53],[.018,-.53],[.018,-.51],[.027,-.505],[.027,.505],[.018,.51],[.018,.53],[0,.53]],'x',2.45,2.0,-.245,20),...cyls.map(x=>hex(.017,'y',x,2.03,-.245,.02)),...cyls.map(x=>B(.03,.03,.05,x,1.975,-.225,.006))]);
put('rail',A.ss,[...cyls.map(x=>T([[x,2.04,-.245],[x+.01,2.085,-.235],[x+.02,2.09,-.17],[x+.01,2.07,-.12]],.0068,8,18)),T([[2.24,1.36,-.41],[2.3,1.6,-.46],[2.2,1.9,-.36],[2.05,2.02,-.29],[2.05,2.0,-.26]],.008,8,40)]);
put('rail',A.al,cyls.map(x=>J([hex(.018,'y',x+.01,2.07,-.1,.03),L([[.02,0],[.02,.02],[.014,.05],[0,.05]],'y',x+.01,2.065,-.06,16)])));put('rail',A.pl,cyls.map(x=>B(.03,.022,.04,x+.01,2.115,-.05,.005)));
wipe('ecm');
put('ecm',A.al,[B(.34,.24,.035,2.4,1.45,-.325,.012),...Array.from({length:11},(_,i)=>B(.008,.15,.016,2.29+i*.022,1.48,-.348,.002)),...[[-.15,-.1],[.15,-.1],[-.15,.1],[.15,.1]].map(([a,b])=>C(.018,.05,'z',2.4+a,1.45+b,-.315))]);
put('ecm',A.pl,[2.31,2.47].map(x=>B(.12,.05,.05,x,1.36,-.36,.008)));put('ecm',A.label,[B(.09,.05,.002,2.47,1.555,-.344,.001)]);put('ecm',A.bolt,[[-.15,-.1],[.15,-.1],[-.15,.1],[.15,.1]].map(([a,b])=>hex(.009,'-z',2.4+a,1.45+b,-.348)));
put('ecm',A.pl,[T([[2.31,1.34,-.38],[2.3,1.29,-.4],[2.2,1.27,-.38],[2.06,1.28,-.33]],.016,10,30),T([[2.47,1.34,-.38],[2.48,1.28,-.4],[2.6,1.26,-.38],[2.75,1.27,-.32]],.016,10,30)]);
wipe('trans');
{const y=1.24;put('trans',A.al,[L([[.33,.02],[.34,.01],[.34,-.02],[.325,-.025],[.3,-.09],[.25,-.17],[.235,-.2],[.235,-.215]],'x',1.6,1.28,0,44),L([[.235,.2],[.24,.195],[.24,.175],[.215,.17],[.21,-.12],[.225,-.125],[.225,-.15],[.19,-.155],[.17,-.34],[.18,-.345],[.18,-.365],[.09,-.37],[.075,-.41]],'x',1.2,y,0,40),
  ...Array.from({length:10},(_,i)=>{const a=i/10*2*PI;return at(rb(.27,.03,.012,.003),1.23,y+.215*Math.cos(a),.215*Math.sin(a),a+PI/2,0,0);}),...Array.from({length:12},(_,i)=>{const a=i/12*2*PI;return at(rb(.17,.012,.045,.003),1.5,1.28+.275*Math.cos(a),.275*Math.sin(a),-a+PI/2,0,0);}),B(.3,.06,.3,1.24,1.05,0,.02)]);
 put('trans',A.bolt,[ringB(16,.327,'-x',1.572,1.28,0,.009),ringB(12,.228,'-x',1.37,y,0,.008),ringB(10,.172,'-x',.83,y,0,.008),...[1.13,1.24,1.35].flatMap(x=>[-.13,.13].map(z=>hex(.008,'-y',x,1.017,z)))]);
 put('trans',A.pl,[B(.36,.1,.28,1.22,1.475,.02,.02),B(.2,.05,.2,1.2,1.54,.02,.015)]);put('trans',A.al,[B(.4,.03,.31,1.22,1.435,.02,.008),L([[.055,0],[.055,.12],[.045,.13],[0,.13]],'x',1.4,1.47,-.08,22)]);put('trans',A.bolt,[1.06,1.17,1.28,1.38].flatMap(x=>[-.11,.15].map(z=>hex(.007,'y',x,1.53,z))));
 put('trans',A.mach,[L([[.04,0],[.075,.005],[.075,.02],[.04,.03],[.03,.06]],'-x',.84,y-.01,0,28)]);plug('trans',1.4,1.52,.17,[.1,.05,.02]);}
wipe('clutch');
put('clutch',A.fe,[L([[0,-.02],[.3,-.02],[.3,.03],[.06,.03]],'x',1.79,1.3,0,56),...Array.from({length:60},(_,i)=>{const a=i/60*2*PI;return at(rb(.026,.012,.01,.002),1.78,1.3+.305*Math.cos(a),.305*Math.sin(a),a,0,0);})]);
put('clutch',A.al2,[L([[.27,0],[.27,-.03],[.22,-.06],[.12,-.07]],'x',1.76,1.3,0,40)]);put('clutch',A.cu,[L([[.13,-.028],[.255,-.028],[.255,-.018]],'x',1.785,1.3,0,40)]);put('clutch',A.mach,Array.from({length:16},(_,i)=>{const a=i/16*2*PI;return at(rb(.006,.11,.02,.002),1.69,1.3+.09*Math.cos(a),.09*Math.sin(a),a,0,0);}));put('clutch',A.bolt,[ringB(12,.245,'-x',1.735,1.3,0,.009)]);
wipe('pspump');put('pspump',A.al,[L([[0,-.08],[.05,-.08],[.06,-.07],[.06,.04],[.075,.045],[.075,.07],[.03,.075]],'x',2.5,1.36,-.47,26),C(.02,.05,'y',2.47,1.43,-.47),C(.014,.05,'-z',2.52,1.36,-.54)]);put('pspump',A.bolt,[ringB(5,.045,'-x',2.415,1.36,-.47,.007)]);
wipe('psres');put('psres',A.pl,[L([[0,-.075],[.045,-.075],[.055,-.065],[.055,.055],[.046,.065],[.046,.075]],'y',2.75,1.965,-.58,28),L([[.05,0],[.05,.025],[.02,.03],[0,.03]],'y',2.75,2.04,-.58,24),B(.012,.02,.07,2.75,2.075,-.58,.004)]);put('psres',A.mach,[O(.056,.004,'y',2.75,1.96,-.58)]);
hose('psres',[[2.75,1.89,-.58],[2.72,1.8,-.57],[2.6,1.6,-.53],[2.49,1.45,-.48]],.016);
wipe('washpump',o=>true);
/* ================= steering, front axle ================= */
wipe('steergear',o=>o.parent!==truck||(o.geometry.type==='CylinderGeometry'&&(o.position.y>1.25&&o.position.x<2.6)));
put('steergear',A.fe,[L([[0,-.15],[.06,-.15],[.085,-.13],[.09,.09],[.1,.095],[.1,.12],[.05,.13],[.03,.17]],'-x',3.27,1.01,-.6,30),L([[.1,-.09],[.1,.1],[.085,.11],[.05,.13]],'z',3.25,.96,-.63,28),B(.18,.05,.03,3.25,1.12,-.5,.01)]);
put('steergear',A.bolt,[ringB(8,.085,'-z',3.25,.96,-.72,.009),ringB(4,.08,'-x',3.145,1.01,-.6,.009,.78)]);
put('steergear',A.fe,[X([[-.05,.05],[-.045,-.02],[-.028,-.27],[0,-.31],[.028,-.27],[.045,-.02],[.05,.05],[0,.075]],.034,.008)].map(g=>at(g,3.25,.95,-.75)));
const ball=(id,x,y,z,ax)=>{put(id,A.fe,[S(.038,x,y,z,[1,.85,1])]);put(id,A.rub,[L([[.03,.02],[.034,.03],[.022,.05],[.016,.06]],ax||'y',x,y,z,18)]);put(id,A.zn,[hex(.014,ax||'y',x,y+(ax==='-y'?-.075:.075),z,.018)]);};
put('steergear',A.fe,[R([3.25,.65,-.76],[2.72,.62,-.87],.024),R([3.16,.645,-.779],[3.08,.64,-.796],.032),R([2.88,.5,-.88],[2.88,.5,.88],.027,null,18),R([2.88,.5,-.8],[2.88,.5,-.66],.036),R([2.88,.5,.66],[2.88,.5,.8],.036)]);
put('steergear',A.zn,[-.76,-.7,.7,.76].map(z=>hex(.009,'y',2.88,.54,z)));ball('steergear',3.25,.65,-.76);ball('steergear',2.72,.62,-.87);ball('steergear',2.88,.5,-.88);ball('steergear',2.88,.5,.88);
put('steergear',A.mach,[S(.032,1.45,1.55,-.55),S(.032,3.14,1.115,-.597),B(.06,.05,.02,1.48,1.54,-.55,.006),B(.06,.05,.02,3.1,1.13,-.595,.006)]);
wipe('steeraxle');
{const prof=z=>{const a=Math.abs(z);return a>.72?.56:a>.5?.46+.1*(a-.5)/.22:.46;};
 const strip=(dy,th,d)=>{const top=[],bot=[];for(let i=0;i<=40;i++){const z=-.86+1.72*i/40;top.push([z,prof(z)+dy+th/2]);bot.push([z,prof(z)+dy-th/2]);}return at(X(top.concat(bot.reverse()),d,.004),2.7,0,0,0,-PI/2,0);};
 put('steeraxle',A.fe,[strip(.058,.02,.105),strip(-.058,.02,.105),strip(0,.11,.022),...[-1,1].flatMap(s=>[B(.13,.16,.1,2.7,.55,s*.88,.025),B(.16,.035,.14,2.7,.56,s*.43,.008)])]);
 [-1,1].forEach(s=>{const z=s*.43;const leaf=(half,y0,rise,th)=>{const a=[],b=[];for(let i=0;i<=24;i++){const t=-1+2*i/24;a.push([t*half,y0+rise*t*t+th/2]);b.push([t*half,y0+rise*t*t-th/2]);}return at(X(a.concat(b.reverse()),.09,.002),2.7,0,z);};
  put('steeraxle',A.blk,[leaf(.65,.66,.13,.026),leaf(.56,.631,.097,.024),leaf(.4,.605,.05,.022),O(.03,.012,'z',2.05,.79,z,20),O(.03,.012,'z',3.35,.79,z,20),B(.07,.16,.11,3.35,.88,z,.012),B(.05,.14,.02,2.03,.86,z-.05,.008),B(.05,.14,.02,2.03,.86,z+.05,.008),B(.09,.08,.12,2.0,.94,z,.012)]);
  put('steeraxle',A.zn,[...[-.075,.075].flatMap(d=>[-.055,.055].map(q=>J([C(.009,.26,'y',2.7+d,.62,z+q,.009,10),hex(.013,'-y',2.7+d,.5,z+q,.02)]))),...[-.075,.075].map(d=>C(.009,.12,'z',2.7+d,.745,z,.009,10)),C(.014,.13,'z',2.05,.79,z),C(.014,.13,'z',3.35,.79,z)]);
  put('steeraxle',A.rub,[B(.09,.05,.07,2.7,.78,z,.02)]);
  put('steeraxle',A.blk,[R([2.5,.56,s*.53],[2.42,.8,s*.53],.034,null,18)]);put('steeraxle',A.mach,[R([2.42,.8,s*.53],[2.4,.95,s*.53],.012)]);put('steeraxle',A.blk,[R([2.44,.74,s*.53],[2.405,.92,s*.53],.041,null,18)]);});}
wipe('steerkp');[-1,1].forEach(s=>{const z=s*.9;put('steerkp',A.fe,[L([[.045,0],[.055,.01],[.055,.075],[.045,.085]],'y',2.7,.655,z,22),L([[.045,0],[.055,.01],[.055,.075],[.045,.085]],'y',2.7,.375,z,22),B(.05,.34,.07,2.72,.55,z+s*.055,.02),L([[.05,0],[.035,.1],[.03,.12]],s>0?'z':'-z',2.7,.52,z+s*.06,22),R([2.7,.43,z],[2.88,.48,z-s*.02],.026,.022)]);put('steerkp',A.mach,[C(.028,.4,'y',2.7,.555,z)]);put('steerkp',A.zn,[L([[.045,0],[.045,.008],[0,.012]],'y',2.7,.745,z,20)]);});
/* ================= driveline ================= */
wipe('driveshaft');
const ujoint=(id,p,d)=>{const D=new V(...d).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new V(1,0,0),D);const F=(m,l)=>{const g=J(l);g.applyQuaternion(q);g.translate(...p);put(id,m,[g]);};
  F(A.fe,[-1,1].flatMap(k=>[...[-1,1].map(s=>k<0?B(.07,.022,.05,-.03,s*.056,0,.008):B(.07,.05,.022,.03,0,s*.056,.008)),L([[.058,0],[.05,.02],[.045,.03]],k<0?'-x':'x',k*.05,0,0,22)]));F(A.mach,[C(.018,.15,'y',0,0,0),C(.018,.15,'z',0,0,0)]);F(A.zn,[C(.024,.012,'y',0,.076,0),C(.024,.012,'y',0,-.076,0),C(.024,.012,'z',0,0,.076),C(.024,.012,'z',0,0,-.076)]);};
put('driveshaft',A.blk,[R([.77,1.203,0],[-.5,.942,0],.055,null,30),R([-.72,.894,0],[-1.97,.645,0],.055,null,30)]);put('driveshaft',A.mach,[R([-.5,.942,0],[-.6,.92,0],.036),R([-.62,.915,0],[-.75,.888,0],.044),R([.6,1.168,0],[.585,1.165,0],.0565,null,30),R([-1.8,.679,0],[-1.815,.676,0],.0565,null,30)]);
put('driveshaft',A.label,[B(.05,.03,.012,.45,1.19,0,.002),B(.04,.03,.012,-1.5,.79,0,.002)]);
put('driveshaft',A.blk,[X([[-.13,.2],[.13,.2],[.13,.16],[.09,.12],[.09,-.03],[0,-.1],[-.09,-.03],[-.09,.12],[-.13,.16]],.05,.006,[[0,0,.075]])].map(g=>at(g,-.6,.92,0,0,PI/2,0)));put('driveshaft',A.rub,[L([[.04,-.02],[.075,-.02],[.075,.02],[.04,.02]],'x',-.6,.92,0,28)]);
const DD=[1,.206,0],D2=[1,.199,0];ujoint('driveshaft',[.85,1.22,0],DD);ujoint('driveshaft',[-2.05,.63,0],D2);
wipe('interaxle');put('interaxle',A.blk,[R([-2.62,.6,0],[-3.36,.6,0],.05,null,28)]);put('interaxle',A.mach,[R([-2.55,.6,0],[-2.64,.6,0],.036)]);ujoint('interaxle',[-2.5,.6,0],[1,0,0]);ujoint('interaxle',[-3.44,.6,0],[1,0,0]);
[[-2.35,'fwdaxle'],[-3.7,'rearaxle']].forEach(([x,id])=>{wipe(id);
 put(id,A.frame,[L([[.075,-.95],[.075,-.62],[.082,-.5],[.095,-.36],[.14,-.24],[.2,-.12],[.215,0],[.2,.12],[.14,.24],[.095,.36],[.082,.5],[.075,.62],[.075,.95]],'z',x,.52,0,36),L([[.2,0],[.19,.03],[.14,.075],[.06,.095],[0,.098]],'-x',x-.12,.52,0,36),...[-1,1].map(s=>B(.15,.035,.13,x,.615,s*.5,.01)),...[-1,1].map(s=>L([[.13,0],[.13,.02],[.09,.03]],s>0?'z':'-z',x,.52,s*.62,28))]);
 put(id,A.fe,[L([[.2,0],[.2,.02],[.17,.04],[.13,.1],[.1,.17],[.09,.19]],'x',x+.12,.54,0,32),...Array.from({length:6},(_,i)=>{const a=i/6*2*PI;return at(rb(.12,.07,.014,.004),x+.2,.54+.12*Math.cos(a),.12*Math.sin(a),a,0,0);})]);
 put(id,A.bolt,[ringB(14,.186,'-x',x-.128,.52,0,.009),ringB(12,.186,'x',x+.15,.54,0,.01)]);put(id,A.mach,[L([[.06,0],[.075,.005],[.075,.018],[.05,.03]],'x',x+(id==='fwdaxle'?.2:.31),.6,0,26),hex(.018,'-x',x-.225,.47,0,.02)]);
 put(id,A.pl,[L([[.012,0],[.012,.03],[.02,.032],[.02,.045],[0,.05]],'y',x,.6,.32,14)]);});
put('fwdaxle',A.fe,[L([[.13,-.09],[.14,-.08],[.14,.05],[.1,.09],[.08,.12]],'x',-2.12,.6,0,30)]);put('fwdaxle',A.bolt,[ringB(10,.125,'x',-2.065,.6,0,.009)]);put('fwdaxle',A.al,[L([[.035,0],[.035,.09],[.028,.1],[0,.1]],'x',-2.14,.74,.09,20)]);
/* ================= rear suspension ================= */
wipe('airbags');
[[-2.78,-1.9,-2.35],[-4.12,-3.25,-3.7]].forEach(([bx,hx,ax])=>[-1,1].forEach(s=>{const z=s*.45;
 const bag=add('airbags',J([L([[.05,-.12],[.09,-.12],[.1,-.085],[.128,-.075],[.142,-.045],[.143,.02],[.135,.075],[.115,.1],[.08,.106]],'y',0,0,0,36),O(.1425,.002,'y',0,-.02,0,40),O(.1405,.002,'y',0,.03,0,40)]),A.rub,[bx,.84,s*.43]);bag.userData.bag=1;
 put('airbags',A.blk,[L([[.05,0],[.095,.005],[.1,.05],[.08,.075],[.05,.08]],'-y',bx,.735,s*.43,28),B(.24,.016,.13,bx,.952,s*.43,.004)]);put('airbags',A.zn,[-.06,.06].map(d=>hex(.011,'y',bx+d,.965,s*.43)));
 const y=(x)=>x;const arm=[[hx,.79],[hx+.0,.72],[ax+.16,.585],[ax-.12,.575],[bx+.1,.655],[bx-.1,.655],[bx-.1,.62],[bx+.1,.605],[ax-.1,.53],[ax+.18,.53],[hx+.03,.66],[hx+.05,.72]];
 put('airbags',A.fe,[at(X(arm,.075,.008),0,0,z+s*.03),B(.2,.06,.14,ax,.46,s*.48,.012)]);
 put('airbags',A.frame,[at(X([[-.1,.17],[.1,.17],[.06,-.1],[.03,-.16],[-.03,-.16],[-.06,-.1]],.016,.004,[[0,-.105,.02]]),hx,.86,z-.045),at(X([[-.1,.17],[.1,.17],[.06,-.1],[.03,-.16],[-.03,-.16],[-.06,-.1]],.016,.004,[[0,-.105,.02]]),hx,.86,z+s*.03+.055),B(.2,.2,.02,hx,.94,s*.485,.006)]);
 put('airbags',A.zn,[hex(.024,s>0?'z':'-z',hx,.752,s*.55,.02),C(.022,.17,'z',hx,.752,z+s*.01),...[-.07,.07].flatMap(d=>[-.03,.09].map(q=>J([C(.01,.22,'y',ax+d,.53,s*(.45+q),.01,10),hex(.015,'-y',ax+d,.42,s*(.45+q),.02)])))]);
 const P=[ax+.18,.55,s*.36],Q=[ax+.42,.98,s*.36],mix=t=>P.map((v,i)=>v+(Q[i]-v)*t);
 put('airbags',A.yel,[R(P,mix(.5),.034,null,20)]);put('airbags',A.mach,[R(mix(.5),mix(.95),.012)]);put('airbags',A.blk,[R(mix(.4),mix(.92),.041,null,20),C(.03,.06,'z',...P),C(.03,.06,'z',...Q)]);}));
wipe('hcv');put('hcv',A.al,[B(.07,.09,.05,-3.35,.98,-.505,.012),L([[.03,0],[.03,.025],[.012,.035]],'-z',-3.35,.98,-.53,20)]);put('hcv',A.brass,[C(.011,.035,'x',-3.3,.99,-.505),C(.011,.035,'-y',-3.36,.925,-.505),C(.011,.035,'y',-3.34,1.04,-.505)]);
put('hcv',A.mach,[R([-3.35,.98,-.57],[-3.52,.97,-.6],.007),R([-3.52,.965,-.6],[-3.6,.62,-.6],.006),S(.013,-3.52,.968,-.6),S(.013,-3.6,.62,-.6)]);put('hcv',A.zn,[hex(.012,'-z',-3.35,.98,-.575)]);
/* ================= fifth wheel ================= */
wipe('fifthwheel');
{ const o=[[.42,-.28],[.5,-.12],[.52,0],[.5,.12],[.42,.28],[.28,.42],[.08,.49],[-.2,.5],[-.42,.47],[-.62,.36],[-.6,.2],[-.3,.075],[-.1,.05],...circ(.05,8,PI/2,-PI/2,-.05,0),[-.1,-.05],[-.3,-.075],[-.6,-.2],[-.62,-.36],[-.42,-.47],[-.2,-.5],[.08,-.49],[.28,-.42]];
 const plate=at(X(o,.045,.012,[[.2,.3,.03],[.2,-.3,.03]]),-3.05,1.362,0,PI/2,0,0);
 put('fifthwheel',A.fe,[plate]);
 const groove=[];[.17,.26,.36,.44].forEach((r,i)=>{for(const s of [-1,1])groove.push(T(circ(r,14,s*.35,s*(i<2?2.35:2.15)).map(p=>[-3.05+p[0],1.3965,p[1]]),.0055,6,30));});put('fifthwheel',mm('#2A2118',.25,.1),groove);
 put('fifthwheel',A.frame,[...[-1,1].flatMap(s=>[at(X([[-.2,-.1],[.2,-.1],[.09,.05],[.05,.075],[-.05,.075],[-.09,.05]],.05,.006,[[0,.03,.024]]),-3.05,1.27,s*.44),B(1.15,.03,.12,-3.05,1.232,s*.43,.004),B(.4,.05,.05,-3.05,1.325,s*.38,.01)]),...[-.34,.34].map(d=>B(.07,.03,.8,-3.05+d,1.232,0,.004)),B(.5,.045,.03,-2.92,1.325,.12,.006),B(.5,.045,.03,-2.92,1.325,-.12,.006)]);
 put('fifthwheel',A.blk,[-1,1].flatMap(s=>Array.from({length:12},(_,i)=>C(.014,.004,'y',-3.55+i*.09,1.2485,s*.43,.014,12))));put('fifthwheel',A.zn,[-1,1].flatMap(s=>[hex(.03,s>0?'z':'-z',-3.05,1.3,s*.475,.02),hex(.014,'y',-3.45,1.25,s*.47),hex(.014,'y',-2.65,1.25,s*.47)]));}
{const j=PARTS.fwjaws.meshes.filter(o=>o.geometry.type==='BoxGeometry');j.forEach(o=>{const s=Math.sign(o.position.z);o.geometry=J([at(X([...circ(.062,8,s>0?.25:-.25,s>0?PI-.5:-PI+.5),...circ(.03,8,s>0?PI-.6:-PI+.6,s>0?.35:-.35)],.034,.003),0,0,-s*.046,PI/2,0,0,[1,1,1])]);if(o.geometry.attributes.position.count<10)return;o.material=A.mach.clone();o.material.userData=Object.assign({},A.mach.userData,{base:1});});}
/* ================= air system ================= */
wipe('airdryer');
{const x=1.45,z=-.62;put('airdryer',A.al,[L([[0,-.13],[.05,-.13],[.075,-.11],[.09,-.07],[.105,-.06],[.112,-.045],[.112,-.015],[.105,-.01]],'y',x,.96,z,32),B(.09,.05,.05,x+.08,.88,z,.012),B(.09,.05,.05,x-.08,.88,z,.012),B(.2,.18,.03,x,.93,z+.11,.012)]);
 put('airdryer',A.blk,[L([[.105,0],[.108,.02],[.108,.17],[.1,.2],[.075,.225],[0,.235]],'y',x,.95,z,36)]);put('airdryer',A.mach,[L([[.112,-.012],[.118,-.008],[.118,.008],[.112,.012]],'y',x,.953,z,36)]);
 put('airdryer',A.pl,[L([[.03,0],[.036,-.02],[.036,-.05],[.028,-.055]],'y',x,.83,z,22)]);put('airdryer',A.brass,[C(.017,.04,'x',x+.14,.88,z),C(.017,.04,'-x',x-.14,.88,z)]);put('airdryer',A.label,[B(.09,.06,.002,x,1.05,z-.1085,.001)]);plug('airdryer',x+.03,.86,z-.08,[.06,.05,-.02]);
 hose('airdryer',[[x+.16,.88,z],[x+.3,.88,z],[1.95,1.0,-.64],[2.35,1.08,-.64],[2.55,1.12,-.64]],.017,A.ss,null,false);}
wipe('footvalve');
put('footvalve',A.al,[L([[.028,.08],[.05,.075],[.055,.05],[.055,-.02],[.048,-.025],[.048,-.09],[.03,-.1],[.03,-.13],[0,-.135]],'y',1.25,1.44,-.45,28),B(.13,.016,.13,1.25,1.51,-.45,.006)]);put('footvalve',A.brass,[...[[.06,0],[-.06,0],[0,.06],[0,-.06]].flatMap(([a,b])=>[1.45,1.38].map(y=>C(.012,.04,a?(a>0?'x':'-x'):(b>0?'z':'-z'),1.25+a,y,-.45+b)))]);put('footvalve',A.bolt,[[-.05,-.05],[.05,-.05],[-.05,.05],[.05,.05]].map(([a,b])=>hex(.008,'y',1.25+a,1.524,-.45+b)));put('footvalve',A.rub,[L([[.02,0],[.026,-.02],[.02,-.03]],'y',1.25,1.31,-.45,18)]);
const valve=(id,x,y,z,w)=>{put(id,A.al,[L([[.03,.06],[.055,.05],[.06,.035],[.06,.015],[.045,.01],[.045,-.035],[.03,-.05],[.03,-.065]],'y',x,y,z,26),B(w||.11,.04,.05,x,y-.012,z,.01)]);put(id,A.bolt,[ringB(4,.048,'y',x,y+.056,z,.007,.78)]);put(id,A.brass,[C(.013,.035,'x',x+(w||.11)/2+.015,y-.012,z),C(.013,.035,'-x',x-(w||.11)/2-.015,y-.012,z),C(.011,.03,'z',x,y-.012,z+.055),C(.011,.03,'-z',x,y-.012,z-.055)]);put(id,A.rub,[L([[.028,0],[.032,-.012],[.024,-.016]],'y',x,y-.065,z,18)]);};
wipe('relayvalve');valve('relayvalve',-3.05,1.03,0,.14);
wipe('abs');[[-3.05,1.02,-.2],[-3.05,1.02,.2],[2.3,1.02,-.3],[2.3,1.02,.3]].forEach(p=>{put('abs',A.al,[B(.08,.05,.08,p[0],p[1]-.02,p[2],.01),L([[.034,0],[.034,-.02],[.02,-.03]],'y',p[0],p[1]-.045,p[2],20)]);put('abs',A.pl,[B(.07,.055,.05,p[0],p[1]+.03,p[2],.01)]);put('abs',A.brass,[C(.012,.03,'x',p[0]+.05,p[1]-.02,p[2]),C(.012,.03,'-x',p[0]-.05,p[1]-.02,p[2])]);plug('abs',p[0],p[1]+.066,p[2],[-.05,.04,.03]);});
wipe('tpv');put('tpv',A.al,[B(.09,.08,.17,-2.15,1.45,0,.018),L([[.036,0],[.036,.03],[.022,.04],[0,.04]],'z',-2.15,1.45,.085,22),L([[.036,0],[.036,.03],[.022,.04],[0,.04]],'-z',-2.15,1.45,-.085,22)]);put('tpv',A.brass,[-.05,.05].flatMap(z=>[C(.013,.035,'-x',-2.21,1.45,z),C(.013,.035,'x',-2.09,1.45,z)]));put('tpv',A.bolt,[-.055,.055].map(z=>hex(.009,'y',-2.15,1.495,z)));
wipe('gladhands');
[[-.25,A.red,-.36],[.25,A.blue,.36]].forEach(([z,m,ez])=>{const p=[-2.09,1.85,z];put('gladhands',m,[L([[.0,-.018],[.045,-.018],[.052,-.01],[.052,.012],[.036,.018]],'-x',p[0]-.02,p[1],p[2],28),B(.03,.075,.036,p[0]-.02,p[1]-.06,p[2],.01),B(.034,.02,.06,p[0]-.032,p[1]+.052,p[2],.006),B(.02,.05,.03,p[0]-.045,p[1]+.03,p[2]+.045,.005)]);put('gladhands',A.rub,[O(.027,.009,'x',p[0]-.041,p[1],p[2],24)]);put('gladhands',A.blk,[B(.02,.14,.09,p[0]+.018,p[1]-.03,p[2],.006)]);
 const c=cat([[-2.12,1.78,z],[-2.45,1.62,z*1.1],[-3.0,1.62,ez],[-3.6,1.7,ez]]),pts=[];const N=420,turns=30;for(let i=0;i<=N;i++){const u=i/N,P=c.getPointAt(u),t=c.getTangentAt(u),n=new V(0,1,0).cross(t).normalize(),b=t.clone().cross(n),e=Math.min(1,Math.min(u,1-u)*12),a=u*turns*2*PI,r=.04*e;pts.push(P.addScaledVector(n,r*Math.cos(a)).addScaledVector(b,r*Math.sin(a)));}
 add('gladhands',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),620,.0085,6,false),m);});
put('gladhands',A.pl,[L([[.036,0],[.045,.005],[.045,.05],[.03,.06]],'-x',-2.08,1.85,0,24),B(.012,.1,.1,-2.075,1.85,0,.006),B(.01,.075,.075,-2.15,1.895,0,.01,[0,0,-.7])]);
{const c=cat([[-2.12,1.83,0],[-2.45,1.58,0],[-3.0,1.56,.05],[-3.6,1.7,.05]]),pts=[];for(let i=0;i<=360;i++){const u=i/360,P=c.getPointAt(u),t=c.getTangentAt(u),n=new V(0,1,0).cross(t).normalize(),b=t.clone().cross(n),e=Math.min(1,Math.min(u,1-u)*12),a=u*22*2*PI;pts.push(P.addScaledVector(n,.038*e*Math.cos(a)).addScaledVector(b,.038*e*Math.sin(a)));}add('gladhands',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),480,.011,6,false),A.green);}
/* brake chambers: clamp ring, ports, bolts, caging tool */
wipe('steerchambers');[[2.5,-.68],[2.5,.68]].forEach(([x,z])=>{put('steerchambers',A.blk,[L([[0,-.08],[.06,-.08],[.082,-.065],[.09,-.02],[.098,-.012],[.098,.012],[.09,.02],[.084,.06],[.06,.078],[.02,.08]],'x',x,.55,z,34)]);put('steerchambers',A.mach,[L([[.099,-.014],[.105,-.01],[.105,.01],[.099,.014]],'x',x,.55,z,34),B(.03,.03,.04,x,.66,z,.005),C(.01,.1,'x',x+.12,.55,z)]);put('steerchambers',A.zn,[hex(.012,'z',x,.66,z+.028),hex(.012,'x',x+.09,.59,z),hex(.012,'x',x+.09,.51,z)]);put('steerchambers',A.brass,[C(.014,.04,'y',x-.05,.65,z)]);
 hose('steerchambers',[[x-.05,.67,z],[x-.06,.78,z],[x-.12,.9,z*.8],[2.3,1.0,Math.sign(z)*.34]],.014,null,null,false);});
wipe('drivechambers');dch.forEach(([x,y,z])=>{put('drivechambers',A.blk,[L([[0,.18],[.03,.18],[.05,.175],[.085,.16],[.105,.13],[.108,.06],[.1,.045],[.09,.03],[.09,.02],[.098,-.005],[.103,-.05],[.095,-.08],[.075,-.1],[.03,-.105]],'x',x,y,z,36)]);
 put('drivechambers',A.mach,[L([[.104,-.05],[.111,-.045],[.111,-.02],[.104,-.015]],'x',x,y,z,36),L([[.109,.045],[.114,.05],[.114,.07],[.109,.075]],'x',x,y,z,36),C(.011,.12,'-x',x-.16,y,z),B(.03,.03,.04,x-.033,y+.118,z,.005)]);put('drivechambers',A.pl,[L([[.018,0],[.018,.012],[0,.016]],'x',x+.18,y,z,16)]);put('drivechambers',A.zn,[hex(.012,'-x',x-.115,y+.045,z),hex(.012,'-x',x-.115,y-.045,z),R([x+.02,y-.122,z-.05],[x+.02,y-.122,z+.09],.008),hex(.013,'z',x+.02,y-.122,z+.09)]);put('drivechambers',A.brass,[C(.014,.035,'y',x-.03,y+.1,z+.03),C(.014,.035,'y',x+.09,y+.115,z)]);
 hose('drivechambers',[[x-.03,y+.12,z+.03],[x-.04,y+.24,z],[x-.2,y+.36,z*.7],[x-.35,y+.5,z*.42]],.013,null,null,false);hose('drivechambers',[[x+.09,y+.13,z],[x+.08,y+.26,z],[x-.1,y+.42,z*.6],[x-.3,y+.53,z*.3]],.013,null,null,false);});
wipe('slacks');
{const slack=(x,y,z,up)=>{put('slacks',A.fe,[at(X([...circ(.034,10,PI*.95,PI*2.05,0,0),[.022,.13],...circ(.02,8,0,PI,0,.14),[-.022,.13]],.024,.006),x,y,z)]);put('slacks',A.zn,[C(.012,.05,'z',x,y+.14,z),hex(.013,'x',x+.042,y+.01,z,.02),C(.02,.032,'z',x,y,z)]);};
 dch.forEach(([x,y,z])=>{slack(x-.23,.36,z);put('slacks',A.fe,[R([x-.23,.36,z],[x-.23,.36,Math.sign(z)*.8],.018)]);});
 [[2.5,-.68],[2.5,.68]].forEach(([x,z])=>{slack(x+.15,.4,z);put('slacks',A.fe,[R([x+.15,.4,z],[x+.15,.4,Math.sign(z)*.98],.018)]);});
 [[2.7,-1.0],[2.7,1.0],[-2.35,-.82],[-2.35,.82],[-3.7,-.82],[-3.7,.82]].forEach(([x,z])=>{const s=Math.sign(z);put('slacks',A.rust,[L([[.222,-.09],[.24,-.085],[.24,-.06],[.225,-.05],[.22,.02],[.23,.03],[.23,.045],[.215,.06],[.19,.085],[.12,.09]],s>0?'z':'-z',x,.52,z,48),L([[.21,-.09],[.21,.05]],s>0?'z':'-z',x,.52,z,40)]);put('slacks',A.fe,[L([[.2,0],[.2,.008],[.09,.012]],s>0?'-z':'z',x,.52,z-s*.092,36)]);});}
/* dash knobs: yellow diamond, red octagon */
wipe('parkknobs');[[-.18,A.yel,4],[-.06,A.red,8]].forEach(([z,m,n])=>{put('parkknobs',m,[at(X(Array.from({length:n},(_,i)=>{const a=i/n*2*PI+(n===8?PI/8:0);return [.036*Math.cos(a),.036*Math.sin(a)];}),.016,.004),1.145,2.18,z,0,PI/2,0)]);put('parkknobs',A.mach,[C(.009,.04,'x',1.17,2.18,z)]);put('parkknobs',A.pl,[L([[.02,0],[.024,.004],[.024,.014]],'x',1.178,2.18,z,20)]);});
/* ================= tanks, exhaust, batteries ================= */
put('fueltanks',A.zn,[[-.2,-.95],[.8,-.95],[.45,.95],[1.05,.95]].flatMap(([x,z])=>[B(.045,.03,.05,x,1.215,z*.86,.006),hex(.012,'y',x,1.25,z*.86,.03)]));put('fueltanks',A.frame,[[-.2,-.95],[.8,-.95],[.45,.95],[1.05,.95]].flatMap(([x,z])=>{const s=Math.sign(z);return [B(.06,.62,.05,x,.9,s*.55,.008),B(.06,.05,.42,x,.575,s*.74,.01)];}));
put('fueltanks',A.al,[[.9,-.95],[1.0,.95]].map(([x,z])=>L([[.07,0],[.06,.02],[.06,.035]],'y',x,1.19,z,28)));put('fueltanks',A.mach,[[.9,-.95],[1.0,.95]].flatMap(([x,z])=>[L([[.072,0],[.075,.006],[.075,.03],[.05,.036],[0,.036]],'y',x,1.235,z,30),B(.1,.016,.018,x,1.282,z,.005)]));
wipe('deftank');
put('deftank',A.white,[L([[0,-.31],[.19,-.31],[.235,-.295],[.255,-.26],...[-.2,-.19,-.17,-.16,0,.01,.03,.04,.18,.19,.21,.22].map((t,i)=>[[.258,.248,.248,.258][i%4],t]),[.255,.26],[.235,.295],[.19,.31],[0,.31]],'x',-.95,.92,-.95,44),B(.18,.04,.14,-.95,1.165,-.95,.015)]);
put('deftank',A.blue,[L([[.055,0],[.062,.005],[.062,.035],[.05,.042],[0,.042]],'y',-1.06,1.165,-.95,30),...Array.from({length:14},(_,i)=>{const a=i/14*2*PI;return B(.008,.028,.008,-1.06+.062*Math.cos(a),1.187,-.95+.062*Math.sin(a),.002);})]);put('deftank',A.pl,[B(.11,.04,.1,-.87,1.195,-.95,.01),C(.012,.05,'z',-.84,1.2,-.88),C(.012,.05,'z',-.9,1.2,-.88)]);put('deftank',A.mach,[-1.14,-.76].map(x=>O(.262,.007,'x',x,.92,-.95,44)));
hose('deftank',[[-.84,1.2,-.86],[-.8,1.24,-.6],[-.76,1.26,0],[-.73,1.27,.6],[-.72,1.2,.85]],.009,null,null,false);
const can=(id,x0,x1,r,extra)=>put(id,A.ss,[L([[r-.05,0],[r-.02,.004],[r-.004,.02],[r,.03],...Array.from({length:3},(_,i)=>{const t=(x1-x0)*(.25+.25*i);return [[r,t-.016],[r+.006,t-.007],[r+.006,t+.007],[r,t+.016]];}).flat(),[r,x1-x0-.03],[r-.004,x1-x0-.02],[r-.02,x1-x0-.004],[r-.05,x1-x0]],'x',x0,.95,.95,48),...(extra||[])]);
const vband=(id,x,r)=>{put(id,A.mach,[L([[r,-.016],[r+.01,-.012],[r+.01,.012],[r,.016]],'x',x,.95,.95,44)]);put(id,A.zn,[C(.007,.07,'z',x,.95+r+.016,.95),hex(.011,'z',x,.95+r+.016,.985)]);};
wipe('dpf');can('dpf',-.6,-.2,.29);can('dpf',-.2,.15,.29,[L([[.29,0],[.2,.05],[.09,.1],[.07,.11]],'x',.12,.95,.95,40)]);vband('dpf',-.2,.29);vband('dpf',-.6,.29);
put('dpf',A.frame,[-.42,.0].flatMap(x=>[L([[.296,-.02],[.3,-.018],[.3,.018],[.296,.02]],'x',x,.95,.95,44),B(.05,.05,.3,x,.95,.56,.008)]));put('dpf',A.label,[B(.12,.07,.002,-.4,1.03,1.2425,.001)]);
wipe('doser');put('doser',A.ss,[L([[.29,0],[.2,.05],[.17,.06],[.17,.17],[.2,.18],[.29,.23]],'x',-.84,.95,.95,40)]);put('doser',A.al,[B(.09,.05,.08,-.72,1.135,.95,.012),L([[.03,0],[.03,.05],[.022,.06],[0,.06]],'y',-.72,1.16,.95,20)]);put('doser',A.bolt,[-.035,.035].flatMap(a=>[-.03,.03].map(b=>hex(.007,'y',-.72+a,1.165,.95+b))));plug('doser',-.7,1.2,.98,[.08,.05,.03]);
wipe('scr');can('scr',-1.6,-.85,.29);vband('scr',-.85,.29);put('scr',A.frame,[-1.42,-1.02].flatMap(x=>[L([[.296,-.02],[.3,-.018],[.3,.018],[.296,.02]],'x',x,.95,.95,44),B(.05,.05,.3,x,.95,.56,.008)]));
wipe('downpipe');put('downpipe',A.heat,[T([[2.49,1.89,.52],[2.56,1.87,.55],[2.55,1.7,.62],[2.3,1.52,.62],[1.9,1.4,.6],[1.5,1.28,.56]],.052,20,60),T([[1.28,1.28,.56],[.6,1.28,.57],[.36,1.26,.6],[.24,1.14,.78],[.24,1.0,.93]],.052,20,50)]);
put('downpipe',A.ss,[L(Array.from({length:23},(_,i)=>[.055+(i%2?.01:0),-.12+i*.0109]),'x',1.39,1.28,.56,24)]);put('downpipe',A.mach,[O(.056,.008,'x',1.52,1.285,.56),O(.056,.008,'x',1.26,1.28,.56),O(.056,.008,'x',2.49,1.89,.52)]);
wipe('stack');put('stack',A.ss,[T([[-1.58,.95,.95],[-1.72,.97,.95],[-1.8,1.1,.95],[-1.88,1.27,.95],[-2.05,1.31,.95],[-2.17,1.36,.95],[-2.2,1.5,.95]],.085,24,60)]);
put('stack',M.chrome,[L([[.085,0],[.085,.55],[.115,.58],[.118,1.55],[.085,1.6],[.085,2.45]],'y',-2.2,1.48,.95,40),T([[-2.2,3.9,.95],[-2.2,4.02,.95],[-2.23,4.12,.95],[-2.31,4.2,.95]],.085,24,24)]);
{const h=[];for(let r=0;r<16;r++)for(let i=0;i<7;i++){const a=(i-3)*.27+PI*.0+(r%2?.13:0);h.push(at(new THREE.CylinderGeometry(.009,.009,.004,8),-2.2+.121*Math.sin(a),2.12+r*.055,.95+.121*Math.cos(a),PI/2,a,0));}put('stack',A.blk,h.map(g=>g));}
put('stack',A.mach,[1.52,2.04,3.1].map(y=>O(.09+(y===2.04?.028:0),.008,'y',-2.2,y,.95,36)));put('stack',A.blk,[B(.12,.05,.3,-2.13,3.3,.83,.01),O(.09,.014,'y',-2.2,3.3,.95,32),B(.06,1.9,.04,-2.09,2.4,.72,.01)]);
wipe('batteries');
put('batteries',A.blk,[B(.48,.44,.52,-1.57,.88,-.89,.02)]);put('batteries',A.al,[B(.5,.035,.56,-1.57,1.115,-.91,.01),B(.46,.03,.1,-1.57,.7,-1.195,.008),B(.46,.03,.1,-1.57,.94,-1.195,.008),...[-1,1].flatMap(s=>[B(.02,.3,.11,-1.57+s*.23,.82,-1.19,.006)])]);
{const d=[];for(let i=0;i<12;i++)for(let j=0;j<9;j++)d.push(at(rb(.022,.004,.006,.002),-1.78+i*.038,1.134,-1.17+j*.062,0,(i+j)%2?.78:-.78,0));for(let i=0;i<12;i++)for(let k of [.717,.957])d.push(at(rb(.018,.004,.006,.002),-1.78+i*.038,k,-1.195,0,i%2?.78:-.78,0));put('batteries',A.mach,d);}
put('batteries',A.rub,[-1.7,-1.44].map(x=>B(.035,.13,.02,x,1.06,-1.155,.006)));hose('batteries',[[-1.4,1.0,-.64],[-1.3,1.1,-.56],[-1.1,1.18,-.52]],.013,A.red,null,false);hose('batteries',[[-1.45,.95,-.64],[-1.3,1.04,-.56],[-1.1,1.14,-.52]],.013,A.pl,null,false);
wipe('apu');put('apu',A.white,[B(.36,.35,.46,-2.32,1.535,-.68,.025)]);put('apu',A.pl,[...Array.from({length:8},(_,i)=>at(rb(.012,.012,.3,.003),-2.503,1.44+i*.027,-.68,0,0,.5)),B(.012,.26,.34,-2.499,1.535,-.68,.004)]);put('apu',A.mach,[[-.2,.13],[.2,.13],[-.2,-.13],[.2,-.13]].map(([a,b])=>hex(.009,'-x',-2.505,1.535+b,-.68+a)).concat([C(.022,.16,'-y',-2.25,1.3,-.55)]));
wipe('pdm');put('pdm',A.pl,[B(.06,.24,.3,1.32,1.8,.6,.012)]);{const F=[[],[],[],[]],c=[A.red,A.blue,A.yel,A.green];for(let i=0;i<5;i++)for(let j=0;j<7;j++)F[(i*3+j)%4].push(B(.016,.026,.012,1.283,1.72+i*.036,.49+j*.026,.003));F.forEach((f,i)=>put('pdm',c[i],f));}put('pdm',A.blk,[0,1,2].map(i=>B(.045,.045,.04,1.28,1.8,.69+i*0+0,.005)).slice(0,1).concat([B(.045,.045,.04,1.28,1.86,.69,.005),B(.045,.045,.04,1.28,1.74,.69,.005)]));
wipe('drier');put('drier',A.al,[L([[0,-.11],[.03,-.11],[.042,-.095],[.042,.08],[.03,.095],[.02,.1],[.02,.115]],'y',3.42,1.16,-.72,24),B(.06,.03,.05,3.42,1.275,-.72,.008)]);put('drier',A.mach,[C(.009,.05,'x',3.46,1.275,-.71),C(.009,.05,'-x',3.38,1.275,-.73)]);
/* honeycomb face you see when a filter is looked at from the end */
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#8f7f68';g.fillRect(0,0,256,256);for(let i=0;i<32;i++)for(let j=0;j<32;j++){g.fillStyle=(i+j)%2?'#1d1a16':'#a89879';g.fillRect(i*8+1.5,j*8+1.5,5,5);}
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;const cer=mm('#C9BDA8',.95,0,0);cer.map=t;[['dpf',-.575,-1],['dpf',.1,1],['scr',-1.575,-1],['scr',-.875,1]].forEach(([id,x,d])=>add(id,new THREE.CircleGeometry(.262,48),cer,[x,.95,.95],[0,d*PI/2,0]));}
/* headlamps: chrome bowl, projector lens, clear cover, amber strip */
[-1,1].forEach(s=>{const base=[3.8,1.14,s*.83];const G=(id,m,l)=>{const g=J(l);g.applyMatrix4(new THREE.Matrix4().makeRotationY(s*.22));g.translate(...base);return add(id,g,m);};
 PARTS.lights.meshes.filter(o=>o.userData.lamp==='head'&&Math.sign(o.position.z)===s).forEach(o=>{o.geometry=at(rb(.135,.225,.45,.05,4),0,0,0);o.material=A.glass.clone();o.material.opacity=.32;o.material.userData={base:.32};o.userData.lamp=null;});
 PARTS.lights.meshes.filter(o=>o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radiusTop===.055&&Math.sign(o.position.z)===s).forEach(o=>{o.visible=false;o.scale.setScalar(.001);});
 G('lights',A.blk,[B(.06,.23,.455,-.045,0,0,.04)]);
 [-.1,.1].forEach((d,i)=>{G('lights',A.mach,[L([[.03,-.03],[.06,-.01],[.078,.03],[.082,.034],[.078,.036]],'x',0,.02,d,32)]);const bulb=G('lights',i===(s<0?0:1)?M.lens:M.lens,[S(.042,.012,.02,d,[.7,1,1])]);bulb.userData.lamp='head';});
 G('lights',A.amber||M.amber,[B(.02,.018,.36,.04,-.082,0,.006)]).userData.lamp=s<0?'turnL':'turnR';});
wipe('bumper');{const o=[[-.17,-.17],[.06,-.17],[.1,-.13],[.115,-.03],[.115,.06],[.09,.13],[.05,.17],[-.17,.17],[-.17,.155],[.04,.155],[.075,.12],[.1,.055],[.1,-.03],[.085,-.12],[.05,-.155],[-.17,-.155]];
 put('bumper',M.chrome,[at(X(o,1.7,0),3.87,.82,0)]);[-1,1].forEach(s=>put('bumper',M.chrome,[at(X(o,.62,0),3.724,.82,s*1.112,0,-s*.5,0)]));
 put('bumper',A.pl,[B(.16,.09,1.7,3.84,.6,0,.02),...[-1,1].map(s=>L([[.05,0],[.062,.006],[.062,.014],[.05,.016]],'x',3.975,.8,s*.72,28)),B(.012,.1,.34,3.984,.82,0,.006)]);put('bumper',A.bolt,[-.6,-.35,.35,.6].map(z=>hex(.012,'x',3.985,.92,z)));put('bumper',A.frame,[-1,1].map(s=>B(.35,.1,.06,3.68,.95,s*.43,.008)));}
/* ================= sensors: hex body, plug and wire ================= */
Object.keys(PARTS).filter(k=>PARTS[k].s==='sens'&&!['s_radar','s_cam'].includes(k)).forEach(id=>{const at0=PARTS[id].meshes.filter(o=>o.geometry.type==='CylinderGeometry').map(o=>o.position.clone());wipe(id);const teal=mm('#17A596',.4,.1);
 at0.forEach(p=>{const nox=id==='s_nox';put(id,A.mach,[C(.009,.02,'y',p.x,p.y-.028,p.z),hex(.016,'y',p.x,p.y-.012,p.z,.014)]);put(id,teal,[L([[.013,0],[.015,.004],[.015,.03],[.012,.034]],'y',p.x,p.y-.005,p.z,18),B(.026,.026,.022,p.x,p.y+.036,p.z,.004)]);put(id,A.pl,[T([[p.x,p.y+.045,p.z],[p.x-.01,p.y+.08,p.z*.98],[p.x-.06,p.y+.1,p.z*.95]],.0055,6)]);if(nox)put(id,A.pl,[B(.07,.03,.06,p.x-.1,p.y+.1,p.z*.95,.006)]);});});
/* ================= cutaway gears with real teeth ================= */
const bevel=(n,r0,r1,w,ax,hub)=>J([L([[hub,-w/2],[r0*.93,-w/2],[r1*.93,w/2],[hub,w/2]],ax,0,0,0,36),...Array.from({length:n},(_,i)=>{const a=i/n*2*PI,tw=Math.min(.95*PI*r0/n,.02);const g=new THREE.BufferGeometry();const p=(r,q,t)=>[r*Math.cos(q),t,r*Math.sin(q)];const da=tw/r0*.95,db=da*.45,v=[p(r0*.9,a-da,-w/2),p(r0*.9,a+da,-w/2),p(r0*1.05,a+db,-w/2),p(r0*1.05,a-db,-w/2),p(r1*.9,a-da,w/2),p(r1*.9,a+da,w/2),p(r1*1.05,a+db,w/2),p(r1*1.05,a-db,w/2)];const f=[[0,1,2,0,2,3],[5,4,7,5,7,6],[3,2,6,3,6,7],[1,5,6,1,6,2],[4,0,3,4,3,7]].flat();g.setAttribute('position',new THREE.Float32BufferAttribute(f.flatMap(k=>v[k]),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(f.length*2).fill(0),2));g.computeVertexNormals();return at(g,0,0,0,...ROT[ax]);})]);
if(DF){wipe('df_ring');put('df_ring',A.gear,[at(bevel(38,.172,.15,.032,'z',.1),0,0,.1)],DF.ring);put('df_ring',A.bolt,[ringB(10,.118,'-z',0,0,.078,.007)],DF.ring);
 PARTS.df_spider.meshes.filter(o=>o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radialSegments===16).forEach(o=>{const up=o.parent.position.y>0;o.geometry=bevel(12,up?.038:.022,up?.022:.038,.032,'y',.011);o.material=A.cu.clone();o.material.userData={base:1,grain:.12};});
 PARTS.df_side.meshes.filter(o=>o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radialSegments===20&&o.geometry.parameters.radiusTop===.05).forEach(o=>{const neg=o.position.z<0;o.rotation.set(0,0,0);o.geometry=bevel(18,neg?.036:.054,neg?.054:.036,.032,'z',.016);o.material=A.gear.clone();o.material.userData={base:1};});
 PARTS.df_pinion.meshes.filter(o=>o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radiusTop===.045).forEach(o=>{o.rotation.set(0,0,0);o.geometry=bevel(11,.05,.03,.075,'-x',.016);o.geometry.rotateY(0);o.material=A.gear.clone();o.material.userData={base:1};});
 put('df_pinion',A.mach,[C(.034,.028,'x',.09,0,0),C(.034,.028,'x',.17,0,0)],DF.pin);}
/* S-cam with a real S head, drum with ribs, vented rotor */
if(BK){const S1=[];for(let i=0;i<=16;i++){const t=i/16*PI,r=.016+.028*(i/16);S1.push([r*Math.cos(t-PI/2+.2),r*Math.sin(t-PI/2+.2)]);}const S2=S1.map(p=>[-p[0],-p[1]]);BK.cam.geometry=at(X(S1.concat(S2),.05,.003));BK.cam.material=A.mach.clone();BK.cam.material.userData={base:1};
 put('bk_slack',A.fe,[at(X([...circ(.04,12,PI*.95,PI*2.05),[.024,.14],...circ(.022,8,0,PI,0,.15),[-.024,.14]],.03,.005))],BK.slack);PARTS.bk_slack.meshes.filter(o=>/RoundedBox/.test(o.geometry.type)||(o.geometry.parameters&&o.geometry.parameters.radiusTop===.04)).forEach(o=>{o.visible=false;o.geometry=new THREE.BufferGeometry();o.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,0,0,0,0],3));o.geometry.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));});
 put('bk_slack',A.zn,[hex(.017,'x',.052,.02,0,.022),C(.02,.045,'z',0,0,0),L([[.012,0],[.016,.02],[.012,.05]],'y',-.03,.05,.022,12)],BK.slack);}
if(DK){wipe('dk_rotor');put('dk_rotor',A.mach,[...[-1,1].map(s=>L([[.105,s*.013],[.22,s*.013],[.22,s*.022],[.105,s*.022],[.105,s*.013]],'z',0,0,0,72))],DK.rot);put('dk_rotor',A.rust,[...Array.from({length:36},(_,i)=>{const a=i/36*2*PI;return at(rb(.1,.006,.026,.002),.163*Math.cos(a),.163*Math.sin(a),0,0,0,a);}),L([[.11,.02],[.1,-.02],[.09,-.08],[.075,-.095],[.05,-.095]],'z',0,0,0,40)],DK.rot);put('dk_rotor',A.bolt,[ringB(10,.066,'-z',0,0,-.098,.007)],DK.rot);
 wipe('dk_caliper',o=>o.geometry.parameters&&o.geometry.parameters.radiusTop===.01);const cal=mm('#7F8B97',.55,.5,.5,{transparent:true,opacity:.6});
 put('dk_caliper',cal,[B(.2,.036,.18,0,.262,.01,.014),B(.18,.11,.028,0,.18,-.07,.012),B(.21,.15,.066,0,.19,.092,.018),B(.05,.04,.18,-.06,.285,.01,.012),B(.05,.04,.18,.06,.285,.01,.012)],DK.cal);put('dk_caliper',A.rub,[-1,1].map(s=>L([[.013,0],[.018,.008],[.013,.016],[.018,.024],[.013,.032]],'z',s*.085,.235,-.05,16)),DK.cal);put('dk_caliper',A.bolt,[-.08,-.04,.04,.08].map(x=>hex(.008,'z',x,.25,.128)),DK.cal);}
};
