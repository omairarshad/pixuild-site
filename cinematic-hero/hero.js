/* Pixuild cinematic hero v6 — hillside plate, background-locked, 4K-derived, progress-retimed. */
(() => {
  const base = new URL('.', document.currentScript.src);
  const asset = name => new URL('media/'+name, base).href;
  const clamp = v => Math.max(0,Math.min(1,v));
  const timing = [0,0.10058,0.1653,0.23117,0.29891,0.3562,0.40381,0.45005,0.48427,0.52086,0.5927,0.66935,0.74372,0.79637,0.83688,0.85672,0.87315,0.88945,0.89989,0.9138,1];
  const visualTime = p => {const i=clamp(p)*(timing.length-1),a=Math.floor(i),b=Math.min(timing.length-1,a+1);return timing[a]+(timing[b]-timing[a])*(i-a);};
  // Tree plate is sampled from the existing, aligned disintegrated poster.
  // Coordinates are in half-resolution video space (958 x 540). The steel
  // support is absent until frame 128, then progressively enters the hillside.
  const treeOutline = 'M704 332 L729 317 L745 296 L766 286 L790 286 L802 282 L817 267 L840 265 L874 265 L887 281 L887 402 L704 402 Z';
  const supportHoles = [
    [128,'M747 255 L881 255 L881 300 L840 300 L812 293 L774 288 Z'],
    [129,'M747 255 L881 255 L881 350 L855 358 L820 345 L789 319 Z'],
    [130,'M747 255 L881 255 L881 374 L845 375 L808 346 L789 319 Z'],
    [131,'M747 255 L881 255 L881 387 L839 388 L805 345 L789 319 Z'],
    [132,'M747 255 L881 255 L881 387 L839 388 L805 345 L789 319 Z'],
    [134,'M747 255 L881 255 L881 382 L839 385 L805 345 L789 319 Z']
  ];
  const treeMask = hole => 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="958" height="540" viewBox="0 0 958 540"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="958" height="540"><path d="'+treeOutline+'" fill="white" filter="url(#f)"/>'+(hole?'<path d="'+hole+'" fill="black" filter="url(#f)"/>':'')+'</mask></defs><rect width="958" height="540" fill="white" mask="url(#m)"/></svg>')+'")';
  const treeMasks = [treeMask(''),...supportHoles.map(([,hole])=>treeMask(hole))];
  const icon = '<svg viewBox="0 0 100 45" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 35H96M11 35Q50 -25 89 35M15 35Q50 -14 85 35"/><path d="M26 35V17M38 35V8M50 35V5M62 35V8M74 35V17"/></g><path fill="currentColor" d="M3 32h9v9H3zM88 32h9v9h-9z"/></svg>';
  if(customElements.get('pixuild-cinematic-hero'))return;
  class PixuildHero extends HTMLElement {
    connectedCallback(){
      if(this._active)return;this._active=true;
      this.innerHTML=`<section class="px-film-stage" aria-labelledby="px-film-heading"><div class="px-film-art" aria-hidden="true"><img class="px-film-poster" src="${asset('tyne-start-v5.webp')}" alt="" fetchpriority="high" decoding="async"><video muted playsinline preload="none" tabindex="-1" disablepictureinpicture></video></div><div class="px-film-veil" aria-hidden="true"></div><div class="px-film-copy"><p class="px-film-kicker">A creative studio from Newcastle</p><h1 id="px-film-heading">From pixels to<br><span>built</span> experiences.</h1><p class="px-film-description">Branding, websites, and content,<br>built from the ground up.</p><div class="px-film-actions"><button class="px-film-play" type="button">Watch the build <span aria-hidden="true">↗</span></button></div><div class="px-film-local">${icon}<span>Inspired by Newcastle<br>and the Tyne Bridge</span></div></div><div class="px-film-controls"><div class="px-film-scroll"><span class="px-film-mouse" aria-hidden="true"></span><span>Scroll to build</span><span class="px-film-track" aria-hidden="true"><i></i></span></div><div class="px-film-end"><output aria-label="Construction stage">01 / 04</output><button type="button" class="px-film-skip">Skip <span aria-hidden="true">↓</span></button></div></div></section>`;
      const stage=this.querySelector('.px-film-stage'),v=this.querySelector('video'),poster=this.querySelector('img'),bar=this.querySelector('.px-film-track i'),out=this.querySelector('output'),play=this.querySelector('.px-film-play'),skip=this.querySelector('.px-film-skip');
      const treePlate=document.createElement('img');treePlate.className='px-film-tree-plate';treePlate.alt='';treePlate.setAttribute('aria-hidden','true');treePlate.decoding='async';
      Object.assign(treePlate.style,{opacity:'0',pointerEvents:'none',maskSize:'cover',webkitMaskSize:'cover',maskRepeat:'no-repeat',webkitMaskRepeat:'no-repeat'});
      let treeIndex=-1,treeCallback=0;
      const syncTree=(time=v.currentTime)=>{const frame=Math.round(time*24);let index=0;for(const [threshold] of supportHoles){if(frame>=threshold)index++;}if(index!==treeIndex){treeIndex=index;treePlate.style.maskImage=treeMasks[index];treePlate.style.webkitMaskImage=treeMasks[index];}const pos=getComputedStyle(v).objectPosition;treePlate.style.maskPosition=pos;treePlate.style.webkitMaskPosition=pos;treePlate.dataset.frame=String(frame);treePlate.dataset.mask=String(index);};
      const treeVisibility=()=>{treePlate.style.opacity=v.classList.contains('px-film-ready')&&treePlate.complete&&treePlate.naturalWidth?'1':'0';};
      const onTreeLoad=()=>{syncTree();treeVisibility();};treePlate.addEventListener('load',onTreeLoad);treePlate.src=asset('tyne-start-v5.webp');v.after(treePlate);
      const presented=(_now,meta)=>{syncTree(meta.mediaTime);treeVisibility();treeCallback=v.requestVideoFrameCallback(presented);};
      if(typeof v.requestVideoFrameCallback==='function')treeCallback=v.requestVideoFrameCallback(presented);
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');const saveData=!!navigator.connection?.saveData;
      let raf=0,auto=0,desired=0,loaded=false,failed=false,lastSeek=-1,progress=0;
      const range=()=>Math.max(1,this.offsetHeight-stage.offsetHeight);
      const top=()=>scrollY+this.getBoundingClientRect().top;
      const cancel=()=>{cancelAnimationFrame(auto);auto=0;};
      const fallback=()=>{v.classList.remove('px-film-ready');treeVisibility();poster.src=asset('tyne-end-v5.webp');};
      const seek=()=>{if(!loaded||failed||reduced.matches||saveData||v.seeking)return;const t=visualTime(desired)*Math.max(0,v.duration-1/24);if(Math.abs(t-v.currentTime)<0.018&&lastSeek>=0)return;lastSeek=t;try{v.currentTime=t;}catch{failed=true;fallback();}};
      const update=()=>{raf=0;if(!v.seeking)syncTree();progress=reduced.matches||saveData?1:clamp(-this.getBoundingClientRect().top/range());desired=progress;bar.style.transform='scaleX('+progress+')';out.value=String(Math.min(4,Math.floor(progress*4)+1)).padStart(2,'0')+' / 04';this.dataset.progress=progress.toFixed(4);seek();};
      const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
      const ready=()=>{if(!Number.isFinite(v.duration)||v.duration<=0)return;loaded=true;seek();};
      const reveal=()=>{if(v.readyState>=2&&!reduced.matches&&!saveData&&!failed)v.classList.add('px-film-ready');syncTree();treeVisibility();seek();};
      const error=()=>{failed=true;fallback();};
      const load=()=>{if(reduced.matches||saveData){fallback();return;}poster.src=asset('tyne-start-v5.webp');if(!v.src){v.preload='auto';v.src=asset(matchMedia('(max-width: 900px)').matches?'tyne-build-v5-mobile.mp4':'tyne-build-v5.mp4');v.load();}else reveal();};
      const motion=()=>{cancel();this.classList.toggle('px-film-static',reduced.matches||saveData);if(reduced.matches||saveData)fallback();else load();schedule();};
      const jump=()=>{cancel();window.scrollTo({top:top()+this.offsetHeight,behavior:reduced.matches?'instant':'smooth'});};
      const watch=()=>{cancel();if(reduced.matches||saveData||failed){jump();return;}const from=top(),dist=range(),start=performance.now();window.scrollTo({top:from,behavior:'instant'});const tick=now=>{const t=clamp((now-start)/5600);window.scrollTo({top:from+dist*t,behavior:'instant'});if(t<1)auto=requestAnimationFrame(tick);else auto=0;};auto=requestAnimationFrame(tick);};
      v.addEventListener('loadedmetadata',ready);v.addEventListener('loadeddata',reveal);v.addEventListener('seeked',reveal);v.addEventListener('error',error);play.addEventListener('click',watch);skip.addEventListener('click',jump);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});window.addEventListener('wheel',cancel,{passive:true});window.addEventListener('touchstart',cancel,{passive:true});window.addEventListener('keydown',cancel);reduced.addEventListener('change',motion);
      const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){load();observer.disconnect();}},{rootMargin:'250px'});observer.observe(this);this.classList.toggle('px-film-static',reduced.matches||saveData);if(reduced.matches||saveData)fallback();schedule();
      this._cleanup=()=>{if(treeCallback&&typeof v.cancelVideoFrameCallback==='function')v.cancelVideoFrameCallback(treeCallback);treePlate.removeEventListener('load',onTreeLoad);observer.disconnect();cancel();cancelAnimationFrame(raf);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('wheel',cancel);window.removeEventListener('touchstart',cancel);window.removeEventListener('keydown',cancel);reduced.removeEventListener('change',motion);v.removeAttribute('src');v.load();this._active=false;};
    }
    disconnectedCallback(){this._cleanup?.();}
  }
  customElements.define('pixuild-cinematic-hero',PixuildHero);
})();
