/* Mount V6 only on the known July 22 homepage; keep all React-owned content intact. */
(() => {
  const root = document.getElementById('root');
  if (!root || !customElements.get('pixuild-cinematic-hero')) return;
  const selector = 'main > section[class~="min-h-[100svh]"]';
  let current = null, queued = false;
  const isHome = () => ['/', '/index.html'].includes(location.pathname);
  function unmount() {
    if (!current) return;
    const {old, hero, main} = current;
    hero.remove();
    old.removeAttribute('data-px-original-hero');
    main.removeAttribute('data-px-cinematic-main');
    current = null;
  }
  function sync() {
    queued = false;
    const old = isHome() ? root.querySelector(selector) : null;
    if (current && (current.old !== old || !current.hero.isConnected)) unmount();
    if (!old || current || !old.querySelector('h1')) return;
    const main = old.parentElement;
    const hero = document.createElement('pixuild-cinematic-hero');
    main.insertBefore(hero, old);
    old.setAttribute('data-px-original-hero', '');
    main.setAttribute('data-px-cinematic-main', '');
    current = {old, hero, main};
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(sync); }
  }
  new MutationObserver(schedule).observe(root, {childList:true, subtree:true});
  addEventListener('popstate', schedule);
  addEventListener('pageshow', schedule);
  schedule();
})();
