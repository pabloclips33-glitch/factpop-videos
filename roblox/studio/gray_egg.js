import {THREE,person,pose,box,cyl,ball,at,mat,glow,canvasTex,tree,island,world,ease,lerp,clamp,rnd} from './engine.js';
export default function(scene){
 const W=world(scene);island(scene,{top:0x74c98a});
 for(const [x,z,s] of [[-6,-6,1.6],[6,-5,1.7],[0,-10,1.5],[-9,1,1.3],[9,2,1.4],[-4,-11,1.2],[5,-11,1.3]])scene.add(tree(x,z,s,0x3fae7a));
 const lamps=[[-4.2,-2.5],[4.2,-2.5]].map(([x,z])=>{const g=new THREE.Group();g.add(at(cyl(.08,.12,2.6,0x3b3f58),0,1.3,0));const b=ball(.25,0xfff0b0,{emissive:0xffc850});g.add(at(b,0,2.75,0));const s=glow(0xffd070,2.4,.6);g.add(at(s,0,2.75,0));scene.add(at(g,x,0,z));return {b,s}});
 const egg=new THREE.Group();scene.add(egg);
 const em=mat(0xa9adb8,{roughness:.5,emissive:0x000000});const shell=new THREE.Mesh(new THREE.SphereGeometry(.42,32,24),em);shell.scale.y=1.28;shell.castShadow=true;egg.add(shell);
 for(let i=0;i<9;i++){const a=rnd(i)*6.28,y=(rnd(i+4)-.4)*.7,r=.42*Math.sqrt(1-(y/.54)**2);const d=ball(.05+rnd(i)*.03,0x858a98);d.name='spot';egg.add(at(d,Math.cos(a)*r*.97,y,Math.sin(a)*r*.97))}
 const cracks=new THREE.Group();for(let k=0;k<3;k++){const pts=[];for(let j=0;j<7;j++){const a=(k-1)*.55+(j%2?.12:-.08),y=.45-j*.11,r=.428*Math.sqrt(Math.max(0,1-(y/.54)**2));pts.push(new THREE.Vector3(Math.sin(a)*r,y,Math.cos(a)*r))}const c=new THREE.CatmullRomCurve3(pts,false,'catmullrom',0);cracks.add(new THREE.Mesh(new THREE.TubeGeometry(c,40,.018,5),new THREE.MeshBasicMaterial({color:0xfff6b0,toneMapped:false})))}egg.add(cracks);
 const egl=glow(0xffe27a,3,0);egg.add(egl);
 const star=new THREE.Group();scene.add(star);
 {const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.3:.62;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.07,bevelThickness:.08,bevelSegments:4}),mat(0xffd83a,{emissive:0xd99a00,roughness:.3}));m.position.z=-.07;star.add(m);
  for(const x of [-.14,.14]){const e=ball(.055,0x3a2400);star.add(at(e,x,.04,.19))}
  const smile=new THREE.Mesh(new THREE.TorusGeometry(.09,.022,8,20,Math.PI),mat(0x3a2400));smile.rotation.z=Math.PI;star.add(at(smile,0,-.07,.19))}
 const sg=glow(0xffe27a,5,.75);star.add(sg);const sl=new THREE.PointLight(0xffd870,0,40,1.2);star.add(at(sl,0,0,.8));
 const trail=Array.from({length:24},()=>{const s=glow(0xfff2a0,.35,.9);scene.add(s);return s});
 const hero=person({shirt:0xef5da8,hair:0x3a2318,style:1,seed:5});scene.add(hero);
 const others=[person({shirt:0x2f7df0,hair:0xd9a441,seed:1}),person({shirt:0xf59e2d,style:2,hair:0x2b1c14,skin:0xc98a63,seed:6}),person({shirt:0x8a6cf0,hair:0x8d3b2b,seed:11})];
 const dragons=[0x4ddc7a,0xff6b6b,0x52b8ff].map(c=>{const g=new THREE.Group();g.add(box(.45,.38,.6,c,.17));g.add(at(box(.42,.36,.38,c,.14),0,.3,.34));for(const x of [-.1,.1]){g.add(at(ball(.055,0x14102b),x,.36,.54));g.add(at(cyl(0,.05,.18,0xfff2c0),x,.55,.32))}const wings=[-1,1].map(s=>{const w=new THREE.Group();w.add(at(box(.5,.06,.32,c,.03),s*.27,0,0));g.add(at(w,s*.2,.14,-.05));return w});g.add(at(box(.14,.14,.45,c,.06),0,-.05,-.45));scene.add(g);return {g,wings}});
 others.forEach(o=>scene.add(o));
 const day=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false}));scene.add(day);const days=new Map();
 const dayTex=n=>{if(!days.has(n))days.set(n,canvasTex(512,160,g=>{g.font='110px LG';g.textAlign='center';g.textBaseline='middle';g.lineWidth=20;g.strokeStyle='#14102b';g.lineJoin='round';g.strokeText('DAY '+n,256,86);g.fillStyle='#8fe9ff';g.fillText('DAY '+n,256,86)}));return days.get(n)};
 const blanket=box(1.0,.42,.9,0x5ac8fa,.18);scene.add(blanket);
 const spots=[[-2.4,0,-.4,.55],[2.4,0,-.4,-.55],[.9,0,-2.2,-.15]];
 return (i,u,p,t)=>{
  const e=ease(p);let cam;W.sky('day');
  const lamp=v=>lamps.forEach(l=>{l.b.material.emissiveIntensity=v;l.s.material.opacity=.6*v});lamp(1);
  day.visible=false;blanket.visible=false;star.visible=false;sl.intensity=0;trail.forEach(s=>s.visible=false);cracks.visible=false;egl.material.opacity=0;em.emissive.set(0);
  hero.visible=true;hero.position.set(0,0,.8);hero.rotation.set(0,0,0);pose(hero,t,{hold:1,face:'smile'});
  egg.visible=true;egg.scale.setScalar(1);egg.children.forEach(c=>{if(c.name==='spot')c.visible=i<5});egg.rotation.set(0,0,0);
  const holdEgg=()=>{const a=hero.rotation.y;egg.position.set(hero.position.x+Math.sin(a)*.78,1.38+hero.userData.body.position.y,hero.position.z+Math.cos(a)*.78)};
  others.forEach((o,k)=>{o.visible=true;const s=spots[k];o.position.set(s[0],s[1],s[2]);o.rotation.set(0,s[3],0);pose(o,t,{face:'happy'})});
  const pets=(vis=true)=>dragons.forEach((d,k)=>{d.g.visible=vis;const o=others[k];d.g.position.set(o.position.x+(k===0?-.75:.75),2.55+Math.sin(t*3+k*2)*.16,o.position.z+.2);d.g.rotation.y=o.rotation.y;d.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*14+k)*.6)});
  pets();holdEgg();
  if(i===0){const q=ease((p-.45)/.3);pose(hero,t,{hold:1,face:q>.5?'sad':'happy',nod:q*.25});cam={pos:[lerp(-2,0,q),lerp(4,2.6,q),lerp(11.5,6.4,q)],look:[0,lerp(1.6,1.6,q),lerp(-.3,.8,q)]}}
  else if(i===1){others.forEach((o,k)=>{o.position.set([-1.75,1.75,.9][k],0,[.2,.2,-1.3][k]);o.rotation.y=[.8,-.8,-.2][k];pose(o,t,{face:'laugh'})});pets();pose(hero,t,{hold:1,face:'sad',nod:.25});holdEgg();cam={pos:[lerp(.5,-.5,e),2.8,lerp(9.6,8.6,e)],look:[0,1.55,0]}}
  else if(i===2){others.forEach(o=>o.visible=false);pets(false);const c=(u*.9)%1;W.sky(['day','sunset','night','sunset'][Math.floor(u*3.6)%4],['sunset','night','sunset','day'][Math.floor(u*3.6)%4],(u*3.6)%1);
   hero.rotation.y=.25;pose(hero,t,{sit:1,hold:.75,face:'happy',nod:.15});egg.position.set(.22,.92,1.6);blanket.visible=true;blanket.position.set(.22,.62,1.6);
   day.visible=true;const n=1+Math.min(29,Math.floor(p*1.25*29));day.material.map=dayTex(n);day.position.set(0,3.0,.8);day.scale.set(2.4,.75,1);cam={pos:[lerp(1.4,.3,e),2.4,lerp(7.2,6,e)],look:[.1,1.65,1]}}
  else if(i===3){const k=ease((u-.35)/.5);W.sky('night','dark',k);lamp(u<.35?1:(u<.9?(Math.sin(u*45)>0?1:0):0));others.forEach(o=>pose(o,t,{face:u>.6?'scared':'smile'}));pose(hero,t,{hold:1,face:u>.6?'scared':'smile'});cam={pos:[0,lerp(3,4.2,e),lerp(8.6,12,e)],look:[0,1.6,0]}}
  else if(i===4){W.sky('dark');lamp(0);others.forEach((o,k)=>{o.position.set([-1.6,1.6,.2][k]+Math.sin(u*1.2+k*2)*.5,0,[.6,-.2,-1.6][k]);o.rotation.y=Math.sin(u*2+k*2)*1.4;pose(o,t,{face:'scared',walk:.6,look:Math.sin(u*3+k)*.8})});pets(false);hero.visible=false;egg.visible=false;cam={pos:[lerp(-1.2,1.2,e),3,9.4],look:[0,1.4,0]}}
  else if(i===5){W.sky('dark');lamp(0);others.forEach(o=>o.visible=false);pets(false);const k=ease(p*1.3);pose(hero,t,{hold:1,face:'wow',nod:.2});holdEgg();em.emissive.set(0xffb728).multiplyScalar(k);egl.material.opacity=.8*k;cracks.visible=p>.35;egg.rotation.z=Math.sin(u*28)*.13*k;sl.intensity=0;
   star.visible=true;star.scale.setScalar(.01);star.position.copy(egg.position);sl.intensity=4*k;sg.material.opacity=0;cam={pos:[0,2.1,lerp(6.4,4.6,e)],look:[0,1.75,1]}}
  else if(i===6){W.sky('dark');lamp(0);others.forEach(o=>o.visible=false);pets(false);const k=ease(u/.8);pose(hero,t,{hold:1,face:'happy',nod:-.25});holdEgg();egg.scale.setScalar(Math.max(.001,1-k*1.4));egg.visible=k<.7;
   star.visible=true;star.position.set(0,lerp(1.4,3.6,k)+Math.sin(t*3)*.08,1.6);star.scale.setScalar(lerp(.2,1,k));star.rotation.y=(1-k)*12+Math.sin(t*2)*.3;sg.material.opacity=.75;sl.intensity=9;
   for(let n=0;n<14;n++){const s=trail[n],a=n/14*6.28,q=clamp(u/1.1);s.visible=q<1;s.position.set(Math.cos(a)*q*2.4,1.6+Math.sin(a)*q*2.4,1.6);s.material.opacity=1-q}cam={pos:[.3,2.3,lerp(7.6,8.8,e)],look:[0,2.3,1.2]}}
  else if(i===7){const k=ease(p*1.25);W.sky('dark','day',ease((p-.35)/.55));lamp(ease((p-.3)*4));others.forEach(o=>pose(o,t,{face:p>.4?'wow':'scared',nod:-.35*k}));pets(false);hero.position.set(0,0,1.4);pose(hero,t,{face:'happy',nod:-.35,cheer:.8*ease(u*2)});egg.visible=false;
   star.visible=true;const y=lerp(3.6,7.6,k);star.position.set(Math.sin(u*2.5)*.6*(1-k),y,lerp(1.6,-1,k));star.scale.setScalar(lerp(1,1.6,k));sg.material.opacity=.8;sl.intensity=lerp(16,60,k);
   trail.forEach((s,n)=>{const q=clamp(k-n*.018);s.visible=q>0&&k<.99;s.position.set(Math.sin(u*2.5-n*.15)*.6*(1-q),lerp(3.6,7.6,q)-.3,lerp(1.6,-1,q));s.material.opacity=(1-n/24)*.8});
   cam={pos:[0,lerp(2.6,3.4,e),lerp(8,14,e)],look:[0,lerp(2.4,3.6,e),0]}}
  else if(i===8){egg.visible=false;others.forEach((o,k)=>{o.position.set([-1.45,1.45,.0][k],0,[.5,.5,-.6][k]);o.rotation.y=[.3,-.3,0][k];pose(o,t,{face:'happy',wave:k===1?0:.9,cheer:k===1?.8:0})});pets();hero.visible=false;star.visible=true;star.position.set(0,3.75,-1);sg.material.opacity=.7;sl.intensity=8;cam={pos:[lerp(-.8,.8,e),2.7,lerp(11,10,e)],look:[0,2.1,0]}}
  else{others.forEach((o,k)=>{o.position.set([-2.6,2.6,1.6][k],0,[-1.8,-1.8,-3][k])});pets();hero.rotation.y=0;pose(hero,t,{face:'smile',wave:.8});egg.visible=false;star.visible=true;star.position.set(-1.0,2.3+Math.sin(t*3)*.14,1.2);star.scale.setScalar(.8);star.rotation.y=Math.sin(t*2)*.3;sg.material.opacity=.55;sl.intensity=4;cam={pos:[0,2.4,lerp(9,7.8,e)],look:[-.25,1.75,.8]}}
  return cam}}
