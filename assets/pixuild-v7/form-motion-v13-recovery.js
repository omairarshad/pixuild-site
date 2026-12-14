/* Observe mounted forms, including SPA route transitions; pause offscreen. */
(() => {
  const root = document.getElementById('root');
  if (!root || !('IntersectionObserver' in window)) return;
  const forms = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('px13-in-view', entry.isIntersecting);
  }, {threshold:0});
  function sync() {
    for (const form of forms) if (!form.isConnected) { observer.unobserve(form); forms.delete(form); }
    for (const form of root.querySelectorAll('.px9-enquiry')) if (!forms.has(form)) { forms.add(form); observer.observe(form); }
  }
  new MutationObserver(sync).observe(root,{childList:true,subtree:true});
  sync();
})();
