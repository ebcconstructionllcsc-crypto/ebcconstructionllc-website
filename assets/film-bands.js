(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection?.saveData);
  document.querySelectorAll('.film-band').forEach(band => {
    const video = band.querySelector('video');
    const toggle = band.querySelector('button');
    let visible = false;
    let enabled = !motion.matches && !saveData;

    function updateButton() {
      const playing = !video.paused;
      band.classList.toggle('is-playing', playing);
      toggle.dataset.enAriaLabel = playing ? 'Pause video' : 'Play video';
      toggle.dataset.esAriaLabel = playing ? 'Pausar video' : 'Reproducir video';
      const label = document.documentElement.lang === 'es' ? toggle.dataset.esAriaLabel : toggle.dataset.enAriaLabel;
      toggle.setAttribute('aria-label', label);
    }
    function updatePlayback() {
      if (!enabled || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.getAttribute('src')) video.src = video.dataset.filmSrc;
      video.play().catch(error => {
        if (error.name === 'NotAllowedError') enabled = false;
        updateButton();
      });
    }

    toggle.hidden = false;
    video.addEventListener('playing', () => {
      band.classList.add('has-frame');
      updateButton();
    });
    video.addEventListener('pause', updateButton);
    video.addEventListener('error', () => {
      toggle.hidden = true;
      band.classList.remove('has-frame', 'is-playing');
    });
    toggle.addEventListener('click', () => {
      enabled = video.paused;
      visible = true;
      updatePlayback();
    });
    motion.addEventListener('change', () => {
      enabled = !motion.matches && !saveData;
      updatePlayback();
    });
    document.addEventListener('visibilitychange', updatePlayback);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.12;
        updatePlayback();
      }, { threshold: [0, 0.12] }).observe(band);
    }
  });
})();
