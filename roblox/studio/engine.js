import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const W=1080,H=1920;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
export const lerp=(a,b,x)=>a+(b-a)*x;
export const rnd=(n)=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
export const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o});
export function box(w,h,d,c,r=.08,o={}){const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),c.isMaterial?c:mat(c,o));m.castShadow=m.receiveShadow=true;return m}
export function ball(r,c,o={}){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),mat(c,o));m.castShadow=true;return m}
export function cyl(a,b,h,c,o={}){const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,32),mat(c,o));m.castShadow=m.receiveShadow=true;return m}
export const at=(o,x,y,z)=>{o.position.set(x,y,z);return o};
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const glowTex=canvasTex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
export function glow(color,size,opacity=.8){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,opacity,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(size,size,1);return s}
function face(kind,open=0){return canvasTex(256,220,g=>{
 g.lineCap='round';g.strokeStyle=g.fillStyle='#2a1b17';g.lineWidth=11;
 for(const x of [72,184]){
  if(kind==='sleep'||kind==='blink'){g.beginPath();g.arc(x,82,24,.15*Math.PI,.85*Math.PI);g.stroke();continue}
  const big=kind==='wow'||kind==='scared';
  g.beginPath();g.ellipse(x,88,big?30:25,big?38:32,0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(x+8,75,big?12:10,0,7);g.fill();g.beginPath();g.arc(x-9,101,5,0,7);g.fill();g.fillStyle='#2a1b17';
  if(kind==='sad'||kind==='scared'){const s=x<128?1:-1;g.beginPath();g.moveTo(x-28*s,48);g.lineTo(x+24*s,30);g.stroke()}
 }
 g.beginPath();
 if(open){const h=[0,9,18,28][open];g.ellipse(128,166,21+open*4,h,0,0,7);g.fill();if(open>1){g.fillStyle='#ff7d8a';g.beginPath();g.ellipse(128,166+h*.5,13+open*2,h*.34,0,0,7);g.fill()}}
 else if(kind==='happy'){g.moveTo(84,150);g.quadraticCurveTo(128,218,172,150);g.closePath();g.fill();g.fillStyle='#ff7d8a';g.beginPath();g.ellipse(128,173,21,9,0,0,7);g.fill()}
 else if(kind==='wow'||kind==='scared'){g.ellipse(128,170,20,25,0,0,7);g.fill()}
 else if(kind==='sad'){g.arc(128,196,36,1.2*Math.PI,1.8*Math.PI);g.stroke()}
 else if(kind==='laugh'){g.moveTo(76,146);g.lineTo(180,146);g.quadraticCurveTo(128,235,76,146);g.fill()}
 else {g.arc(128,135,42,.25*Math.PI,.75*Math.PI);g.stroke()}
 g.fillStyle='rgba(255,90,110,.35)';for(const x of [34,222]){g.beginPath();g.ellipse(x,140,24,15,0,0,7);g.fill()}
})}
const FACES={};for(const k of ['happy','smile','sad','wow','scared','sleep','blink','laugh'])for(let o=0;o<4;o++)FACES[o?k+o:k]=face(k,o);
export function person({shirt=0x2fbf9f,pants=0x39406b,skin=0xf2b98f,hair=0x5a3522,style=0,emblem=true,seed=1}={}){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const hips=.85,knees=[],elbows=[];
 const joint=(parent,y)=>{const j=new THREE.Group();j.position.y=y;parent.add(j);return j};
 const leg=x=>{const p=new THREE.Group();at(p,x,hips,0);p.add(at(box(.36,.48,.4,pants,.12),0,-.2,0));const k=joint(p,-.41);k.add(at(box(.345,.44,.385,pants,.11),0,-.17,0));k.add(at(box(.4,.2,.52,0xf4f1ea,.08),0,-.35,.05));knees.push(k);body.add(p);return p};
 const legs=[leg(-.22),leg(.22)];
 body.add(at(box(.92,.95,.5,shirt,.16),0,hips+.47,0));
 if(emblem){const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.075:.17;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(0xffe27a));body.add(at(m,0,hips+.52,.256))}
 const arm=x=>{const p=new THREE.Group();at(p,x,hips+.86,0);p.add(at(box(.27,.46,.3,shirt,.12),0,-.16,0));const e=joint(p,-.34);e.add(at(box(.255,.24,.28,shirt,.1),0,-.06,0));e.add(at(box(.245,.3,.265,skin,.12),0,-.26,0));elbows.push(e);body.add(p);return p};
 const arms=[arm(-.6),arm(.6)];
 const head=new THREE.Group();at(head,0,hips+.95,0);body.add(head);
 head.add(at(box(1.0,.9,.86,skin,.3),0,.46,0));
 const fm=new THREE.MeshBasicMaterial({map:FACES.smile,transparent:true,depthWrite:false,toneMapped:false});
 head.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.84,.72),fm),0,.43,.436));
 head.add(at(box(1.08,.3,.96,hair,.14),0,.9,-.03));head.add(at(box(1.08,.62,.3,hair,.12),0,.6,-.36));
 if(style===0){for(let i=0;i<4;i++){const s=box(.3,.26,.3,hair,.11);at(s,-.36+i*.24,1.02+.04*(i%2),.28);s.rotation.z=.25-i*.12;head.add(s)}}
 if(style===1){head.add(at(ball(.27,hair),0,.82,-.66));head.add(at(box(.2,.5,.6,hair,.09),-.49,.6,-.02));head.add(at(box(.2,.5,.6,hair,.09),.49,.6,-.02))}
 if(style===2){head.add(at(box(1.12,.3,1.0,shirt,.14),0,1.02,-.02));head.add(at(box(.76,.09,.45,shirt,.04),0,.92,.6))}
 g.userData={body,legs,knees,arms,elbows,head,fm,seed};return g}
