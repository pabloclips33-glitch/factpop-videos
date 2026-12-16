import {THREE,person,pose,box,cyl,ball,at,mat,glow,canvasTex,tree,island,world,ease,lerp,clamp,rnd} from './engine.js';
export default function(scene){
 const W=world(scene);island(scene);
 for(const [x,z,s] of [[-6,-5,1.5],[5.5,-6,1.8],[-3,-9,1.3],[8,-1,1.2],[-9,0,1.4],[2,-10,1.6],[-8,6,1.1],[9,6,1.2]])scene.add(tree(x,z,s));
 const btn=new THREE.Group();scene.add(btn);
 btn.add(at(cyl(.75,.95,.7,0xdfe3ee),0,.35,0));btn.add(at(cyl(.66,.7,.18,0x3b3f58),0,.79,0));
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.52,32,16,0,7,0,Math.PI/2),mat(0xff2d3f,{roughness:.2,emissive:0x550008}));dome.castShadow=true;btn.add(at(dome,0,.87,0));
 const bg=glow(0xff3040,3,.35);btn.add(at(bg,0,1.2,0));
 const sign=new THREE.Group();sign.add(at(cyl(.07,.07,1.5,0x8a5a3b),0,.75,0));
 sign.add(at(box(1.7,.75,.14,0xffd23f,.06),0,1.7,0));
 sign.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.55,.62),new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,map:canvasTex(512,205,g=>{g.fillStyle='#8a1220';g.textAlign='center';g.font='92px LG';g.fillText('DO NOT',256,92);g.fillText('PRESS',256,180)})})),0,1.7,.075));
 scene.add(at(sign,-1.5,0,-.5));sign.rotation.y=.25;
 const robot=new THREE.Group(),head=new THREE.Group();scene.add(robot);
 robot.add(at(box(.75,.7,.55,0xbfd0e6,.22,{metalness:.35,roughness:.35}),0,.62,0));
 for(const x of [-.22,.22])robot.add(at(box(.24,.3,.34,0x56617d,.1),x,.15,.03));
 const rarms=[-.5,.5].map(x=>{const a=new THREE.Group();at(a,x,.85,0);a.add(at(box(.18,.32,.22,0x56617d,.09),0,-.1,0));const e=new THREE.Group();e.position.y=-.24;a.add(e);e.add(at(box(.17,.3,.21,0x8fa0bd,.08),0,-.11,0));a.userData.e=e;robot.add(a);return a});
 robot.add(head);head.position.y=1.05;head.add(at(box(1.0,.74,.66,0xdbe7f7,.24,{metalness:.3,roughness:.3}),0,.37,0));
 head.add(at(box(.8,.52,.06,0x0d1530,.03),0,.37,.32));
 const eyeTex=k=>canvasTex(256,166,g=>{g.strokeStyle=g.fillStyle='#63f6ff';g.lineWidth=13;g.lineCap='round';g.shadowColor='#63f6ff';g.shadowBlur=16;
  for(const x of [76,180]){g.beginPath();if(k==='open'){g.ellipse(x,78,23,31,0,0,7);g.fill()}else if(k==='tired'){g.ellipse(x,90,23,19,0,0,Math.PI);g.fill()}else if(k==='sleep'){g.moveTo(x-24,86);g.lineTo(x+24,86);g.stroke()}else{g.arc(x,98,26,1.1*Math.PI,1.9*Math.PI);g.stroke()}}});
 const eyes={open:eyeTex('open'),tired:eyeTex('tired'),sleep:eyeTex('sleep'),happy:eyeTex('happy')};
 const em=new THREE.MeshBasicMaterial({map:eyes.open,transparent:true,toneMapped:false});
 head.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.76,.49),em),0,.37,.352));
 const mouth=new THREE.Mesh(new THREE.CircleGeometry(.07,24),new THREE.MeshBasicMaterial({color:0x63f6ff,toneMapped:false}));head.add(at(mouth,0,.2,.356));
 head.add(at(cyl(.03,.03,.3,0x56617d),0,.86,0));head.add(at(ball(.09,0x63f6ff,{emissive:0x2ac7d6}),0,1.04,0));
 head.add(at(glow(0x63f6ff,.8,.7),0,1.04,0));
 const hero=person({shirt:0x22b8a0,hair:0x6a3b22,style:2,seed:2});scene.add(hero);
 const others=[person({shirt:0xf2685c,style:1,hair:0x2b1c14,skin:0xc98a63,seed:4}),person({shirt:0x8a6cf0,hair:0xd9a441,seed:7}),person({shirt:0xf59e2d,style:1,hair:0x8d3b2b,seed:9})];others.forEach(o=>scene.add(o));
 const zs=[0,1,2].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,map:canvasTex(128,128,g=>{g.font='100px LG';g.fillStyle='#fff';g.strokeStyle='#2a2f66';g.lineWidth=14;g.textAlign='center';g.textBaseline='middle';g.strokeText('Z',64,68);g.fillText('Z',64,68)})}));scene.add(s);return s});
 const key=new THREE.Group(),gold=mat(0xffc629,{metalness:.7,roughness:.25,emissive:0x6b4500});scene.add(key);
 key.add(new THREE.Mesh(new THREE.TorusGeometry(.2,.065,16,32),gold));key.add(at(box(.11,.55,.11,gold,.04),0,-.45,0));key.add(at(box(.2,.1,.1,gold,.03),.13,-.6,0));key.add(at(box(.15,.09,.1,gold,.03),.11,-.45,0));
 key.add(glow(0xffd95e,2.2,.7));
 const RX=1.35,RZ=.35;
 return (i,u,p,t,S,amp)=>{
  const e=ease(p);let cam;W.sky('day');
  const after=w=>{const k=S[i].words.findIndex(x=>x.w===w);return k>=0&&t>=S[i].words[k+1].s-.05?amp:0};
  rarms.forEach((a,k)=>{a.rotation.set(Math.sin(t*1.6+k*2)*.05,0,(k?1:-1)*.06);a.userData.e.rotation.x=-.15});mouth.visible=false;
  const say=v=>{mouth.visible=v>.02;mouth.scale.set(1.3-v*.35,.16+v*.85,1)};dome.position.y=.87;bg.material.opacity=.3+.1*Math.sin(t*4);
  others.forEach(o=>o.visible=false);zs.forEach(z=>z.visible=false);key.visible=false;
  hero.visible=true;hero.position.set(-1.5,0,1.6);hero.rotation.set(0,.5,0);pose(hero,t);
  robot.visible=true;robot.position.set(RX,0,RZ);robot.rotation.y=-.3;head.rotation.set(0,0,0);robot.scale.setScalar(1);em.map=eyes.open;
  if(i===0){robot.visible=false;hero.visible=false;const a=lerp(-.55,.05,e),d=lerp(12,9,e);cam={pos:[Math.sin(a)*d-.65,lerp(4.4,3.1,e),Math.cos(a)*d],look:[-.65,1.35,0]}}
  else if(i===1){robot.visible=false;hero.visible=false;others.forEach((o,k)=>{o.visible=true;const dir=k===1?-1:1;o.position.set(dir*(-4.6+k*.9+u*2.5),0,[2.1,-1.6,3.2][k]);o.rotation.y=dir*Math.PI/2;pose(o,t+k*.23,{walk:1,face:'happy',look:k===0?dir*.35*Math.sin(u*2):0})});cam={pos:[lerp(-.6,.6,e),3.4,10.5],look:[0,1.5,0]}}
  else if(i===2){const w=clamp(u/1.3);hero.position.set(lerp(-4.2,-1.0,w),0,1.5);hero.rotation.y=lerp(1.6,1.0,w);pose(hero,t,{walk:w<1?1:0,face:w<1?'smile':'wow'});em.map=eyes.tired;head.rotation.x=.12;cam={pos:[lerp(1.6,.8,e),2.9,lerp(11,9.8,e)],look:[.15,1.5,0]}}
  else if(i===3){em.map=eyes.tired;const v=after('whispered:');say(v);rarms[0].rotation.x=-.35*ease(u*1.5)-v*.3;rarms[0].userData.e.rotation.x=-1.1*ease(u*1.5);head.rotation.set(.1+.1*Math.sin(t*2),0,.1*Math.sin(t*1.3));robot.rotation.y=-.1;cam={pos:[RX-.2,1.9,lerp(5.4,4.2,e)],look:[RX,1.65,RZ]}}
  else if(i===4){rarms.forEach(a=>{a.userData.e.rotation.x=-1.4;a.rotation.x=-.3});head.rotation.y=Math.sin(u*4.2)*.75;em.map=eyes.open;hero.position.set(-.4,0,1.4);hero.rotation.y=.9;pose(hero,t,{face:'sad'});cam={pos:[lerp(1.8,.2,e),2.6,9],look:[.45,1.5,.3]}}
  else if(i===5){const s=ease(u/1.2);hero.position.set(.0,0,.75);hero.rotation.y=.45;const v=after('said:');pose(hero,t,{sit:s,face:'smile',talk:v,gesture:v?1:0,look:.4});em.map=p>.65?eyes.sleep:eyes.tired;head.rotation.z=ease((p-.55)/.4)*.3;cam={pos:[.9,2.4,lerp(9.2,8.2,e)],look:[.65,1.35,.3]}}
  else if(i===6){W.sky('sunset','night',ease(p*1.8));hero.position.set(.0,0,.75);hero.rotation.y=.45;pose(hero,t,{sit:1,face:'smile',look:Math.sin(u*1.5)*.5});em.map=eyes.sleep;head.rotation.z=.3;
   zs.forEach((z,k)=>{const q=(u*.6+k/3)%1;z.visible=true;z.position.set(RX+.35+q*.7,2.1+q*1.5,RZ+.3);z.scale.setScalar(.3+q*.35);z.material.opacity=Math.sin(q*Math.PI)});cam={pos:[lerp(1.3,.2,e),lerp(2.2,2.9,e),lerp(8.6,10,e)],look:[.65,1.8,0]}}
  else if(i===7){W.sky('night','day',ease(p*2.2));em.map=eyes.happy;hero.position.set(-.45,0,.8);hero.rotation.y=.8;pose(hero,t,{face:p>.6?'happy':'wow',reach:ease((u-.5)/.8),nod:.08});const give=ease(u/.8);rarms[0].rotation.x=-1.25*give;rarms[0].userData.e.rotation.x=-.2;robot.rotation.y=-.75;robot.position.y=Math.abs(Math.sin(u*6))*.15*(1-p);
   key.visible=true;const k=ease(u/1.1);key.position.set(lerp(RX-.5,.35,k),1.7+Math.sin(t*3)*.08+Math.sin(k*3.14)*.5,.95);key.rotation.y=t*2.4;cam={pos:[.6,2.6,lerp(9,8,e)],look:[.45,1.6,.6]}}
  else if(i===8){em.map=eyes.happy;hero.position.set(-.2,0,.7);hero.rotation.y=.35;pose(hero,t,{face:'happy',cheer:.85*ease((p-.55)*6),jump:p>.55?Math.abs(Math.sin(u*8))*.25:0});const v=after('said:');say(v);rarms.forEach((a,k)=>{a.rotation.z=(k?1:-1)*(.06+2.3*ease((p-.55)*6))});robot.position.y=p>.45?Math.abs(Math.sin(u*8+1))*.25:0;key.visible=true;key.position.set(.62,2.75,.6);key.rotation.y=t*2.4;cam={pos:[lerp(.2,1,e),2.8,8.8],look:[.55,1.8,.4]}}
  else{hero.position.set(-1.25,0,.7);hero.rotation.y=.35;hero.rotation.y=.12;pose(hero,t,{face:'smile',talk:amp,gesture:amp>.02?1:.4});em.map=eyes.open;rarms[1].rotation.z=2.3*ease(u*2);rarms[1].userData.e.rotation.z=Math.sin(t*10)*.5;robot.position.set(1.3,0,.6);dome.position.y=.87+Math.sin(t*6)*.015;cam={pos:[0,lerp(3.2,2.7,e),lerp(10.6,9.6,e)],look:[0,1.5,.3]}}
  return cam}}
