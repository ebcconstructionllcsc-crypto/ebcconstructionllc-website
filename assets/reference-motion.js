(() => {
  const home = document.querySelector('.home-page');
  if (!home) return;
  const header = home.querySelector('.topbar');
  const hero = home.querySelector('.hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Keep the navigation legible over the photograph and then over white content.
  let scheduled = false;
  function updateScroll() {
    scheduled = false;
    const distance = Math.max(0, window.scrollY);
    header.toggleAttribute('data-away', distance > 50);
    if (reducedMotion.matches || !hero) return;
    const height = hero.offsetHeight;
    const progress = Math.max(0, Math.min(1, (distance / height - 0.40) / 0.48));
    hero.style.setProperty('--copy-visibility', String(1 - progress));
  }
  function requestScrollUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateScroll);
  }
  updateScroll();
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  reducedMotion.addEventListener('change', requestScrollUpdate);

  if (!('IntersectionObserver' in window)) return;

  // All content is visible with scripting disabled or reduced motion enabled.
  // Only activate the entrance paint when an observer is ready to release it.
  const entrances = [
    ['up', '.hero-copy-wrap, .section-head, .recent-cali > h2, .project-faq-intro, .connect-card, .project-faq-help'],
    ['left', '.home-story-layout > div:first-child, .team-photo'],
    ['right', '.home-story-layout > figure, .team-intro > div'],
    ['scale', '.service-choice, .signature-card, .recent-cali-grid > a']
  ];
  for (const [direction, selector] of entrances) {
    home.querySelectorAll(selector).forEach(node => {
      if (!node.hasAttribute('data-enter')) node.dataset.enter = direction;
    });
  }
  const blocks = [...home.querySelectorAll('[data-enter]')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.1) continue;
      entry.target.classList.add('motion-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: [0, 0.1], rootMargin: '0px 0px -50px 0px' });

  for (const block of blocks) {
    const visibleHeight = document.documentElement.clientHeight;
    if (block.offsetHeight * 0.1 > visibleHeight - 50) continue;
    block.classList.add('motion-ready');
    observer.observe(block);
  }
})();
