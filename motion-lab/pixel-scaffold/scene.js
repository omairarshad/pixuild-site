/* Pixel Scaffold: one persistent scene, deterministic scroll, no external assets.
   Three.js r128 is pinned locally. Canvas 2D fallback uses same geometry ledger. */
(()=>{'use strict';
const canvas=document.getElementById('draft'),gl=document.getElementById('gl'),visual=document.getElementById('visual'),section=document.getElementById('journey'),scrub=document.getElementById('scrub'),percent=document.getElementById('percent'),engine=document.getElementById('engine'),status=document.getElementById('status');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const C={stone:'#ded4c7',ivory:'#eee6d9',edge:'#bcb1a3',ink:'#292722',glass:'#483b30',bronze:'#8e694b',orange:'#ff5a1f',metal:'#817568',glow:'#ffb66b',floor:'#d0c5b6'};
let seed=624;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const blocks=[];function box(x,y,z,w,h,d,c,start=0,end=.001,offset=[0,0,0],angle=0){blocks.push({x,y,z,w,h,d,c,start,end,offset,angle});}
function panel(x,y,z,w,h,d,c,delay){box(x,y,z,w,h,d,c,delay,delay+.29,[(rand()-.65)*5,1.5+rand()*4,2+rand()*4])}
function bar(a,b,th,c,delay){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];let l=Math.hypot(dx,dy,dz);let o={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,z:(a[2]+b[2])/2,w:th,h:l,d:th,c,start:delay,end:delay+.23,offset:[0,-l*.34,0],direction:[dx/l,dy/l,dz/l]};blocks.push(o)}
// Plinth, then stepped volumes. Front is positive Z; right elevation is positive X.
box(0,-.13,0,10.1,.26,6.6,C.floor);
box(0,.14,0,9.8,.2,6.1,C.ivory);
for(let i=0;i<3;i++)box(-.2,.06+i*.085,3.22-i*.14,5.6,.1,.55,C.edge);
const floors=[{y:0,x0:-4.4,x1:4.4,z0:-2.5,z1:2.5},{y:2.6,x0:-3.4,x1:4.4,z0:-2.5,z1:2.5},{y:5.2,x0:-1.5,x1:4.4,z0:-2.5,z1:2.5}];
for(let k=0;k<floors.length;k++){
 const f=floors[k],y=f.y,l=f.x1-f.x0,mid=(f.x0+f.x1)/2,delay=.08+k*.12;
 box(mid,y+.24,0,l,.32,5.03,C.ivory,delay,delay+.2,[0,2,0]);
 box(mid,y+2.58,0,l+.08,.29,5.12,k===2?C.ink:C.ivory,delay+.12,delay+.33,[0,3,0]);
 // recessed floor/ceiling glow, dark glazing, bronze window frames and mullions
 box(mid,y+1.47,2.02,l-.25,2.12,.10,C.glass,delay+.17,delay+.37,[0,.4,2]);
 box(4.00,y+1.47,0,.11,2.12,4.1,C.glass,delay+.17,delay+.37,[2,.6,0]);
 box(mid,y+2.36,2.10,l-.3,.045,.09,C.glow,delay+.25,delay+.48,[0,.5,1]);
 box(4.05,y+2.36,0,.08,.045,4.02,C.glow,delay+.25,delay+.48,[1,.5,0]);
 for(let x=f.x0+.24;x<f.x1-.09;x+=.95)box(x,y+1.49,2.12,.055,2.08,.09,C.ink,delay+.15,delay+.38,[0,1,1]);
 for(let z=-2.15;z<2.2;z+=.96)box(4.11,y+1.49,z,.09,2.08,.055,C.ink,delay+.15,delay+.38,[1,1,0]);
 // front fascia and authored opaque panel clusters, leaving glazed openings
 for(let x=f.x0+.48,n=0;x<f.x1-.11;x+=.94,n++){
  const col=(k===2&&n===2)||(k===1&&n===0)?C.orange:(n===1&&k===2?C.ink:C.stone);
  panel(x,y+2.28,2.53,.90,.48,.18,col,.28+k*.10+(n%3)*.035);
  if((k===0&&n<3)||(k===1&&n<2)||(k===2&&n>=3)){
   for(let j=0;j<2;j++)panel(x,y+.79+j*.91,2.53,.90,.88,.18,(n===0&&j===1)?C.orange:C.ivory,.31+k*.1+(n%3)*.04+j*.025);
  }
 }
 // Side elevation: light stone tile bands and dark glass between them.
 for(let z=-2.08,n=0;z<2.42;z+=.94,n++){
  panel(4.42,y+2.28,z,.18,.48,.90,k===2&&n===1?C.orange:C.stone,.31+k*.1+n*.025);
  if(n===0||n===4||(k===2&&n===1))for(let j=0;j<2;j++)panel(4.42,y+.79+j*.91,z,.18,.88,.90,k===2&&n===1&&j===1?C.ink:C.ivory,.37+k*.1+n*.025+j*.02);
 }
 // Solid rear and left structure, visible through the scaffold.
 box(mid,y+1.45,-2.43,l-.1,2.1,.22,C.stone,delay+.05,delay+.28,[0,2,-2]);
 box(f.x0+.13,y+1.45,0,.22,2.1,4.7,C.edge,delay+.07,delay+.30,[-2,1,0]);
}
for(let x=-.95,n=0;x<4.35;x+=.94,n++)for(let z=-2.02;z<2.5;z+=.94)panel(x,8.02,z,.90,.25,.90,(n===1&&z>0)?C.orange:C.ink,.52+n*.025);
// Exposed steel skeleton on the left: thin posts, horizontal ledgers, diagonal braces.
const xs=[-4.75,-3.65,-2.55,-1.45,-.35],zs=[2.91,-2.82],ys=[.28,1.63,2.98,4.33,5.68,7.03,8.38];
for(let i=0;i<xs.length;i++)for(let z of zs){
 const top=ys[ys.length-1]-(i===0?1.35:0);
 bar([xs[i],.2,z],[xs[i],top+.38,z],.044,C.metal,.06+i*.025);
 for(let j=0;j<ys.length&&ys[j]<=top;j++){
 const y=ys[j];box(xs[i],y,z,.115,.115,.115,C.ink,.12+j*.035,.32+j*.035,[0,.2,0]);
 if(i<xs.length-1)bar([xs[i],y,z],[xs[i+1],y,z],.034,C.metal,.1+j*.04);
 if(i<xs.length-1&&j<5&&(i+j)%3===0)bar([xs[i],y,z],[xs[i+1],y+1.35,z],.025,C.metal,.18+j*.04);
 }
}
for(let x of xs)for(let y of [1.63,4.33,7.03])bar([x,y,zs[0]],[x,y,zs[1]],.032,C.metal,.18+y*.02);
// Architectural pixels suspended around the construction edge; sparse and purposeful.
for(let i=0;i<17;i++){let x=-5.7+rand()*5,y=.65+rand()*8,z=2.75+rand()*1.1,s=.13+rand()*.37;box(x,y,z,s,s,.09,i%4===0?C.orange:i%3===0?C.ink:C.stone,.02+i*.012,.25+i*.018,[-2-rand()*3,rand()*3,1]);blocks[blocks.length-1].floating=true;}
const V=(x,y,z)=>[x,y,z],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
const view=unit([.79,.47,1]),right=unit(cross([0,1,0],view)),up=cross(view,right),target=[0,3.95,0];let width=0,height=0,p=0,web=null,frame=0;
function state(b,t){const q=smooth((t-b.start)/(b.end-b.start));return {x:b.x+b.offset[0]*(1-q),y:b.y+b.offset[1]*(1-q),z:b.z+b.offset[2]*(1-q),scale:b.start===0||b.floating?1:mix(.045,1,q),q}}
function basis(b){if(!b.direction)return [[1,0,0],[0,1,0],[0,0,1]];const y=b.direction,x=unit(cross(Math.abs(y[2])>.9?[1,0,0]:[0,0,1],y));return [x,y,cross(x,y)]}
function project(a){let v=a.map((n,i)=>n-target[i]),s=Math.min(width/14.9,height/11.2);return [width*.51+dot(v,right)*s,height*.51-dot(v,up)*s,dot(v,view)]}
function shade(hex,f){let n=parseInt(hex.slice(1),16);return 'rgb('+[n>>16,(n>>8)&255,n&255].map(x=>Math.min(255,Math.round(x*f))).join(',')+')'}
const faces=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]], normals=[[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]];
function fallback(t){let ctx=canvas.getContext('2d');if(!ctx)return;let dpr=Math.min(devicePixelRatio||1,1.7);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
let grad=ctx.createRadialGradient(width*.54,height*.62,0,width*.54,height*.62,width*.48);grad.addColorStop(0,'#e9dfd0');grad.addColorStop(1,'#f7f3eb');ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);
function path(pts){ctx.beginPath();pts.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath()}
ctx.strokeStyle='#d9cdbb';ctx.lineWidth=.65;for(let i=-9;i<=9;i++){for(let [a,b] of [[[i,-.28,-7],[i,-.28,7]],[[-9,-.28,i],[9,-.28,i]]]){let aa=project(a),bb=project(b);ctx.beginPath();ctx.moveTo(...aa.slice(0,2));ctx.lineTo(...bb.slice(0,2));ctx.stroke()}}
ctx.globalAlpha=.12;ctx.fillStyle='#6e5e4d';path([[-4.9,-.27,-2.8],[5.1,-.27,-2.8],[7.6,-.27,3.8],[-2.4,-.27,3.8]].map(project));ctx.fill();ctx.globalAlpha=1;
let polys=[];for(const b of blocks){let q=state(b,t);if(q.scale<.09)continue;let bas=basis(b),pts=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(a=>{let xyz=[q.x,q.y,q.z];for(let j=0;j<3;j++)for(let k=0;k<3;k++)xyz[k]+=bas[j][k]*a[j]*[b.w,b.h,b.d][j]*.5*q.scale;return project(xyz)});faces.forEach((ids,i)=>{let n=[0,0,0];for(let j=0;j<3;j++)for(let k=0;k<3;k++)n[k]+=bas[j][k]*normals[i][j];if(dot(n,view)<=0)return;let pp=ids.map(j=>pts[j]);let dep=pp.reduce((s,v)=>s+v[2],0)/4;let l=b.c===C.glow?1.15:.75+.31*Math.max(0,dot(n,unit([-3,7,5])));polys.push({pp,dep,c:shade(b.c,l)})})}polys.sort((a,b)=>a.dep-b.dep);for(let f of polys){path(f.pp);ctx.fillStyle=f.c;ctx.fill();ctx.strokeStyle='rgba(70,50,30,.10)';ctx.lineWidth=.35;ctx.stroke()}}
function resize(){width=visual.clientWidth;height=visual.clientHeight;let dpr=Math.min(devicePixelRatio||1,1.7);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));if(web)web.resize();render(p)}
function render(t){p=clamp(t);scrub.value=Math.round(p*100);percent.value=String(Math.round(p*100)).padStart(2,'0')+'%';document.querySelectorAll('.step').forEach((e,i)=>e.classList.toggle('active',i===(p<.34?0:p<.67?1:2)));if(web)web.render(p);else fallback(p)}
function startThree(){const T=window.THREE;if(!T)return;try{let renderer=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.outputEncoding=T.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.setClearColor(0xf7f3eb);
let scene=new T.Scene(),camera=new T.OrthographicCamera(-7,7,6,-6,.1,100);camera.position.set(15.8,13.35,20);camera.lookAt(...target);scene.add(new T.HemisphereLight(0xfff6e8,0xb6a99a,1.25));let key=new T.DirectionalLight(0xffe5c6,2.0);key.position.set(-8,15,9);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-12,right:12,top:13,bottom:-13,near:.1,far:45});key.shadow.bias=-.0005;scene.add(key);let fill=new T.DirectionalLight(0xd4e1f5,.55);fill.position.set(7,8,-6);scene.add(fill);
let ground=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshStandardMaterial({color:0xf7f3eb,roughness:.92}));ground.rotation.x=-Math.PI/2;ground.position.y=-.28;ground.receiveShadow=true;scene.add(ground);let grid=new T.GridHelper(20,20,0xc9baa7,0xded4c6);grid.position.y=-.273;grid.material.transparent=true;grid.material.opacity=.38;scene.add(grid);
let geometry=new T.BoxGeometry(1,1,1),sets=[];for(let c of new Set(blocks.map(b=>b.c))){let list=blocks.filter(b=>b.c===c);let mat=new T.MeshStandardMaterial({color:c,roughness:c===C.glass?.29:c===C.metal?.47:.8,metalness:c===C.metal?.45:c===C.glass?.25:.03,emissive:c===C.glow?0xff8c32:0x000000,emissiveIntensity:c===C.glow?1.1:0});let mesh=new T.InstancedMesh(geometry,mat,list.length);mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(mesh);sets.push({mesh,list})}
let dummy=new T.Object3D(),axis=new T.Vector3(0,1,0);web={resize(){renderer.setSize(width,height,false);let s=Math.min(width/14.9,height/11.2);camera.left=-width/(2*s);camera.right=width/(2*s);camera.top=height/(2*s);camera.bottom=-height/(2*s);camera.updateProjectionMatrix()},render(t){for(let {mesh,list} of sets){list.forEach((b,i)=>{let q=state(b,t);dummy.position.set(q.x,q.y,q.z);dummy.scale.set(b.w*q.scale,b.h*q.scale,b.d*q.scale);dummy.quaternion.identity();if(b.direction)dummy.quaternion.setFromUnitVectors(axis,new T.Vector3(...b.direction));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});mesh.instanceMatrix.needsUpdate=true}renderer.render(scene,camera)}};web.resize();web.render(p);visual.classList.add('ready');engine.textContent='Live Three.js / WebGL';gl.addEventListener('webglcontextlost',e=>{e.preventDefault();web=null;visual.classList.remove('ready');engine.textContent='Geometry preview / GPU unavailable';fallback(p)},{once:true});}catch(e){web=null;engine.textContent='Geometry preview / WebGL unavailable';status.textContent='WebGL unavailable; same model shown in the canvas fallback.'}}
let manual=false;function readScroll(){if(manual||reduced.matches)return;const r=section.getBoundingClientRect(),range=Math.max(1,section.offsetHeight-innerHeight);render(clamp(-r.top/range))}
let scrollRaf=0;addEventListener('scroll',()=>{if(scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{scrollRaf=0;readScroll()})},{passive:true});scrub.addEventListener('input',()=>{manual=true;cancelAnimationFrame(frame);render(Number(scrub.value)/100)});addEventListener('wheel',()=>{manual=false;cancelAnimationFrame(frame)},{passive:true});addEventListener('touchstart',e=>{if(e.target!==scrub){manual=false;cancelAnimationFrame(frame)}},{passive:true});document.getElementById('play').addEventListener('click',()=>{cancelAnimationFrame(frame);manual=true;if(reduced.matches){render(1);return}let start=performance.now();function run(now){let t=clamp((now-start)/4300);render(t);if(t<1)frame=requestAnimationFrame(run)}frame=requestAnimationFrame(run)});
new ResizeObserver(resize).observe(visual);resize();render(reduced.matches?1:0);engine.textContent='Geometry preview / loading WebGL';let script=document.createElement('script');script.src='./vendor/three.min.js';script.onload=startThree;script.onerror=()=>{engine.textContent='Geometry preview / library unavailable';status.textContent='Offline geometry preview. Use the GitHub version with its bundled Three.js runtime.'};document.head.append(script);
})();