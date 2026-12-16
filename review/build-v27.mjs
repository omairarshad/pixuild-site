// Read-only preview. Reuse the V24 file router, form guard and admin exclusion.
import {readFileSync, writeFileSync, readdirSync} from "node:fs";
const file=p=>new URL("../"+p,import.meta.url);
const read=p=>readFileSync(file(p),"utf8").replaceAll("\r\n","\n");
const json=data=>JSON.stringify(data).replaceAll("<","\\u003c");
const old=read("review/Pixuild-V24-Preview.html");
const source=Object.fromEntries(["config.js","assets/react-Bs-AIbVQ.js","assets/motion-DmON7mEJ.js",
 "assets/supabase-VNYMgKPL.js","assets/index-pixuild-v27.js","assets/pixuild-v7/hero-v26.js"]
 .map(path=>[path.split("/").pop(),read(path)]));
const files={};
for(const folder of ["images","assets/pixuild-v7/media"]){
  for(const name of readdirSync(file(folder))){
    if(name==="drawing-desk.svg"||!/\.(webp|svg|mp4)$/.test(name)||name.endsWith("-mobile.mp4"))continue;
    const path=folder+"/"+name;
    files["/"+path]=readFileSync(file(path)).toString("base64");
  }
}
const css=read("assets/pixuild-v27.css").replace('@import "./pixuild-v24.css";',()=>read("assets/pixuild-v24.css"));
const bootstrap=old.slice(old.lastIndexOf("<script>"))
  .replace(/const BASE=.*;/,"")
  .replace(/window.PIXUILD_REVIEW_LOTTERY=.*\nconst btn=.*\n/,"")
  .replaceAll("pixuild-v24-review","pixuild-v27-review")
  .replace('behavior:"smooth"','behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"')
  .replace(/classic\(sources\["hero-.*\n/,"classic(sources['hero-v26.js'].replace(/const base = .*\\n\\s*const asset = .*;/,\"const asset = name => window.pxFile('/assets/pixuild-v7/media/'+name);\"));\n")
  .replace("index-pixuild-v21","index-pixuild-v27")
  .replace(/app=app\.replace\(\/.*\napp=app\.split.*\napp=app\.replaceAll.*\n/,
    "app=app.replace('const [failed, setFailed]', 'src=window.pxFile(src);const [failed, setFailed]').replace('src:\"/images/pixuild-brand-system.webp\"','src:window.pxFile(\"/images/pixuild-brand-system.webp\")');\n");
const guarded=bootstrap.replace('url.includes("send-enquiry.php")','url.includes("send-enquiry.php")||url.includes("send-nomination.php")');
const page='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Pixuild V27.1</title><style>'+css+'</style></head><body><div id="root"></div><p hidden role="alert" id="review-error"></p>'+
  '<script type="application/json" id="px-sources">'+json(source)+'</script>'+
  '<script type="application/json" id="px-media">'+json(files)+'</script>'+
  '<script>const media=JSON.parse(document.getElementById("px-media").textContent), cache={};'+
  'window.pxFile=key=>{if(!media[key])return key;const type=key.endsWith(".mp4")?"video/mp4":key.endsWith(".svg")?"image/svg+xml":"image/webp";return cache[key]??=URL.createObjectURL(new Blob([Uint8Array.from(atob(media[key]),v=>v.charCodeAt(0))],{type}))};</script>'+
  guarded;
if(!bootstrap.includes('url.includes("send-enquiry.php")')||bootstrap.includes("LIVE+")||bootstrap.includes("const btn="))throw Error("Review guard mismatch");
writeFileSync(process.argv[2]||"Pixuild-V27.1-Preview.html",page);
