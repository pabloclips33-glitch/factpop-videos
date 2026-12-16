import * as E from './engine.js';
const {THREE,W,H,clamp,ease}=E;
const name=new URLSearchParams(location.search).get('s');
const data=await (await fetch(`out/${name}.json`)).json();
await document.fonts.load('80px LG');
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,W/H,.1,300);
const story=(await import(`./${name}.js`)).default(scene);
const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');
function chunks(words){const c=[];let cur=[];for(const w of words){cur.push(w);if(cur.length>=3||/[.,:!?]$/.test(w.w)){c.push(cur);cur=[]}}if(cur.length)c.push(cur);return c}
const caps=data.sents.flatMap(s=>chunks(s.words));
function caption(t){
 let k=-1;caps.forEach((c,i)=>{if(t>=c[0].s-.04)k=i});if(k<0)return;const c=caps[k];if(t>c[c.length-1].e+.35)return;
 let size=96;const txt=c.map(w=>w.w.toUpperCase());const width=()=>{g.font=`${size}px LG`;return g.measureText(txt.join(' ')).width};
 let lines=[c.map((_,i)=>i)];
 if(width()>880){const m=Math.ceil(c.length/2);lines=[lines[0].slice(0,m),lines[0].slice(m)]}
 g.font=`${size}px LG`;
 while(Math.max(...lines.map(l=>g.measureText(l.map(i=>txt[i]).join(' ')).width))>880){size-=4;g.font=`${size}px LG`}
 const pop=1+.12*(1-ease((t-c[0].s+.04)/.14));
 g.save();g.translate(W/2,1430);g.scale(pop,pop);g.textBaseline='middle';g.lineJoin='round';
 lines.forEach((l,j)=>{const sp=g.measureText(' ').width;let x=-g.measureText(l.map(i=>txt[i]).join(' ')).width/2;const y=(j-(lines.length-1)/2)*size*1.12;
  for(const i of l){const on=t>=c[i].s&&(i===c.length-1||t<c[i+1].s);g.lineWidth=size*.22;g.strokeStyle='#14102b';g.strokeText(txt[i],x,y+5);g.strokeText(txt[i],x,y);g.fillStyle=on?'#ffe23d':'#fff';g.fillText(txt[i],x,y);x+=g.measureText(txt[i]).width+sp}});
 g.restore()}
window.frame=(t,q=.93)=>{
 let i=0;data.sents.forEach((s,k)=>{if(t>=s.start-.12)i=k});
 const s=data.sents[i],a=i?s.start-.12:0,b=i+1<data.sents.length?data.sents[i+1].start-.12:data.total;
 const u=t-a,p=clamp(u/(b-a));
 const c=story(i,u,p,t,data.sents,data.env?.[Math.floor(t*30)]||0);
 cam.position.set(...c.pos);cam.fov=c.fov||40;cam.updateProjectionMatrix();cam.lookAt(...c.look);
 r.render(scene,cam);g.drawImage(r.domElement,0,0);
 if(c.overlay)c.overlay(g);
 caption(t);
 return out.toDataURL('image/jpeg',q)};
window.total=data.total;window.sents=data.sents;window.ready=true;
