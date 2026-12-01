(()=>{'use strict';
const T=window.THREE,canvas=document.querySelector('#scene'),slider=document.querySelector('#scrub'),out=document.querySelector('#pct'),hero=document.querySelector('.hero'),journey=document.querySelector('#journey'),mode=document.querySelector('#mode'),fail=document.querySelector('#failure'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!T){fail.textContent='Three.js runtime missing. Open this from the complete GitHub branch archive.';mode.textContent='Unavailable';return}
let renderer;try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){fail.textContent='WebGL is not available on this device.';mode.textContent='Unavailable';return}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;renderer.physicallyCorrectLights=true;renderer.setClearColor(0xf7e6d6,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,150),root=new T.Group();scene.add(root);
const col=s=>new T.Color(s).convertSRGBToLinear(),V=(x,y,z)=>new T.Vector3(x,y,z),clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)};
scene.add(new T.HemisphereLight(0xffe9d2,0x9b8270,1.35));
const sun=new T.DirectionalLight(0xffc38e,3.4);sun.position.set(15,9,-7);sun.target.position.set(0,4,0);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:17,bottom:-17,near:.5,far:65});sun.shadow.normalBias=.025;
const fill=new T.DirectionalLight(0xffeee1,.85);fill.position.set(-10,8,16);scene.add(fill);
const sky=document.createElement('canvas');sky.width=512;sky.height=256;const ctx=sky.getContext('2d');let skygrad=ctx.createLinearGradient(0,0,0,256);skygrad.addColorStop(0,'#c3c4cf');skygrad.addColorStop(.48,'#ffe4c8');skygrad.addColorStop(.53,'#bb8d6b');skygrad.addColorStop(1,'#4b4341');ctx.fillStyle=skygrad;ctx.fillRect(0,0,512,256);let sunG=ctx.createRadialGradient(380,122,3,380,122,64);sunG.addColorStop(0,'#fff8d9');sunG.addColorStop(.15,'#ffdd9e');sunG.addColorStop(1,'rgba(255,180,110,0)');ctx.fillStyle=sunG;ctx.fillRect(0,0,512,256);const skytex=new T.CanvasTexture(sky);skytex.encoding=T.sRGBEncoding;const pmrem=new T.PMREMGenerator(renderer),environment=pmrem.fromEquirectangular(skytex);scene.environment=environment.texture;skytex.dispose();pmrem.dispose();
const palette={steel:['#414b46',.43,.68],edge:['#77827a',.35,.75],brace:['#303735',.52,.65],dark:['#25292a',.6,.45],road:['#625954',.93,.02],stone:['#a99989',.82,.02],stone2:['#bfb2a1',.77,.02],joint:['#75675d',.91,.01],warm:['#ffca87',.38,.10],orange:['#ff5a1f',.39,.2],ivory:['#d9c7b3',.56,.16],glass:['#cdb499',.26,.52],far:['#a69b93',.87,.04]};
let seed=712;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const parts=[],pixel=[];const qid=new T.Quaternion(),axis=V(0,1,0);
function add(x,y,z,w,h,d,mat,phase,quat=qid){parts.push({p:V(x,y,z),s:V(w,h,d),q:quat.clone(),mat,phase});}
function rod(a,b,w,d,mat,phase){const D=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(axis,D.clone().normalize()),p=a.clone().add(b).multiplyScalar(.5);add(p.x,p.y,p.z,w,D.length(),d,mat,phase,q)}
const A=12.8,deck=4.2,Z=1.92,panels=32;
function arch(x,z,inner=0){return V(x,1.13+10.2*Math.pow(Math.max(0,1-(x/A)**2),.76)-inner,z)}
function phase(x){return .16+.59*(A-x)/(2*A)}
// Twin lattice steel arch ribs with two continuous chords, web diagonals and riveted nodes.
for(const z of [-Z,Z]){
 for(let i=0;i<panels;i++){const x0=-A+2*A*i/panels,x1=-A+2*A*(i+1)/panels,xm=(x0+x1)/2,t=phase(xm);
 const u=arch(x0,z),v=arch(x1,z),l=arch(x0,z,.86),r=arch(x1,z,.86);
 rod(u,v,.24,.32,'steel',t);rod(u.clone().add(V(0,.10,0)),v.clone().add(V(0,.10,0)),.32,.39,'edge',t+.015);
 rod(l,r,.21,.30,'steel',t+.025);rod(u,l,.12,.18,'brace',t+.035);
 rod(i%2?u:l,i%2?r:v,.12,.18,'brace',t+.025);
 // gusset plates and raised rivet bosses
 for(const p of [u,l]){add(p.x,p.y,z,.26,.22,.39,'steel',t+.04);for(const dx of [-.073,.073])add(p.x+dx,p.y+.035,z+(z>0?.208:-.208),.045,.045,.028,'edge',t+.045);}
 if(i%2===0){let x=x0,top=arch(x,z,.86);if(top.y>deck+.32){rod(V(x,deck+.05,z),top,.065,.085,'dark',t+.065);rod(V(x,deck-.18,z),V(x,deck+.16,z),.15,.16,'steel',t+.02);}}
 }
}
// Inter-rib crossbracing and overhead lateral bracing.
for(let i=1;i<panels;i++){let x=-A+2*A*i/panels,t=phase(x);let a=arch(x,-Z,.34),b=arch(x,Z,.34);rod(a,b,.12,.16,'brace',t+.05);
 if(i<panels-1){let nx=x+2*A/panels;rod(a,arch(nx,Z,.34),.085,.10,'brace',t+.065);if(i%2===0)rod(b,arch(nx,-Z,.34),.085,.10,'brace',t+.065);}
}
// Deck, longitudinal plate girders, floor beams, bracing and parapets.
for(let i=0;i<40;i++){let x=-14.3+(i+.5)*28.6/40,t=phase(x);add(x,deck-.18,0,.715,.23,4.28,'road',t-.035);
 for(const z of [-2.07,2.07]){add(x,deck-.47,z,.715,.44,.19,'steel',t-.015);add(x,deck-.68,z,.715,.11,.28,'edge',t);add(x,deck+.02,z,.715,.12,.25,'stone2',t+.03);add(x,deck+.68,z,.715,.075,.075,'brace',t+.06);add(x,deck+.25,z,.715,.06,.06,'brace',t+.06);add(x,deck+.36,z,.048,.69,.048,'brace',t+.06);}
 rod(V(x,deck-.55,-2.15),V(x,deck-.55,2.15),.12,.16,'brace',t+.03);
 if(i%2===0){for(const z of [-1.35,1.35])add(x,deck-.77,z,1.42,.12,.15,'brace',t+.04);}
 if(i%5===0){for(const z of [-1.93,1.93]){rod(V(x,deck+.07,z),V(x,deck+1.7,z),.055,.065,'dark',t+.08);rod(V(x,deck+1.68,z),V(x+.23,deck+1.82,z),.042,.048,'dark',t+.08);add(x+.23,deck+1.86,z,.15,.18,.15,'warm',t+.085);add(x+.23,deck+1.97,z,.21,.045,.21,'dark',t+.085);}}
}
// Arch springings, bearings and Tyne Bridge's stone approach towers: coursed ashlar, pilasters, cornices, recessed openings.
for(const side of [-1,1]){
 const x=side*13.5,t=side===1?.12:.65;
 add(x,.58,0,3.15,1.16,5.25,'joint',t);
 for(const z of [-Z,Z]){add(side*12.65,1.04,z,1.15,1.7,1.09,'steel',t+.05);rod(V(side*12.65,1.8,z),V(side*11.4,deck-.7,z),.31,.39,'steel',t+.08)}
 for(const z of [-2.6,2.6]){
 const W=2.05,D=1.95,H=7.35;
 add(x,H/2,z,W-.16,H,D-.16,'joint',t);
 for(let j=0;j<18;j++){let y=.26+j*.389;if(y>H-.1)break;
 for(let k=0;k<4;k++){let xx=x-W/2+.265+k*.51,zz=z-D/2+.25+k*.48;let mat=(j+k)%5===0?'stone2':'stone';add(xx,y,z+D/2,.49,.37,.12,mat,t+.06+j*.003);add(xx,y,z-D/2,.49,.37,.12,mat,t+.06+j*.003);add(x+W/2,y,zz,.12,.37,.46,mat,t+.06+j*.003);add(x-W/2,y,zz,.12,.37,.46,mat,t+.06+j*.003);}
 }
 for(const dx of [-.83,.83])for(const dz of [-.81,.81])add(x+dx,4.05,z+dz,.29,6.1,.29,'stone2',t+.1);
 for(const y of [1.15,6.75,7.24,7.55])add(x,y,z,W+.25,.15,D+.25,'stone2',t+.12);
 add(x,7.65,z,W+.04,.15,D+.04,'stone',t+.13);
 for(const dx of [-.42,.42]){add(x+dx,5.88,z+D/2+.07,.30,1.14,.025,'dark',t+.13);add(x+dx,6.49,z+D/2+.085,.41,.11,.08,'stone2',t+.13);}
 }
}
// Distant riverside architecture, clearly background silhouettes not asserted replicas.
for(let i=0;i<34;i++){let x=-27+i*1.65,w=1.4+rand()*.65,h=.65+rand()*2.4,z=-11-rand()*2;add(x,h/2,z,w,h,1.9,'far',0);add(x,h+.07,z,w+.12,.14,1.98,'stone2',0);if(i%4===0)add(x,h+.35,z,w*.48,.52,1.05,'far',0);
 for(let j=0;j<Math.floor(h/.45);j++)for(let k=0;k<3;k++)if(rand()>.25)add(x-w*.32+k*w*.32,.25+j*.45,z+1,.10,.17,.035,'warm',0);}
