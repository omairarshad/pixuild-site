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
  if(customElements.get('pixuild-cinematic-hero'))return;
  class PixuildHero extends HTMLElement {
    connectedCallback(){
      if(this._active)return;this._active=true;
      this.innerHTML=`<section class="px-film-stage" aria-labelledby="px-film-heading"><div class="px-film-art" aria-hidden="true"><img class="px-film-poster" src="${asset('tyne-start-v5.webp')}" alt="" fetchpriority="high" decoding="async"><video muted playsinline preload="none" tabindex="-1" disablepictureinpicture></video></div><div class="px-film-veil" aria-hidden="true"></div><div class="px-film-copy"><p class="px-film-kicker">Founder-led creative studio · Newcastle upon Tyne</p><h1 id="px-film-heading">Building brands &amp; websites. <br><span>Pixel by pixel.</span></h1><div class="px-film-actions"><a class="px-film-primary" href="#work">View selected work <span aria-hidden="true">↗</span></a><a class="px-film-secondary" href="#contact">Discuss your project</a></div></div><div class="px-film-controls"><div class="px-film-scroll"><span aria-hidden="true">↓</span><span>Scroll to build</span><span class="px-film-track" aria-hidden="true"><i></i></span></div></div></section>`;
      const stage=this.querySelector('.px-film-stage'),v=this.querySelector('video'),poster=this.querySelector('img'),bar=this.querySelector('.px-film-track i');
      const line=this.querySelector('h1 span');
      const words=line.textContent;
      line.setAttribute('aria-hidden','true');
      line.parentNode.setAttribute('aria-label','Building brands & websites. '+words);
      line.replaceChildren(...Array.from(words,(letter,i)=>{
        const tile=document.createElement('i');
        tile.textContent=letter===' '?'\u00a0':letter;
        tile.style.setProperty('--i', i);
        return tile;
      }));
      if(this.closest('.px-film-group')){
        this.dataset.study=(window.PX_STUDY||new URLSearchParams(location.search).get('study'))==='B'?'B':'A';
        // The H1 retains its complete accessible name. Only the visual line moves.
        line.className='px-film-type';
        stage.append(line,this.querySelector('.px-film-actions'));
      }
      const treePlate=document.createElement('img');treePlate.className='px-film-tree-plate';treePlate.alt='';treePlate.setAttribute('aria-hidden','true');treePlate.decoding='async';
      Object.assign(treePlate.style,{opacity:'0',pointerEvents:'none',maskSize:'cover',webkitMaskSize:'cover',maskRepeat:'no-repeat',webkitMaskRepeat:'no-repeat'});
      let treeIndex=-1,treeCallback=0;
      const syncTree=(time=v.currentTime)=>{const frame=Math.round(time*24);let index=0;for(const [threshold] of supportHoles){if(frame>=threshold)index++;}if(index!==treeIndex){treeIndex=index;treePlate.style.maskImage=treeMasks[index];treePlate.style.webkitMaskImage=treeMasks[index];}const pos=getComputedStyle(v).objectPosition;treePlate.style.maskPosition=pos;treePlate.style.webkitMaskPosition=pos;treePlate.dataset.frame=String(frame);treePlate.dataset.mask=String(index);};
      const treeVisibility=()=>{treePlate.style.opacity=v.classList.contains('px-film-ready')&&treePlate.complete&&treePlate.naturalWidth?'1':'0';};
      const onTreeLoad=()=>{syncTree();treeVisibility();};treePlate.addEventListener('load',onTreeLoad);treePlate.src=asset('tyne-start-v5.webp');v.after(treePlate);
      const presented=(_now,meta)=>{syncTree(meta.mediaTime);treeVisibility();treeCallback=v.requestVideoFrameCallback(presented);};
      if(typeof v.requestVideoFrameCallback==='function')treeCallback=v.requestVideoFrameCallback(presented);
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');const saveData=!!navigator.connection?.saveData;const mobile=matchMedia('(max-width:900px)');const staticMode=()=>reduced.matches||saveData;
      let raf=0,desired=0,loaded=false,failed=false,lastSeek=-1,progress=0;
      const hint=stage.querySelector('.px-film-scroll > span:nth-child(2)');
      const run=this.closest('.px-film-run');
      const mobileRun=()=>mobile.matches&&run&&getComputedStyle(run).display==='block';
      const range=()=>Math.max(1,mobileRun()?run.offsetHeight-this.parentElement.offsetHeight:this.offsetHeight-stage.offsetHeight);
      const fallback=()=>{v.classList.remove('px-film-ready');treeVisibility();poster.src=asset('tyne-end-v5.webp');};
      const seek=()=>{if(!loaded||failed||staticMode()||v.seeking)return;const t=visualTime(desired)*Math.max(0,v.duration-1/24);if(Math.abs(t-v.currentTime)<0.018&&lastSeek>=0)return;lastSeek=t;try{v.currentTime=t;}catch{failed=true;this.classList.add('px-film-static');fallback();}};
      const update=()=>{raf=0;
        if(this.dataset.study==='B')this.toggleAttribute('data-dark-header',stage.getBoundingClientRect().bottom>70);
        if(!v.seeking)syncTree();progress=staticMode()?1:clamp(-(mobileRun()?run:this).getBoundingClientRect().top/range());desired=progress;if(run)stage.style.setProperty('--built',progress);if(mobileRun())run.style.setProperty("--remaining-travel",((1-progress)*range())+"px");if(mobile.matches&&hint){const label=progress>=.99?'Explore work':'Scroll to build';if(hint.textContent!==label)hint.textContent=label;}bar.style.transform='scaleX('+progress+')';const spread=staticMode()?0:clamp((progress-.35)/.65);
        stage.style.setProperty('--build',spread.toFixed(4));
        this.dataset.progress=progress.toFixed(4);seek();};
      const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
      v.muted=true;v.playsInline=true;
      const ready=()=>{if(!Number.isFinite(v.duration)||v.duration<=0)return;loaded=true;seek();};
      const reveal=()=>{if(v.readyState>=2&&!staticMode()&&!failed)v.classList.add('px-film-ready');syncTree();treeVisibility();seek();};
      const error=()=>{if(!staticMode()){failed=true;this.classList.add('px-film-static');fallback();}};
      const load=()=>{if(staticMode()){fallback();return;}poster.src=asset('tyne-start-v5.webp');const url=asset(mobile.matches?'tyne-build-v5-mobile.mp4':'tyne-build-v5.mp4');if(v.getAttribute('src')!==url){loaded=false;failed=false;lastSeek=-1;v.preload='auto';v.src=url;v.load();}else reveal();};
      const motion=()=>{this.classList.toggle('px-film-static',staticMode());if(staticMode()){fallback();v.removeAttribute('src');v.load();loaded=false;}else load();schedule();};
      v.addEventListener('loadedmetadata',ready);v.addEventListener('loadeddata',reveal);v.addEventListener('seeked',reveal);v.addEventListener('error',error);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',motion);mobile.addEventListener('change',motion);
      const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){load();observer.disconnect();}},{rootMargin:'250px'});observer.observe(this);this.classList.toggle('px-film-static',staticMode());if(staticMode())fallback();schedule();
      this._cleanup=()=>{if(treeCallback&&typeof v.cancelVideoFrameCallback==='function')v.cancelVideoFrameCallback(treeCallback);treePlate.removeEventListener('load',onTreeLoad);observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',motion);mobile.removeEventListener('change',motion);v.removeEventListener('loadedmetadata',ready);v.removeEventListener('loadeddata',reveal);v.removeEventListener('seeked',reveal);v.removeEventListener('error',error);v.removeAttribute('src');v.load();this._active=false;};
    }
    disconnectedCallback(){this._cleanup?.();}
  }
  customElements.define('pixuild-cinematic-hero',PixuildHero);
})();
