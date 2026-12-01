// Original parametric pavilion. Geometry shared by offline review and Three.js.
function pavilion(){
 const parts=[], M={shell:{color:'#e7e1d6',rough:.36},edge:{color:'#bcb5a7',rough:.45},glass:{color:'#3c3b38',rough:.16,metal:.38},bronze:{color:'#39312b',rough:.34,metal:.55},amber:{color:'#be7542',rough:.35},light:{color:'#ffc18b',rough:.33,emit:'#ff9e4b'},orange:{color:'#ff5a1f',rough:.44},base:{color:'#d8d1c3',rough:.78},inside:{color:'#84694f',rough:.8},black:{color:'#211f1d',rough:.5}};
 const pi=Math.PI,mix=(a,b,t)=>a+(b-a)*t;
 function surface(name,mat,nu,nv,fn,start=0,kind='fixed'){
  const pos=[],idx=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)pos.push(...fn(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let a=i*(nv+1)+j,b=a+nv+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const center=[0,0,0];for(let i=0;i<pos.length;i++)center[i%3]+=pos[i]/(pos.length/3);parts.push({name,mat,pos,idx,center,start,kind});
 }
 function bar(name,mat,a,b,r,start=0){let d=b.map((x,i)=>x-a[i]),l=Math.hypot(...d);if(l<.001)return;d=d.map(x=>x/l);let ref=Math.abs(d[1])>.92?[1,0,0]:[0,1,0],u=[d[1]*ref[2]-d[2]*ref[1],d[2]*ref[0]-d[0]*ref[2],d[0]*ref[1]-d[1]*ref[0]],q=Math.hypot(...u);u=u.map(x=>x/q);let v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];surface(name,mat,1,8,(s,t)=>a.map((x,i)=>x+d[i]*s*l+r*(u[i]*Math.cos(t*2*pi)+v[i]*Math.sin(t*2*pi))),start);}
 function slab(name,mat,rx,rz,y,start=0){surface(name,mat,10,96,(r,t)=>[rx*r*Math.cos(t*2*pi),y,rz*r*Math.sin(t*2*pi)],start);}
 function top(u,v){const x=7.2*u,w=3.65*Math.pow(Math.max(.0001,1-u*u),.48),z=w*v+.32*Math.sin(u*pi);let h=.52+3.35*Math.pow(Math.max(0,1-u*u),.57)+1.65*Math.exp(-Math.pow((u-.48)/.32,2))-.78*Math.exp(-Math.pow((u+.50)/.32,2));return [x,h+.65*(1-v*v)*Math.pow(Math.max(0,1-u*u),.5)+.36*v*Math.sin((u+.18)*pi),z];}
 function roof(u,v,offset=0){let p=top(u,v);p[1]+=offset;return p;}
 function ring(t,inset=1){let a=t*2*pi,u=.97*Math.cos(a),w=3.65*Math.pow(Math.max(.0001,1-u*u),.48),z=3.54*Math.sin(a),v=z/w,p=top(u,v);return [p[0]*inset,p[1],p[2]*inset];}
 function glass(t,h){let p=ring(t,.84),low=.20;return [p[0],mix(low,Math.max(.42,p[1]-.30),h),p[2]];}
 slab('plaza','base',7.55,3.76,.055);slab('interior floor','inside',6.13,2.88,.17,.08);
 surface('underside','edge',80,26,(u,v)=>roof(mix(-1,1,u),mix(-1,1,v),-.26),.14);
 for(let j=0;j<64;j++){let t0=j/64,t1=(j+1)/64;surface('curtain wall '+j,j%7===2?'amber':'glass',4,5,(s,h)=>glass(mix(t0+.0006,t1-.0006,s),h),.17+j*.002,'glass');bar('mullion','bronze',glass(t0,0),glass(t0,1),.027,.11+j*.002);if(j%2===0)bar('interior column','bronze',[glass(t0,0)[0]*.88,.17,glass(t0,0)[2]*.88],[glass(t0,1)[0]*.88,glass(t0,1)[1],glass(t0,1)[2]*.88],.048,.12);}
 slab('mezzanine','inside',3.8,2.02,1.65,.32);
 for(let j=0;j<6;j++){let x=-2.7+j*.93;bar('mezzanine column','bronze',[x,.18,-.65],[x,1.66,-.65],.045,.3);}
 for(let i=0;i<96;i++){let a=glass(i/96,.94),b=glass((i+1)/96,.94);bar('ceiling light','light',a,b,.023,.43);}
 function ribbon(t,h){let a=t*2*pi,u=Math.cos(a),p=ring(t,1.05),k=Math.pow(Math.max(0,1-u*u),.55),y=.24+k*(1.0+.40*Math.sin(a*2+.7)+.25*u);let f=1+.035*Math.sin(pi*h);return [p[0]*f,y+h*(.16+.44*k),p[2]*f];}
 surface('sculpted lower ribbon','shell',120,10,ribbon,.38,'ribbon');
 for(let i=0;i<100;i++)bar('ribbon shadow reveal','bronze',ribbon(i/100,0),ribbon((i+1)/100,0),.026,.43);
 surface('finished ceramic roof','shell',150,52,(u,v)=>roof(mix(-1,1,u),mix(-1,1,v)),.94,'finished');
 const U=22,V=10;for(let i=0;i<U;i++)for(let j=0;j<V;j++){let a=mix(-1,1,i/U),b=mix(-1,1,(i+1)/U),c=mix(-1,1,j/V),d=mix(-1,1,(j+1)/V),eps=.00075;surface('ceramic panel '+i+' '+j,'shell',5,5,(s,t)=>roof(mix(a+eps,b-eps,s),mix(c+eps,d-eps,t)),.39+.31*(i/U)+.075*Math.abs(j-V/2)/V,'tile');}
 for(const side of [-1,1])surface('canopy fascia '+side,'shell',120,10,(s,t)=>{let u=mix(-1,1,s),p=roof(u,side),k=Math.pow(Math.max(0,1-u*u),.5);return[p[0],p[1]-.26*t*k,p[2]+side*.12*Math.sin(pi*t)*k]},.69,'fascia');
 for(let i=0;i<4;i++){let t=.155+i*.013,a=glass(t,.08),b=glass(t,.91);bar('orange entrance fin','orange',a.map((x,j)=>j===2?x+.09:x),b.map((x,j)=>j===2?x+.09:x),.066,.60+i*.02);}
 for(let i=0;i<18;i++){let x=-7+(i%6)*.62,y=.45+Math.floor(i/6)*.74,z=3.1+(i%3)*.31,s=.16+(i%4)*.055;surface('pixel '+i,i%4===0?'orange':i%5===0?'black':'shell',1,1,(u,v)=>[x+(u-.5)*s,y+(v-.5)*s,z],0,'pixel');}
 return {materials:M,parts};
}
if(typeof module!=='undefined')module.exports=pavilion;