add(0,.16,-11.3,58,.38,3.8,'stone',0);
// Small distant arch echoes the Quayside skyline, not a precise Millennium Bridge model.
for(let i=0;i<24;i++){let x0=3+i*.37,x1=x0+.37;let y=x=>.45+2.35*Math.sqrt(Math.max(0,1-((x-7.44)/4.44)**2));rod(V(x0,y(x0),-7.5),V(x1,y(x1),-7.5),.055,.065,'stone2',0);}
rod(V(3,.43,-7.5),V(11.88,.43,-7.5),.08,.25,'stone2',0);
// Sparse real 3D cubes cluster at construction front. Each moves towards an authored bridge module.
for(let i=0;i<125;i++){let t=i/124,x=-13.5+t*14.2,arc=arch(x<-A?-A:x,Z),y=rand()<.5?deck+(rand()-.5)*2:arc.y+(rand()-.5)*1.3,z=Z+(rand()-.5)*2.0,s=.11+rand()*.27;pixel.push({x,y,z,s,mat:i%7===0?'orange':i%3===0?'steel':'ivory',phase:phase(x),dx:-1.5-rand()*4,dy:(rand()-.5)*3.6,dz:1+rand()*3});}
const cube=new T.BoxGeometry(1,1,1),sets=[],dummy=new T.Object3D();
function matFor(k,mirror=false){let [c,r,m]=palette[k];return new T.MeshStandardMaterial({color:col(c),roughness:r,metalness:m,envMapIntensity:k==='steel'||k==='edge'?.85:.35,emissive:k==='warm'?col('#ff983e'):0,emissiveIntensity:k==='warm'?1.35:0,transparent:mirror,opacity:mirror?.28:1,depthWrite:!mirror});}
for(const k of Object.keys(palette)){
 const list=parts.filter(b=>b.mat===k),px=pixel.filter(b=>b.mat===k);if(!list.length&&!px.length)continue;
 const mesh=new T.InstancedMesh(cube,matFor(k),list.length+px.length);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;root.add(mesh);
 const reflected=new T.InstancedMesh(cube,matFor(k,true),list.length+px.length);reflected.instanceMatrix.setUsage(T.DynamicDrawUsage);reflected.frustumCulled=false;reflected.renderOrder=1;root.add(reflected);sets.push({mesh,reflected,list,px});
}
// Water: transparent surface over mirrored geometry, layered directional ripples and a warm horizon.
const water=new T.Mesh(new T.PlaneGeometry(100,74,1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying vec3 wp;void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec3 wp;void main(){float z=wp.z;float a=sin(z*13.+sin(wp.x*1.8)*1.5);float b=sin(z*29.+wp.x*.9);float r=pow(max(0.,a*.65+b*.35),7.);float horizon=smoothstep(-17.,19.,z);vec3 c=mix(vec3(.67,.47,.36),vec3(.91,.76,.62),horizon);float gleam=exp(-abs(wp.x-9.)*.38)*r;gl_FragColor=vec4(c+vec3(.20,.16,.09)*r+vec3(.16,.09,.035)*gleam,.49+.23*r); }'}));water.rotation.x=-Math.PI/2;water.position.y=.025;water.renderOrder=2;scene.add(water);
const flip=new T.Matrix4().makeScale(1,-1,1),mir=new T.Matrix4();
let progress=.64,manual=false,raf=0;
function update(t){progress=clamp(t);slider.value=Math.round(progress*100);out.value=String(Math.round(progress*100)).padStart(2,'0')+'%';
 for(const {mesh,reflected,list,px} of sets){
  list.forEach((b,i)=>{let f=b.phase<=0?1:ease((progress-b.phase)/.15);dummy.position.copy(b.p);dummy.scale.copy(b.s).multiplyScalar(Math.max(.0001,f));dummy.quaternion.copy(b.q);if(f<1&&b.phase>0){dummy.position.x-=.38*(1-f);dummy.position.y+=.5*(1-f);}dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mir.multiplyMatrices(flip,dummy.matrix); // negative determinant is unsupported by instancing: use reflected position and normal orientation instead.
   dummy.position.y=-dummy.position.y;dummy.quaternion.set(-b.q.x,b.q.y,-b.q.z,b.q.w);dummy.updateMatrix();reflected.setMatrixAt(i,dummy.matrix);
  });
  px.forEach((b,j)=>{let i=list.length+j,k=ease((progress-b.phase+.14)/.24),vis=(1-k)*(progress>.04?1:.7);dummy.position.set(b.x+b.dx*(1-k),Math.max(.11,b.y+b.dy*(1-k)),b.z+b.dz*(1-k));dummy.rotation.set(.25*(1-k),.4*(1-k),.18*(1-k));dummy.scale.setScalar(Math.max(.0001,b.s*vis));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);dummy.position.y=-dummy.position.y;dummy.updateMatrix();reflected.setMatrixAt(i,dummy.matrix);});
  mesh.instanceMatrix.needsUpdate=true;reflected.instanceMatrix.needsUpdate=true;
 }
 renderer.render(scene,camera);
}
function resize(){let w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;const mobile=w<760;camera.fov=mobile?49:38;
 if(mobile){camera.position.set(-16,6,38);camera.lookAt(0,8.2,0);}else{camera.position.set(-15,5.4,34);camera.lookAt(-5.6,5.15,0);}camera.updateProjectionMatrix();update(progress);}
let scrollRaf=0;addEventListener('scroll',()=>{if(manual||reduced.matches||scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{scrollRaf=0;let r=journey.getBoundingClientRect();update(.64+.36*clamp(-r.top/Math.max(1,journey.offsetHeight-innerHeight)));})},{passive:true});
slider.addEventListener('input',()=>{manual=true;cancelAnimationFrame(raf);update(Number(slider.value)/100);});addEventListener('wheel',()=>{manual=false;cancelAnimationFrame(raf)},{passive:true});addEventListener('touchstart',e=>{if(e.target!==slider){manual=false;cancelAnimationFrame(raf)}},{passive:true});
document.querySelector('#play').addEventListener('click',()=>{manual=true;cancelAnimationFrame(raf);if(reduced.matches){update(1);return}const start=performance.now();function tick(now){let p=clamp((now-start)/4600);update(p);if(p<1)raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);mode.textContent='WebGL context lost';fail.textContent='Reload to restore the bridge.'},{once:true});
new ResizeObserver(resize).observe(hero);resize();update(reduced.matches?1:.64);mode.textContent='Live Three.js · procedural study';window.__bridgeStudy={parts:parts.length,pixels:pixel.length,setProgress:update};
})();