export function pose(p,t,{face='smile',talk=0,walk=0,wave=0,hold=0,sit=0,jump=0,cheer=0,reach=0,gesture=0,look=0,nod=0,droop=0}={}){
 const u=p.userData,br=Math.sin(t*2.4+u.seed)*.012;
 const blink=((t+u.seed*1.37)%3.3)<.11&&!['sleep','laugh'].includes(face);
 const open=talk>.5?3:talk>.26?2:talk>.08?1:0;
 u.fm.map=FACES[open?face+open:blink?'blink':face];
 const ph=t*9+u.seed,s=Math.sin(ph)*walk,c=Math.cos(ph);
 u.legs.forEach((l,i)=>{const d=i?-1:1;l.rotation.set(d*s*.6-sit*2.0,0,0);u.knees[i].rotation.x=walk*Math.max(0,-d*c)*1.1+sit*1.7+jump*.8});
 const idle=Math.sin(t*1.8+u.seed)*.04,g=gesture*(.5+talk*.7);
 u.arms.forEach((a,i)=>{const d=i?1:-1;a.rotation.set(-d*-s*.6-hold*.7-sit*.45-(i?0:g*.55)-(i?reach*1.35:0),0,d*(.07+idle+cheer*2.5)+(i?wave*2.3:0));
  u.elbows[i].rotation.set(-.14-walk*.45-hold*.9-sit*.3-(i?0:g*1.0)-cheer*.25,0,i?wave*(.35+Math.sin(t*11)*.45):0)});
 u.body.position.y=Math.abs(c)*walk*.06+br+jump-sit*.55+(face==='laugh'?Math.abs(Math.sin(t*14+u.seed))*.07:0);
 u.body.rotation.x=walk*.06+talk*.025;
 u.head.rotation.set(nod+droop*.3+Math.sin(t*1.7+u.seed)*.025-talk*.09,look,droop*.12+Math.sin(t*1.3+u.seed*2)*.025+talk*Math.sin(t*5)*.04)}
