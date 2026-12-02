(()=>{'use strict';
const T=window.THREE,canvas=document.querySelector('#scene'),slider=document.querySelector('#scrub'),out=document.querySelector('#pct'),hero=document.querySelector('.hero'),journey=document.querySelector('#journey'),mode=document.querySelector('#mode'),fail=document.querySelector('#failure'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!T){fail.textContent='Three.js runtime missing. Open this from the complete GitHub branch archive.';mode.textContent='Unavailable';return}
let renderer;try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){fail.textContent='WebGL is not available on this device.';mode.textContent='Unavailable';return}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.physicallyCorrectLights=true;renderer.setClearColor(0xf7e6d6,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,150),root=new T.Group();scene.add(root);
const col=s=>new T.Color(s).convertSRGBToLinear(),V=(x,y,z)=>new T.Vector3(x,y,z),clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)};
scene.fog=new T.FogExp2(0xeec6a5,.0032);scene.fog.color.copy(col('#f4d6bc'));scene.add(new T.HemisphereLight(0xffe8d5,0x65564c,.48));
const sun=new T.DirectionalLight(0xffb16b,4.8);sun.position.set(20,3.8,-5);sun.target.position.set(0,4,0);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:17,bottom:-17,near:.5,far:65});sun.shadow.normalBias=.012;sun.shadow.bias=-.00013;sun.shadow.radius=3;
const fill=new T.DirectionalLight(0xe4e9ff,.72);fill.position.set(-10,8,16);scene.add(fill);
const sky=document.createElement('canvas');sky.width=512;sky.height=256;const ctx=sky.getContext('2d');let skygrad=ctx.createLinearGradient(0,0,0,256);skygrad.addColorStop(0,'#b2bed0');skygrad.addColorStop(.38,'#e5c1a5');skygrad.addColorStop(.48,'#ffe3bc');skygrad.addColorStop(.53,'#9f7965');skygrad.addColorStop(1,'#343438');ctx.fillStyle=skygrad;ctx.fillRect(0,0,512,256);let sunG=ctx.createRadialGradient(380,122,3,380,122,64);sunG.addColorStop(0,'#fff8d9');sunG.addColorStop(.15,'#ffdd9e');sunG.addColorStop(1,'rgba(255,180,110,0)');ctx.fillStyle=sunG;ctx.fillRect(0,0,512,256);const skytex=new T.CanvasTexture(sky);skytex.encoding=T.sRGBEncoding;const pmrem=new T.PMREMGenerator(renderer),environment=pmrem.fromEquirectangular(skytex);scene.environment=environment.texture;skytex.dispose();pmrem.dispose();
const palette={steel:['#252a2b',.45,.42],edge:['#464d50',.29,.63],brace:['#1d2225',.48,.40],dark:['#16191b',.60,.22],road:['#625954',.93,.02],stone:['#8f7d6c',.86,0],stone2:['#b5a18c',.79,0],joint:['#75675d',.91,.01],warm:['#ffca87',.38,.10],orange:['#ff5a1f',.31,.12],ivory:['#d9c7b3',.56,.16],glass:['#8e9a9e',.24,.58],far:['#927f73',.87,.04]};
let seed=712;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const parts=[],pixel=[],lampPositions=[];const qid=new T.Quaternion(),axis=V(0,1,0);
function add(x,y,z,w,h,d,mat,phase,quat=qid){parts.push({p:V(x,y,z),s:V(w,h,d),q:quat.clone(),mat,phase});}
function rod(a,b,w,d,mat,phase){const D=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(axis,D.clone().normalize()),p=a.clone().add(b).multiplyScalar(.5);add(p.x,p.y,p.z,w,D.length(),d,mat,phase,q)}
const A=12.8,deck=4.2,Z=1.92,panels=40;
function arch(x,z,inner=0){return V(x,1.13+10.2*Math.pow(Math.max(0,1-(x/A)**2),.76)-inner,z)}
function phase(x){return .13+.63*clamp((A-x)/(2*A))}
// Twin lattice steel arch ribs with two continuous chords, web diagonals and riveted nodes.
for(const z of [-Z,Z]){
 for(let i=0;i<panels;i++){const x0=-A+2*A*i/panels,x1=-A+2*A*(i+1)/panels,xm=(x0+x1)/2,t=phase(xm);
 const u=arch(x0,z),v=arch(x1,z),l=arch(x0,z,.86),r=arch(x1,z,.86);
 rod(u,v,.29,.40,'steel',t);for(const dy of [-.14,.14])rod(u.clone().add(V(0,dy,0)),v.clone().add(V(0,dy,0)),.064,.52,'edge',t+.015);
 rod(l,r,.25,.36,'steel',t+.025);for(const dy of [-.12,.12])rod(l.clone().add(V(0,dy,0)),r.clone().add(V(0,dy,0)),.052,.46,'edge',t+.028);rod(u,l,.12,.18,'brace',t+.035);
 rod(i%2?u:l,i%2?r:v,.135,.20,'brace',t+.025);if(i%3===0)rod(i%2?l:u,i%2?v:r,.075,.11,'edge',t+.04);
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
 if(i%2===0){for(const z of [-1.35,1.35])add(x,deck-.77,z,1.42,.12,.15,'brace',t+.04);for(const z of [-1.9,1.9]){rod(V(x-.35,deck-.48,z),V(x+.35,deck-.89,z),.095,.12,'brace',t+.06);rod(V(x-.35,deck-.89,z),V(x+.35,deck-.48,z),.075,.095,'edge',t+.06);}}rod(V(x-.34,deck-.73,-2.0),V(x+.34,deck-.73,2.0),.10,.11,'brace',t+.04);
 if(i%5===0){for(const z of [-1.93,1.93]){rod(V(x,deck+.07,z),V(x,deck+1.7,z),.055,.065,'dark',t+.08);rod(V(x,deck+1.68,z),V(x+.23,deck+1.82,z),.042,.048,'dark',t+.08);add(x+.23,deck+1.86,z,.15,.18,.15,'warm',t+.085);lampPositions.push({x:x+.23,y:deck+1.86,z,phase:t+.085});add(x+.23,deck+1.97,z,.21,.045,.21,'dark',t+.085);}}
}
// Arch springings, bearings and Tyne Bridge's stone approach towers: coursed ashlar, pilasters, cornices, recessed openings.
for(const side of [-1,1]){
 const x=side*13.5,t=side===1?.10:.74;
 add(x,.58,0,3.15,1.16,5.25,'joint',side===1?t:.66);
 for(const z of [-Z,Z]){add(side*12.65,1.04,z,1.15,1.7,1.09,'steel',t+.05);rod(V(side*12.65,1.8,z),V(side*11.4,deck-.7,z),.31,.39,'steel',t+.08)}
 for(const z of [-2.6,2.6]){
 const W=2.05,D=1.95,H=7.35;
 for(let j=0;j<18;j++)add(x,.20+j*.40,z,W-.16,.40,D-.16,'joint',t+j*.0015);
 for(let j=0;j<18;j++){let y=.26+j*.389;if(y>H-.1)break;
 for(let k=0;k<4;k++){let xx=x-W/2+.265+k*.51,zz=z-D/2+.25+k*.48;let mat=(j+k)%5===0?'stone2':'stone';add(xx,y,z+D/2,.49,.37,.12,mat,t+.06+j*.003);add(xx,y,z-D/2,.49,.37,.12,mat,t+.06+j*.003);add(x+W/2,y,zz,.12,.37,.46,mat,t+.06+j*.003);add(x-W/2,y,zz,.12,.37,.46,mat,t+.06+j*.003);}
 }
 for(const dx of [-.83,.83])for(const dz of [-.81,.81])add(x+dx,4.05,z+dz,.29,6.1,.29,'stone2',t+.1);
 for(const y of [1.15,6.75,7.24,7.55])add(x,y,z,W+.25,.15,D+.25,'stone2',t+.09);
 add(x,7.65,z,W+.04,.15,D+.04,'stone',t+.10);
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
// Sculptural distant Quayside concert hall: three metallic vaulted volumes, atmospheric backdrop.
for(let j=0;j<3;j++){let cx=9.0+j*2.0,cz=-10.8,rx=1.65,rz=1.55,ht=2.3-j*.24;for(let i=0;i<16;i++){let a=Math.PI*i/16,b=Math.PI*(i+1)/16;let p=V(cx+rx*Math.cos(a),.42+ht*Math.sin(a),cz),q=V(cx+rx*Math.cos(b),.42+ht*Math.sin(b),cz);rod(p,q,.07,.12,'edge',0);for(let k=0;k<6;k++){let z=cz-rz+k*.61,aa=V(p.x,p.y,z),bb=V(q.x,q.y,z);rod(aa,bb,.046,.052,'edge',0);if(i%2===0)rod(aa,aa.clone().add(V(0,0,.61)),.041,.041,'edge',0);}}add(cx,.45,cz,2.8,.55,2.8,'glass',0);}
for(let j=0;j<28;j++){let x=-22+j*1.65;add(x,.29,-9.45,1.58,.35,.45,'joint',0);if(j%2===0)add(x,.78,-9.25,.095,.11,.09,'warm',0);}
// Glazed, silver vaulted hall behind the bridge, with continuous reflective surfaces.
for(let j=0;j<3;j++){
 const cx=9+j*2,cz=-10.8,rx=1.65,rz=1.55,ht=2.3-j*.24;
 const xyz=[],idx=[],N=32,M=12;
 for(let i=0;i<=N;i++)for(let k=0;k<=M;k++){let a=Math.PI*i/N,z=cz-rz+2*rz*k/M;xyz.push(cx+rx*Math.cos(a),.42+ht*Math.sin(a)*(1-.07*Math.pow((z-cz)/rz,2)),z);}
 for(let i=0;i<N;i++)for(let k=0;k<M;k++){let a=i*(M+1)+k,b=a+M+1;idx.push(a,b,a+1,b,b+1,a+1);}
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setIndex(idx);geom.computeVertexNormals();
 const m=new T.MeshStandardMaterial({color:col('#80919c'),metalness:.60,roughness:.32,side:T.DoubleSide,envMapIntensity:.9});const mesh=new T.Mesh(geom,m);mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh);
}
// A more varied distant skyline: pitched rooflines, facade recesses and a slender church spire.
for(let i=0;i<14;i++){let x=-23+i*1.7,z=-10.6,h=1.35+(i%4)*.34;add(x,h*.5,z,1.32,h,.38,'far',0);for(let k=0;k<4;k++)for(let l=0;l<3;l++)if(.30+k*.36<h-.08)add(x-.45+l*.45,.30+k*.36,z+.21,.095,.14,.035,(k+l+i)%4===0?'warm':'joint',0);rod(V(x-.71,h,z),V(x,h+.35,z),.12,.75,'joint',0);rod(V(x,h+.35,z),V(x+.71,h,z),.12,.75,'joint',0);}
add(-4.2,1.5,-13.4,.55,3.0,.55,'far',0);const spire=new T.Mesh(new T.ConeGeometry(.32,1.75,4),new T.MeshStandardMaterial({color:col('#75685e'),roughness:.8}));spire.position.set(-4.2,3.88,-13.4);scene.add(spire);
// Each flying pixel belongs to a specific rigid architectural member.
// Construction is staged by span, with masonry courses rising from the base.
const erection=[];
let pi=0;
for(const [id,b] of parts.entries()){
 if(b.phase<=0) {b.finish=0;continue;}
 const tower=b.p.x<-12.3&&['stone','stone2','joint'].includes(b.mat);
 b.finish=Math.min(.995,tower?.76+.19*clamp(b.p.y/7.8)+(id%5)*.003:b.phase+.11);
 const sizes=[b.s.x,b.s.y,b.s.z],longest=Math.max(...sizes),smallest=Math.min(...sizes);
 if(longest<.18||smallest<.06||id%3===1)continue;
 if(!['steel','edge','brace','dark','stone','stone2','joint','road'].includes(b.mat))continue;
 const major=sizes.indexOf(longest),n=Math.max(1,Math.min(12,Math.ceil(longest/.54)));
 for(let j=0;j<n;j++){
  const target=new T.Vector3();target.setComponent(major,(j+.5)*longest/n-longest/2);target.applyQuaternion(b.q).add(b.p);
  const color=pi%5<2?'orange':pi%5===2?'steel':'ivory',sz=Math.max(.105,Math.min(.36,smallest*1.08,longest/n*.89));
  const spread=1.1+rand()*2.0; const origin=target.clone().add(V(-spread-.55*rand(),-Math.min(target.y-.16,rand()*3.1),.7+rand()*1.75));origin.y=Math.max(.15,origin.y);
  const lead=.16+rand()*.085,start=Math.max(0,b.finish-lead),arrival=b.finish-.012-(j%3)*.003;
  pixel.push({target,origin,s:sz,mat:color,start,arrival,finish:b.finish,phase:b.finish,owner:id,spin:rand()*.7});pi++;
 }
}
// Additional accent pixels for long deck segments share a specific target and completion time.
for(let i=0;i<parts.length;i++){const b=parts[i];if(b.phase<=0||b.mat!=='road')continue;for(let j=0;j<3;j++){const target=b.p.clone().add(V(0,.12,(j-1)*1.15)),origin=target.clone().add(V(-2.2-rand()*2,-Math.min(target.y-.18,1.7+rand()*1.8),1.8+rand()));pixel.push({target,origin,s:.27,mat:j===1?'ivory':'orange',start:Math.max(0,b.finish-.25),arrival:b.finish-.014,finish:b.finish,phase:b.finish,owner:i,spin:.4});}}
// Pixel bevel catches warm rim light rather than perfectly sharp CAD edges.
const shape=new T.Shape();shape.moveTo(-.46,-.46);shape.lineTo(.46,-.46);shape.lineTo(.46,.46);shape.lineTo(-.46,.46);shape.closePath();
const pixelGeometry=new T.ExtrudeGeometry(shape,{depth:.92,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2,steps:1,curveSegments:1});pixelGeometry.center();pixelGeometry.computeVertexNormals();
const cube=new T.BoxGeometry(1,1,1),sets=[],dummy=new T.Object3D();
// Distinct procedural PBR textures: color variation is separate from linear height/roughness.
function surfaceMaps(kind){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');const image=g.createImageData(512,512);
 let r=kind==='stone'?3941:1929;const noise=()=>((r=(r*1664525+1013904223)>>>0)/4294967296);
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){const k=(y*512+x)*4,n=noise()-.5;const coarse=Math.sin(x*.037+Math.sin(y*.029)*3)*Math.sin(y*.043+x*.012);const streak=Math.sin(x*.064+Math.sin(y*.019)*.6);const v=kind==='stone'?128+coarse*18+n*48:128+streak*9+n*20;image.data[k]=image.data[k+1]=image.data[k+2]=v;image.data[k+3]=255;}g.putImageData(image,0,0);
 const height=new T.CanvasTexture(c);height.wrapS=height.wrapT=T.RepeatWrapping;height.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return height;
}
const stoneHeight=surfaceMaps('stone'),steelHeight=surfaceMaps('steel');
function matFor(k){
 const [c,r,m]=palette[k],stone=k==='stone'||k==='stone2'||k==='joint',steel=k==='steel'||k==='edge'||k==='brace'||k==='dark';
 const mat=new T.MeshStandardMaterial({color:col(c),roughness:r,metalness:m,envMapIntensity:steel?.80:.40,emissive:k==='warm'?col('#ffac55'):0,emissiveIntensity:k==='warm'?2.6:0,bumpMap:stone?stoneHeight:steel?steelHeight:null,bumpScale:stone?.016:steel?.006:0,roughnessMap:null});
 if(stone||steel){mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 vSurfacePos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 pxSurface=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\npxSurface=instanceMatrix*pxSurface;\n#endif\nvSurfacePos=(modelMatrix*pxSurface).xyz;');
  sh.fragmentShader='varying vec3 vSurfacePos;\nfloat pxHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}\nfloat pxNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(pxHash(i),pxHash(i+vec3(1,0,0)),f.x),mix(pxHash(i+vec3(0,1,0)),pxHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(pxHash(i+vec3(0,0,1)),pxHash(i+vec3(1,0,1)),f.x),mix(pxHash(i+vec3(0,1,1)),pxHash(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat pxPatina=pxNoise(vSurfacePos*2.7)*.65+pxNoise(vSurfacePos*19.)*.35;\ndiffuseColor.rgb*=mix('+ (stone?'0.68,1.18':'0.74,1.12') +',pxPatina);');
 };mat.customProgramCacheKey=()=>stone?'stone-patina-v2':'steel-patina-v2';}
 return mat;
}
// Continuous cloudy dusk environment. Linear sky colors, tone mapped and encoded once.
const dome=new T.Mesh(new T.SphereGeometry(90,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 dir;\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}\nvoid main(){vec3 d=normalize(dir);float elev=clamp(d.y,0.,1.);vec3 c=mix(vec3(1.18,.77,.50),vec3(.83,.76,.73),smoothstep(0.,.76,elev));vec2 p=d.xz/(.35+max(0.,d.y))*5.;float f=n(p)*.53+n(p*2.1)*.25+n(p*4.6)*.13+n(p*9.)*.07;float cloud=smoothstep(.46,.67,f)*smoothstep(-.03,.06,d.y);c=mix(c,vec3(1.35,.93,.65),cloud*.42);float glow=pow(max(0.,dot(d,normalize(vec3(.95,.13,-.15)))),12.);c+=vec3(.58,.26,.075)*glow;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}' }));dome.renderOrder=-100;scene.add(dome);
for(const k of Object.keys(palette)){
 const list=parts.filter(b=>b.mat===k),px=pixel.filter(b=>b.mat===k);if(!list.length&&!px.length)continue;
 const mesh=new T.InstancedMesh(cube,matFor(k),list.length);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;if(list.length)root.add(mesh);
 const pm=new T.InstancedMesh(pixelGeometry,matFor(k),px.length);pm.instanceMatrix.setUsage(T.DynamicDrawUsage);pm.castShadow=true;pm.receiveShadow=true;pm.frustumCulled=false;if(px.length)root.add(pm);sets.push({mesh,pm,list,px});
}
// A true planar camera reflection, using Three.js's version-matched Reflector helper.
// Ripple distortion is applied to the reflected scene, not to a duplicate bridge mesh.
const waterShader={
 uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},
 vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 wp;void main(){vUv=textureMatrix*vec4(position,1.);wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;uniform vec3 color;uniform float uTime;varying vec4 vUv;varying vec3 wp;\nvoid main(){vec2 uv=vUv.xy/vUv.w;float depth=clamp(length(cameraPosition-wp)/40.,.15,1.);float r1=sin(wp.z*13.+sin(wp.x*1.9)+uTime*.55);float r2=sin(wp.z*27.+wp.x*1.15-uTime*.38);float r3=sin(wp.z*5.6+wp.x*.36);vec2 warp=vec2((r1*.0018+r2*.0009+r3*.0014)*depth,(r1*.0016+r2*.0008)*depth);vec2 q=clamp(uv+warp,vec2(.002),vec2(.998));vec3 refl=texture2D(tDiffuse,q).rgb*.60+texture2D(tDiffuse,clamp(q+vec2(.004,0.),0.,1.)).rgb*.20+texture2D(tDiffuse,clamp(q-vec2(.004,0.),0.,1.)).rgb*.20;vec3 ray=normalize(cameraPosition-wp);float fres=pow(1.-clamp(ray.y,0.,1.),3.);vec3 base=vec3(.61,.47,.37);vec3 c=mix(base,refl,.30+.43*fres);float sheen=pow(max(0.,r1*.54+r2*.46),9.);c+=vec3(.075,.048,.026)*sheen;gl_FragColor=vec4(c,1.);}'
};
const water=new T.Reflector(new T.PlaneGeometry(100,74),{textureWidth:1536,textureHeight:768,color:0x9b7660,clipBias:.003,shader:waterShader});water.rotation.x=-Math.PI/2;water.position.y=.025;scene.add(water);
// Small lamp halos and actual warm pools at the visible right tower.
const lampCanvas=document.createElement('canvas');lampCanvas.width=lampCanvas.height=128;const lc=lampCanvas.getContext('2d'),lg=lc.createRadialGradient(64,64,1,64,64,64);lg.addColorStop(0,'rgba(255,247,213,1)');lg.addColorStop(.09,'rgba(255,209,124,.9)');lg.addColorStop(.25,'rgba(255,136,42,.25)');lg.addColorStop(1,'rgba(255,100,20,0)');lc.fillStyle=lg;lc.fillRect(0,0,128,128);const lampTex=new T.CanvasTexture(lampCanvas);lampTex.encoding=T.sRGBEncoding;
const halos=lampPositions.map(b=>{const m=new T.SpriteMaterial({map:lampTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xffb978,opacity:.85});const o=new T.Sprite(m);o.position.set(b.x,b.y,b.z);o.scale.set(.66,.66,1);scene.add(o);return {b,o};});
for(const z of [-2.6,2.6]){const l=new T.PointLight(0xff9b43,11,5,2);l.position.set(13.5,1.5,z+1.25);scene.add(l);}
const initial=.64,PLAY_MS=18000;let progress=initial,manual=false,raf=0,lastQA={};
function update(t){progress=clamp(t);slider.value=Math.round(progress*100);out.value=String(Math.round(progress*100)).padStart(2,'0')+'%';
 let rigidCount=0,activePixels=0,activeOrange=0,maxRigidError=0;
 for(const {mesh,pm,list,px} of sets){
  list.forEach((b,i)=>{
   const built=progress+1e-9>=b.finish;
   dummy.position.copy(b.p);dummy.quaternion.copy(b.q);dummy.scale.copy(b.s);
   // Never interpolate, lower, stretch or rotate structural elements.
   if(!built){dummy.position.set(0,-250,0);dummy.scale.setScalar(.0001);}
   else {rigidCount++;maxRigidError=Math.max(maxRigidError,dummy.position.distanceTo(b.p),dummy.scale.distanceTo(b.s),1-Math.abs(dummy.quaternion.dot(b.q)));}
   dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
  });
  px.forEach((b,j)=>{
   const visible=progress>=b.start&&progress+1e-9<b.finish;
   if(visible){
    const q=clamp((progress-b.start)/Math.max(.001,b.arrival-b.start)),f=ease(q);
    dummy.position.copy(b.origin).lerp(b.target,f);dummy.position.y+=Math.sin(Math.PI*f)*.65;
    dummy.rotation.set(b.spin*(1-f),b.spin*.65*(1-f),-b.spin*.45*(1-f));
    dummy.scale.setScalar(b.s);activePixels++;if(b.mat==='orange')activeOrange++;
   }else{dummy.position.set(0,-250,0);dummy.rotation.set(0,0,0);dummy.scale.setScalar(.0001);}
   dummy.updateMatrix();pm.setMatrixAt(j,dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate=true;pm.instanceMatrix.needsUpdate=true;
 }
 lastQA={progress,unfinished:parts.length-rigidCount,visiblePixels:activePixels,visibleOrange:activeOrange,maxRigidError,rigidCount};
 halos.forEach(({b,o})=>{o.visible=progress>b.phase+.12;o.material.opacity=.85*ease((progress-b.phase-.12)/.08)});water.material.uniforms.uTime.value=progress*8;renderer.render(scene,camera);
}
function resize(){let w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;const mobile=w<760;camera.fov=mobile?49:37.59;
 if(mobile){camera.position.set(-16,6,38);camera.lookAt(0,8.2,0);}else{camera.position.set(-20.33,1.54,21.36);camera.lookAt(-7.13,5.81,0);}camera.updateProjectionMatrix();update(progress);}
let scrollRaf=0;addEventListener('scroll',()=>{if(manual||reduced.matches||scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{scrollRaf=0;let r=journey.getBoundingClientRect();update(initial+(1-initial)*clamp(-r.top/Math.max(1,journey.offsetHeight-innerHeight)));})},{passive:true});
slider.addEventListener('input',()=>{manual=true;cancelAnimationFrame(raf);update(Number(slider.value)/100);});addEventListener('wheel',()=>{manual=false;cancelAnimationFrame(raf)},{passive:true});addEventListener('touchstart',e=>{if(e.target!==slider){manual=false;cancelAnimationFrame(raf)}},{passive:true});
document.querySelector('#play').addEventListener('click',()=>{manual=true;cancelAnimationFrame(raf);if(reduced.matches){update(1);return}const start=performance.now();function tick(now){let p=clamp((now-start)/PLAY_MS);update(p);if(p<1)raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);mode.textContent='WebGL context lost';fail.textContent='Reload to restore the bridge.'},{once:true});
new ResizeObserver(resize).observe(hero);resize();update(reduced.matches?1:initial);mode.textContent='Live Three.js · Tyne Bridge V4';window.__bridgeStudy={parts:parts.length,pixels:pixel.length,orangePixels:pixel.filter(p=>p.mat==='orange').length,playMs:PLAY_MS,setProgress:update,diagnostics:()=>({...lastQA})};
})();