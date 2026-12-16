const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
(async()=>{
 const srv=http.createServer((q,s)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){s.statusCode=404;return s.end()}s.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');s.end(d)})}).listen(0,'127.0.0.1');
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const [name,mode]=process.argv.slice(2);
 const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?s=${name}`);await p.waitForFunction('window.ready',null,{timeout:90000});
 const total=await p.evaluate('window.total');
 const grab=async t=>Buffer.from((await p.evaluate(t=>window.frame(t),t)).split(',')[1],'base64');
 if(mode==='stills'){const S=await p.evaluate('window.sents');const t0=Date.now();for(let i=0;i<S.length;i++)fs.writeFileSync(`out/s_${name}_${i}.jpg`,await grab(S[i].start+(S[i].end-S[i].start)*.65));console.log('s/frame',(Date.now()-t0)/1000/S.length)}
 else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',`out/${name}.wav`,'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',`out/${name}.mp4`],{stdio:['pipe','inherit','inherit']});
  const N=Math.ceil(total*30);for(let i=0;i<N;i++){if(!ff.stdin.write(await grab(i/30)))await new Promise(r=>ff.stdin.once('drain',r));if(i%150===0)console.log(name,i,'/',N)}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',name)}
 await b.close();srv.close()})();
