const fs=require('fs');
const f='E:/opc1/public/bpco-mirror/index.html';
let c=fs.readFileSync(f,'utf8');
if(!c.includes('window.__bp_debug__')){
  const inj='<script>window.__bp_debug__=1;window.addEventListener("error",function(e){document.body.innerHTML="<pre style=\\"position:fixed;inset:0;z-index:999999;background:#111;color:#0f0;padding:16px;white-space:pre-wrap;overflow:auto;font:12px/1.5 monospace\\">ERROR: "+(e.message||"unknown")+"\\n"+(e.filename||"")+":"+(e.lineno||0)+":"+(e.colno||0)+"</pre>"});window.addEventListener("unhandledrejection",function(e){document.body.innerHTML="<pre style=\\"position:fixed;inset:0;z-index:999999;background:#111;color:#0f0;padding:16px;white-space:pre-wrap;overflow:auto;font:12px/1.5 monospace\\">REJECTION: "+String(e.reason&&e.reason.stack?e.reason.stack:e.reason)+"</pre>"});</script>';
  c=c.replace('<body>','<body>'+inj);
  fs.writeFileSync(f,c,'utf8');
  console.log('injected');
}else{console.log('exists')}
