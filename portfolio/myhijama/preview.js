/* Reference parent for the existing V18 child protocol. Prefer the current Wang Studio parent in V19. */
export function mountMyHijamaPreview(root, project) {
  if (!root || !project?.livePreview?.enabled || !project.published) return () => {};
  const options = project.livePreview;
  const url = new URL(options.url);
  const allowed = new Set(options.allowedOrigins);
  if (url.protocol !== 'https:' || !allowed.has(url.origin) || url.pathname !== '/' || url.search || url.hash) throw new Error('Invalid public preview URL');
  const channel = 'pixuild-preview-v18';
  const stage = document.createElement('div');
  stage.className = 'px-live-stage';
  const viewport = document.createElement('div');
  viewport.className = 'px-live-viewport';
  const frame = document.createElement('iframe');
  frame.title = project.title + ' live website preview';
  frame.loading = 'eager';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
  const status = document.createElement('p');
  status.className = 'px-live-status';
  status.setAttribute('role','status');
  status.textContent = 'Connecting to the live website…';
  const link = document.createElement('a');
  link.href = url.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Visit website';
  viewport.append(frame); stage.append(viewport); root.append(status,link,stage);
  let peer = null, height = 0, raf = 0, fallback = 0, retry = 0;
  const send = data => { if (peer) frame.contentWindow?.postMessage({channel,...data},peer); };
  const sync = () => {
    raf = 0;
    if (!peer || !height) return;
    const y = Math.max(0,Math.min(height-viewport.clientHeight,-stage.getBoundingClientRect().top));
    send({type:'scroll-to',y});
  };
  const queue = () => { if(!raf) raf=requestAnimationFrame(sync); };
  const offset = () => window.scrollY + stage.getBoundingClientRect().top;
  const hello = () => { for(const origin of allowed) frame.contentWindow?.postMessage({channel,type:'hello'},origin); };
  const onMessage = e => {
    if(e.source !== frame.contentWindow || !allowed.has(e.origin) || e.data?.channel !== channel) return;
    const d=e.data;
    if(d.type==='size' && Number.isFinite(d.height) && d.height>0 && d.height<=200000 && Number.isFinite(d.viewport) && d.viewport>0){
      peer=e.origin; height=Math.max(viewport.clientHeight,Math.ceil(d.height)); stage.style.height=height+'px';
      stage.classList.add('px-live-linked'); status.textContent='Live website preview';
      clearTimeout(fallback); clearInterval(retry); queue(); return;
    }
    if(e.origin!==peer || !height) return;
    if(d.type==='scroll' && Number.isFinite(d.y)){
      const y=Math.max(0,Math.min(height-viewport.clientHeight,d.y));
      if(Math.abs(window.scrollY-(offset()+y))>2) window.scrollTo({top:offset()+y,behavior:'instant'});
    }
    if(d.type==='edge' && Number.isFinite(d.delta)) window.scrollBy({top:Math.max(-viewport.clientHeight,Math.min(viewport.clientHeight,d.delta)),behavior:'instant'});
  };
  const onLoad = () => {peer=null;height=0;stage.style.height='';stage.classList.remove('px-live-linked');clearTimeout(fallback);clearInterval(retry);status.textContent='Connecting to the live website…';hello();retry=setInterval(hello,750);fallback=setTimeout(()=>{clearInterval(retry);if(!peer)status.textContent='Full-page sync unavailable. Scroll within the preview or visit the website.';},6000);};
  window.addEventListener('message',onMessage);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  frame.addEventListener('load',onLoad);
  frame.src=url.href;
  return () => {clearTimeout(fallback);clearInterval(retry);cancelAnimationFrame(raf);window.removeEventListener('message',onMessage);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);frame.removeEventListener('load',onLoad);stage.remove();status.remove();link.remove();};
}
