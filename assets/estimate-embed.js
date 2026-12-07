(() => {
  const mount = document.querySelector('[data-estimate-embed]');
  if (!mount) return;
  const frame = document.createElement('iframe');
  frame.className = 'home-estimate-frame';
  frame.loading = 'lazy';
  frame.src = 'contact.html?view=inline';

  function syncLanguage() {
    const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
    frame.title = lang === 'es' ? 'Formulario para solicitar un estimado gratis' : 'Free estimate request form';
    const child = frame.contentDocument;
    if (child?.documentElement.lang !== lang) child?.querySelector(`[data-lang-btn="${lang}"]`)?.click();
  }

  frame.addEventListener('load', () => {
    const child = frame.contentDocument;
    const form = child?.getElementById('estimate-form');
    if (!form || !child.documentElement.classList.contains('inline-estimate')) {
      frame.remove();
      return;
    }
    // Observe the form itself so the iframe can shrink after validation or a step change.
    function resize() {
      frame.style.height = Math.ceil(form.getBoundingClientRect().height + 4) + 'px';
    }
    syncLanguage();
    resize();
    frame.classList.add('ready');
    const observer = new ResizeObserver(resize);
    observer.observe(form);
    frame.contentWindow.addEventListener('pagehide', () => observer.disconnect(), {once:true});
  });
  window.addEventListener('ebc:languagechange', syncLanguage);
  syncLanguage();
  mount.append(frame);
})();
