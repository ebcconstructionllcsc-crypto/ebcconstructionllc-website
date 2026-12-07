(() => {
  const section = document.getElementById('project-updates');
  const tour = section?.querySelector('.featured-tour');
  if (!tour) return;

  const projects = [...tour.querySelectorAll('.tour-project')];
  const picks = tour.querySelector('.tour-picks');
  const viewer = tour.querySelector('.tour-viewer');
  let currentProject = 0;
  let currentPhoto = 0;
  let opener;

  const pickButtons = projects.map((project, index) => {
    const title = project.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.en = title.dataset.en;
    button.dataset.es = title.dataset.es;
    button.textContent = title.textContent;
    button.addEventListener('click', () => selectProject(index));
    picks.append(button);
    return button;
  });

  function selectProject(index) {
    currentProject = (index + projects.length) % projects.length;
    projects.forEach((project, position) => {
      const selected = position === currentProject;
      project.hidden = !selected;
      pickButtons[position].setAttribute('aria-pressed', String(selected));
    });
  }

  function showPhoto(index) {
    const photos = projects[currentProject].querySelectorAll('.tour-thumb img');
    currentPhoto = (index + photos.length) % photos.length;
    const source = photos[currentPhoto];
    const image = viewer.querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    viewer.querySelector('figcaption').textContent = source.alt + ' · ' + (currentPhoto + 1) + ' / ' + photos.length;
  }

  tour.addEventListener('click', event => {
    const step = event.target.closest('[data-tour-step]');
    if (step) {
      selectProject(currentProject + Number(step.dataset.tourStep));
      const target = projects[currentProject].querySelector('[data-tour-step="' + step.dataset.tourStep + '"]');
      target.focus({ preventScroll: true });
      return;
    }
    const thumb = event.target.closest('.tour-thumb');
    if (!thumb) return;
    opener = thumb;
    const thumbs = [...projects[currentProject].querySelectorAll('.tour-thumb')];
    showPhoto(thumbs.indexOf(thumb));
    viewer.showModal();
  });

  viewer.querySelector('.tour-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.tour-back').addEventListener('click', () => showPhoto(currentPhoto - 1));
  viewer.querySelector('.tour-forward').addEventListener('click', () => showPhoto(currentPhoto + 1));
  viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    showPhoto(currentPhoto + (event.key === 'ArrowRight' ? 1 : -1));
  });
  let start;
  viewer.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  viewer.addEventListener('touchcancel', () => { start = null; });
  viewer.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
  }, { passive: true });
  window.addEventListener('ebc:languagechange', () => { if (viewer.open) showPhoto(currentPhoto); });
  selectProject(0);
  section.classList.add('has-featured-tour');
  tour.hidden = false;
})();
