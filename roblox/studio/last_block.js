import {THREE,person,pose,box,cyl,ball,at,mat,glow,canvasTex,world,ease,lerp,clamp,rnd} from './engine.js';
export default function(scene){
 const W=world(scene);
 const lavaTex=canvasTex(512,512,g=>{g.fillStyle='#ff5a14';g.fillRect(0,0,512,512);for(let i=0;i<260;i++){const x=rnd(i)*512,y=rnd(i+400)*512,r=8+rnd(i+800)*34;g.fillStyle=['#ffb020','#ff7a18','#e23a0c','#ffd34a'][i%4];for(const dx of [-512,0,512])for(const dy of [-512,0,512]){g.beginPath();g.arc(x+dx,y+dy,r,0,7);g.fill()}}});
 lavaTex.wrapS=lavaTex.wrapT=THREE.RepeatWrapping;lavaTex.repeat.set(9,9);
 const lava=new THREE.Mesh(new THREE.PlaneGeometry(220,220),new THREE.MeshBasicMaterial({map:lavaTex}));lava.rotation.x=-Math.PI/2;scene.add(lava);
 const sparks=Array.from({length:45},(_,i)=>{const s=glow(0xffb040,.3,.9);scene.add(s);return s});
 const pillar=(x,z,top,w,d,c)=>{const g=new THREE.Group();g.add(at(box(w*.7,top+6,d*.7,0x4b3f6b,.2),0,-(top+6)/2-.4,0));g.add(at(box(w,.5,d,c,.14),0,-.25,0));scene.add(at(g,x,top,z));return g};
 const Y=3;pillar(-2,0,Y,2.8,2.6,0x5ac8fa);pillar(3.6,0,Y,2.8,2.6,0x7ee07a);pillar(-2.2,2.7,Y-1.8,1.7,1.7,0xc79bff);
 for(let i=0;i<22;i++){const a=rnd(i)*6.28,d=16+rnd(i+3)*22,h=rnd(i+7)*7;pillar(Math.cos(a)*d,Math.sin(a)*d-6,h,1.5+rnd(i+1)*2,1.5+rnd(i+2)*2,[0x5ac8fa,0x7ee07a,0xc79bff,0xffd23f][i%4])}
 const flag=new THREE.Group();flag.add(at(cyl(.07,.07,3,0xf4f4f4),0,1.5,0));const cloth=box(1.2,.75,.08,0xff3f66,.03);flag.add(at(cloth,.62,2.6,0));scene.add(at(flag,4.3,Y,-.7));flag.add(at(glow(0xfff2a0,1,.8),0,3.05,0));
 const block=(c)=>{const g=new THREE.Group();g.add(box(.9,.9,.9,c,.12,{emissive:new THREE.Color(c).multiplyScalar(.18)}));g.add(at(box(.5,.08,.5,0xffffff,.03),0,.45,0));scene.add(g);return g};
 const last=block(0xffc629);
 const bridge=[0xff6b6b,0x5ac8fa,0x7ee07a,0xc79bff].map(block);
 const hero=person({shirt:0x2f7df0,hair:0x2b1c14,style:1,skin:0xc98a63,seed:3});scene.add(hero);
 const noob=person({shirt:0xb7bcc8,pants:0x676c7d,hair:0xe0a843,emblem:false,seed:8});scene.add(noob);
 const bag=new THREE.Group();bag.add(box(.7,.7,.34,0xff8a3d,.14));const flap=box(.72,.2,.38,0xd95f1c,.08);bag.add(at(flap,0,.36,0));noob.userData.body.add(at(bag,0,1.35,-.44));
 const conf=Array.from({length:110},(_,i)=>{const m=box(.13,.02,.09,[0xff3f66,0xffd23f,0x5ac8fa,0x7ee07a][i%4],.005);m.castShadow=false;scene.add(m);return m});
 return (i,u,p,t)=>{
  const e=ease(p);let cam;W.sky('red');
  lava.position.y=Math.min(.2+t*.04,.9)+Math.sin(t*1.5)*.04;lavaTex.offset.set(t*.012,t*.007);
  sparks.forEach((s,k)=>{const q=(t*(.12+rnd(k)*.15)+rnd(k+5))%1;s.position.set((rnd(k+1)-.5)*18,lava.position.y+q*6,(rnd(k+2)-.6)*14);s.material.opacity=Math.sin(q*Math.PI)});
  bridge.forEach(b=>b.visible=false);conf.forEach(c=>c.visible=false);
  hero.visible=noob.visible=true;hero.position.set(-1.7,Y,0);hero.rotation.set(0,.5,0);noob.position.set(-2.2,Y-1.8,2.7);noob.rotation.set(0,.2,0);flap.rotation.x=0;flap.position.set(0,.36,0);
  pose(noob,t,{face:'sad'});
  const held=()=>{last.visible=true;last.scale.setScalar(.75);const a=hero.rotation.y;last.position.set(hero.position.x+Math.sin(a)*.82,hero.position.y+1.3+hero.userData.body.position.y,hero.position.z+Math.cos(a)*.82);last.rotation.set(0,a,0)};
  const placed=()=>{last.visible=true;last.scale.setScalar(1);last.position.set(-2.1,Y-1.35,1.55);last.rotation.set(0,0,0)};
  if(i===0){pose(hero,t,{hold:1,face:'scared'});held();const a=lerp(-.6,.15,e),d=lerp(14,9.5,e);cam={pos:[Math.sin(a)*d-.6,Y+lerp(5,3.2,e),Math.cos(a)*d],look:[-1.3,Y+.4,0]}}
  else if(i===1){hero.position.set(-1.0,Y,.1);hero.rotation.y=lerp(.4,1.5,ease(u*1.6));pose(hero,t,{hold:1,face:'happy'});held();const x=lerp(-.7,3.7,ease((u-.5)/1.3));cam={pos:[x-1.8,Y+3.4,10.5],look:[x,Y+1,0]}}
  else if(i===2){hero.position.set(-1.6,Y,.6);hero.rotation.y=-.2;pose(hero,t,{hold:1,face:'wow',nod:.4});held();pose(noob,t,{face:'sad',wave:1,look:-.1});noob.rotation.y=.35;cam={pos:[lerp(1.8,1.0,e),Y+2.6,lerp(11,9.8,e)],look:[-1.8,Y-.1,1.2]}}
  else if(i===3){hero.visible=false;last.visible=false;pose(noob,t,{face:'scared',nod:-.2});noob.rotation.y=.25;cam={pos:[-1.6,Y+.6,lerp(8.8,7.4,e)],look:[-2.2,Y-.15,2.7]}}
  else if(i===4){noob.visible=false;hero.rotation.y=.25;pose(hero,t,{hold:1,face:'sad',nod:.22,look:Math.sin(u*2.6)*.35});held();cam={pos:[-1.3,Y+2.2,lerp(6.2,4.8,e)],look:[-1.65,Y+1.75,0]}}
  else if(i===5){hero.position.set(-1.9,Y,.7);hero.rotation.y=0;const k=ease(u/1.2);pose(hero,t,{hold:1-k*.55,face:'happy',nod:.3*k});held();if(k>0){last.position.lerp(new THREE.Vector3(-2.1,Y-1.35,1.55),k);last.position.y+=Math.sin(k*3.14)*.7;last.scale.setScalar(lerp(.75,1,k))}pose(noob,t,{face:u>1?'wow':'sad',nod:-.25});cam={pos:[lerp(5,4,e),Y+2.2,lerp(8.4,7.6,e)],look:[-2,Y-.05,1.5]}}
  else if(i===6){placed();hero.position.set(-.9,Y,-.2);hero.rotation.y=-.5;pose(hero,t,{face:'smile',look:-.2});
   const k=clamp(u/1.2),a=clamp(k*2),b=clamp(k*2-1);
   noob.position.set(-2.2+b*.1,k<.5?lerp(Y-1.8,Y-.9,a):lerp(Y-.9,Y,b),k<.5?lerp(2.7,1.55,a):lerp(1.55,.5,b));noob.position.y+=Math.sin((k<.5?a:b)*3.14)*.8;noob.rotation.y=k<1?Math.PI:lerp(Math.PI,.35,ease((u-1.2)*2.5));
   pose(noob,t,{face:'happy',jump:0});flap.rotation.x=-ease((p-.7)*4)*1.7;cam={pos:[lerp(2.4,.6,e),Y+2.8,lerp(10,8,e)],look:[-1.6,Y+.6,.8]}}
  else if(i===7){placed();hero.position.set(-1.9,Y,-.1);hero.rotation.y=.9;pose(hero,t,{face:'wow'});noob.position.set(-.8,Y,.55);noob.rotation.y=-.45;flap.position.y=.45;flap.rotation.x=-1.7;pose(noob,t,{face:p<.5?'happy':'sad',look:.2});
   bridge.forEach((b,k)=>{const q=ease((u-.1-k*.22)/.75);if(q<=0)return;b.visible=true;b.scale.setScalar(.3+.7*q);b.position.set(lerp(-.8,-.15+k*.78,q),lerp(Y+1.4,Y-.45,q)+Math.sin(q*3.14)*2,lerp(.1,0,q));b.rotation.set((1-q)*4,(1-q)*3,0)});
   cam={pos:[lerp(.2,1.4,e),Y+3,lerp(12,13.5,e)],look:[0,Y+.7,0]}}
  else{placed();bridge.forEach((b,k)=>{b.visible=true;b.scale.setScalar(1);b.position.set(-.15+k*.78,Y-.45,0);b.rotation.set(0,0,0)});
   if(i===8){const k=ease(u/(1.6));[[hero,.35,0],[noob,-.45,1]].forEach(([o,z,n])=>{o.position.set(lerp(-1.3-n*.9,3.9-n*1.1,k),Y,z);o.rotation.y=k<1?Math.PI/2:.25;pose(o,t,{walk:k<1?1:0,face:'happy',cheer:k>=1?.9:0,jump:k>=1?Math.abs(Math.sin(u*9+n))*.3:0})});
    if(k>.85)conf.forEach((c,n)=>{c.visible=true;const q=(u*.45+rnd(n))%1;c.position.set(3+(rnd(n+1)-.5)*5,Y+5-q*5,(rnd(n+2)-.5)*3);c.rotation.set(t*4+n,t*3+n,n)});
    cam={pos:[lerp(-.5,3,e),Y+2.8,lerp(10.5,9,e)],look:[lerp(.8,3.2,e),Y+1.3,0]}}
   else{hero.position.set(3.95,Y,.45);noob.position.set(2.75,Y,.45);hero.rotation.y=-.12;noob.rotation.y=.12;pose(hero,t,{face:'smile'});pose(noob,t,{face:'happy',wave:.9});cam={pos:[3.35,Y+2,lerp(8,6.6,e)],look:[3.35,Y+1.55,0]}}}
  return cam}}
