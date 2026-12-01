function buildModel(){
const B=[];let seed=419;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const M={stone:'#d1c3b2',stone2:'#b6a99a',stone3:'#e0d4c3',ink:'#262623',orange:'#ff5a1f',bronze:'#49392d',glass:'#65432d',lit:'#e4a36a',light:'#ffd4a2',slab:'#a49889',steel:'#796b5d',floor:'#e0d6c8',wood:'#7b5034',plant:'#444b36'};
function add(x,y,z,w,h,d,m,t=.1,kind='frame'){B.push({x,y,z,w,h,d,m,t,kind,seed:rand()});}
function stone(x,y,z,w,h,d,t){add(x,y,z,w,h,d,rand()<.15?'stone2':rand()<.26?'stone3':'stone',t,'panel')}
add(0,-.11,0,10.8,.22,6.5,'slab',0);for(let j=0;j<4;j++)add(1.05,.035+j*.07,3.35-j*.19,5.25,.08+j*.07,.72,'slab',.06+j*.02);
for(const [y,w,x] of [[.12,8.8,.35],[2.78,8.8,.35],[5.48,6.5,1.5],[8.18,4.6,2.45]]){add(x,y,-.05,w,.23,5.55,'slab',.08+y*.025);}
add(1.35,4.16,-2.52,6.65,8.1,.33,'stone2',.1);add(-1.9,3.95,-1.9,.31,7.85,1.2,'wood',.15);
for(let k=0;k<3;k++){let y=.25+k*2.7;let left=[-3.85,-3.85,-.8][k],right=4.72;
 add((left+right)/2,y+1.24,.05,right-left-.32,2.42,.12,'wood',.18+k*.07);
 add((left+right)/2,y+2.42,1.65,right-left-.34,.075,1.45,'lit',.28+k*.065);
 for(let j=0;j<3;j++)add(left+.55+j*1.4,y+2.37,2.17,.47,.045,.06,'light',.35+k*.06);
 for(let x=left+.47,n=0;x<right-.12;x+=.92,n++){
  add(x,y+1.23,2.29,.85,2.38,.052,n%4===1?'glass':'lit',.21+k*.09+n*.012,'glass');
  add(x-.46,y+1.24,2.34,.055,2.49,.11,'bronze',.20+k*.07);
  add(x,y+1.26,2.36,.85,.032,.04,'bronze',.22+k*.07);
 }
 for(let z=-2.1,n=0;z<2.45;z+=.91,n++){
  add(4.47,y+1.23,z,.048,2.38,.85,n%3===0?'glass':'lit',.24+k*.09+n*.01,'glass');
  add(4.51,y+1.24,z-.45,.11,2.49,.06,'ink',.20+k*.07);
 }
 add((left+right)/2,y+.08,2.35,right-left,.075,.12,'bronze',.22+k*.08);add((left+right)/2,y+2.43,2.35,right-left,.10,.13,'bronze',.22+k*.08);
}
for(let k=0;k<10;k++)for(let j=0;j<3;j++){let y=.44+k*.77;stone(4.75,y,-2.38+j*.76,.29,.735,.73,.3+k*.035);}
for(let k=0;k<10;k++)stone(4.75,.44+k*.77,2.59,.29,.735,.28,.32+k*.036);
for(let j=0;j<5;j++)for(let k=0;k<4;k++){let x=-3.85+j*.76,y=.44+k*.77; if(j>=3&&k<3)continue; if((j===1&&k===2)||(j===2&&k===3))add(x,y,2.64,.731,.735,.28,'orange',.38+k*.04,'panel');else stone(x,y,2.64,.731,.735,.28,.33+k*.04+j*.016);}
for(let j=0;j<10;j++){let x=-2.72+j*.75;stone(x,2.85,2.69,.722,.55,.58,.42+j*.015);stone(x,5.56,2.60,.722,.58,.39,.52+j*.014);}
for(let j=0;j<5;j++){let x=-2.67+j*.75;for(let k=0;k<3;k++){if(j>=3&&k===0)continue;add(x,3.28+k*.75,2.64,.722,.722,.28,(k===2&&j<2)?'orange':(j<2?'ink':'stone'),.40+j*.025+k*.033,'panel')}}
for(let j=0;j<6;j++){let x=.72+j*.75;for(let k=0;k<3;k++){if(j>=2&&k===0)continue;add(x,6.11+k*.75,2.63,.723,.72,.27,(j<2&&k===2)?'orange':(j===2&&k===2?'ink':'stone'),.54+j*.014+k*.023,'panel')}}
for(let j=0;j<6;j++){let z=-2.26+j*.75;for(let y of [2.86,5.57,8.22])stone(4.68,y,z,.38,.55,.722,.48+y*.02+j*.012)}
for(let j=0;j<6;j++)add(.75+j*.75,8.34,2.62,.73,.33,.29,j===0?'orange':'ink',.70+j*.014,'panel');
for(let j=0;j<7;j++)add(4.68,8.34,-2.32+j*.75,.29,.33,.73,'stone2',.71+j*.012,'panel');
add(.62,1.21,2.42,.075,2.36,.14,'ink',.32);add(1.52,1.21,2.42,.075,2.36,.14,'ink',.32);add(1.08,1.20,2.44,.85,.06,.12,'bronze',.33);
for(let j=0;j<5;j++)add(-.7+j*.8,2.52,2.74,.31,.038,.16,'light',.55);
for(let j=0;j<3;j++){let x=1.85+j*.76;add(x,.62,1.76,.57,.12,.47,'wood',.4);for(let dx of [-.19,.19])for(let dz of [-.15,.15])add(x+dx,.30,1.76+dz,.045,.6,.045,'ink',.42);}
for(let i=0;i<5;i++){let x=-5.0+i*1.08,top=2.85+i*1.34;for(let z of [2.94,-2.73]){add(x,top/2,z,.039,top,.039,'steel',.09+i*.035);for(let y=.35;y<top;y+=1.34){add(x,y,z,.09,.09,.09,'bronze',.15+y*.02);if(i<4)add(x+.54,y,z,1.08,.03,.03,'steel',.14+y*.02);}}for(let y=1.68;y<top;y+=2.68)add(x,y,.10,.029,.029,5.67,'steel',.16+y*.02)}
for(let i=0;i<15;i++){let x=-6.3+(i%5)*.53,y=.58+Math.floor(i/5)*1.7+(i%3)*.48,z=2.55+(i%4)*.21,s=.15+(i%4)*.07;add(x,y,z,s,s,.08,i%4===0?'orange':i%4===1?'ink':'stone',.1+i*.013,'floating')}
return {materials:M,blocks:B};}
