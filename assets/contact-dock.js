(() => {
  const dock = document.querySelector(':is(.home-page, .signature-page, .project-stories-page) .mobile-actions');
  if (!dock || dock.querySelector('.contact-dock-trigger')) return;

  const actions = document.createElement('div');
  actions.className = 'contact-dock-links';
  actions.id = 'contact-dock-options';
  actions.hidden = true;
  const labels = {
    'tel:': ['Call Edgar', 'Llamar a Edgar'],
    'sms:': ['Text Edgar', 'Mensaje a Edgar'],
    estimate: ['Free estimate', 'Estimado gratis']
  };
  for (const link of dock.querySelectorAll('a')) {
    const key = link.getAttribute('href').match(/^(?:tel|sms):/)?.[0] || 'estimate';
    if (key === 'estimate' && document.getElementById('home-estimate')) link.href = '#home-estimate';
    const label = link.querySelector('span');
    if (label) [label.dataset.en, label.dataset.es] = labels[key];
    actions.append(link);
  }

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'contact-dock-trigger';
  trigger.setAttribute('aria-controls', actions.id);
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = '<svg class="action-icon" aria-hidden="true" focusable="false"><use href="assets/action-icons.svg#message"></use></svg><span class="contact-dock-cross" aria-hidden="true"></span>';
  function translate() {
    const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
    const title = actions.hidden ? ['Contact options', 'Opciones de contacto'] : ['Close contact options', 'Cerrar opciones de contacto'];
    trigger.setAttribute('aria-label', title[lang === 'es' ? 1 : 0]);
    for (const label of actions.querySelectorAll('span[data-en]')) label.textContent = label.dataset[lang];
  }
  function show(open) {
    actions.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    translate();
  }
  trigger.addEventListener('click', () => show(actions.hidden));
  document.addEventListener('pointerdown', event => {
    if (!actions.hidden && !dock.contains(event.target)) show(false);
  });
  document.addEventListener('focusin', event => {
    if (!actions.hidden && !dock.contains(event.target)) show(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !actions.hidden) {
      show(false);
      trigger.focus();
    }
  });
  actions.addEventListener('click', event => {
    if (event.target.closest('a')) {
      show(false);
      trigger.focus({preventScroll: true});
    }
  });
  window.addEventListener('ebc:languagechange', translate);
  dock.append(trigger, actions);
  translate();
  dock.classList.add('contact-dock-ready');
})();