export function tree(x,z,s=1,leaf=0x4cc06a){const g=new THREE.Group();g.add(at(cyl(.18,.26,1.4,0x8a5a3b),0,.7,0));for(const [a,b,c,r] of [[0,2,0,.95],[-.55,1.65,.1,.6],[.55,1.75,-.1,.65],[0,2.65,0,.6]]){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),mat(leaf,{flatShading:true}));m.castShadow=true;g.add(at(m,a,b,c))}g.scale.setScalar(s);return at(g,x,0,z)}
export function island(scene,{top=0x6fd06a,side=0xa9724a,r=14}={}){
 const a=cyl(r,r,.6,top);a.castShadow=false;scene.add(at(a,0,-.3,0));scene.add(at(cyl(r*.97,r*.55,5,side),0,-3.1,0));
 const tile=mat(new THREE.Color(top).multiplyScalar(.88));
 for(let i=0;i<150;i++){const a2=rnd(i)*7,d=Math.sqrt(rnd(i+50))*(r-.8);const m=box(.12,.16+rnd(i+9)*.14,.12,tile,.04);m.castShadow=false;scene.add(at(m,Math.cos(a2)*d,.06,Math.sin(a2)*d))}
 for(let i=0;i<40;i++){const a2=rnd(i+200)*7,d=3.4+rnd(i+300)*(r-4.5),x=Math.cos(a2)*d,z=Math.sin(a2)*d;scene.add(at(ball(.09,[0xfff07a,0xff8fc7,0xffffff,0x9ad8ff][i%4]),x,.2,z))}}
export function world(scene){
 const u={top:{value:new THREE.Color()},bot:{value:new THREE.Color()}};
 const sky=new THREE.Mesh(new THREE.SphereGeometry(150,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 p;void main(){float h=smoothstep(-.08,.45,normalize(p).y);gl_FragColor=vec4(mix(bot,top,h),1.);\n#include <colorspace_fragment>\n}'}));
 scene.add(sky);
 const hemi=new THREE.HemisphereLight(0xffffff,0x88a070,1.3);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff0d8,2.4);sun.position.set(6,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=4;scene.add(sun,sun.target);
 const rim=new THREE.DirectionalLight(0x9fc4ff,1.0);rim.position.set(-8,6,-7);scene.add(rim);
 const clouds=new THREE.Group();const cm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.92,fog:false});
 for(let i=0;i<14;i++){const c=new THREE.Group();for(let j=0;j<4;j++){const m=new THREE.Mesh(new THREE.SphereGeometry(2+rnd(i*7+j)*1.6,16,10),cm);m.scale.y=.6;c.add(at(m,j*2.4-3.6,rnd(i+j*3),rnd(j+i*5)))}const a=i/14*6.283;at(c,Math.cos(a)*70,3+rnd(i)*26,Math.sin(a)*70);clouds.add(c)}scene.add(clouds);
 const sg=new THREE.BufferGeometry(),pts=[];for(let i=0;i<700;i++){const a=rnd(i)*6.283,y=rnd(i+999)*.9+.03,r=Math.sqrt(1-y*y);pts.push(Math.cos(a)*r*120,y*120,Math.sin(a)*r*120)}sg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:3,sizeAttenuation:false,fog:false,transparent:true}));scene.add(stars);
 scene.fog=new THREE.Fog(0xbfe4ff,30,90);
 const P={day:[0x2f86e8,0xbfe8ff,1.35,2.4,.92,0,0xffffff,0xfff0d8],sunset:[0x5b4bb5,0xffb37a,1.0,2.0,.7,.15,0xffd6c4,0xffb070],night:[0x0a1038,0x2b3a7a,.6,.8,.12,1,0x8fa4ff,0xaabfff],dark:[0x02030a,0x0a0d20,.45,.35,0,.25,0x5566aa,0x6070b0],red:[0x3a1550,0xff7a45,.95,1.9,.35,.3,0xffc0a0,0xffa060]};
 let cur;
 return {sun,sky(a,b=a,x=0){const A=P[a],B=P[b],n=k=>lerp(A[k],B[k],x),c=(k,o)=>o.set(A[k]).lerp(new THREE.Color(B[k]),x);
  c(0,u.top.value);c(1,u.bot.value);scene.fog.color.copy(u.bot.value);hemi.intensity=n(2);sun.intensity=n(3);cm.opacity=n(4);stars.material.opacity=n(5);stars.visible=n(5)>0;c(6,hemi.color);c(7,sun.color)}}}
