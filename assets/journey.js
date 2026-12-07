const range = document.querySelector('#compare-driveway');
range.addEventListener('input', () => range.closest('figure').style.setProperty('--before', range.value + '%'));

const slides = [...document.querySelectorAll('.hero-slide')];
const toggle = document.querySelector('#slide-toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motion.matches;
let current = 0;
let timer;
function syncSlides() {
  clearInterval(timer);
  toggle.hidden = false;
  toggle.dataset.en = paused ? 'Play photos' : 'Pause photos';
  toggle.dataset.es = paused ? 'Ver secuencia' : 'Pausar fotos';
  toggle.textContent = document.documentElement.lang === 'es' ? toggle.dataset.es : toggle.dataset.en;
  if (paused || document.hidden) return;
  timer = setInterval(() => {
    current = (current + 1) % (slides.length + 1);
    slides.forEach((slide, index) => slide.classList.toggle('active', index + 1 === current));
  }, 3000);
}
toggle.addEventListener('click', () => { paused = !paused; syncSlides(); });
motion.addEventListener('change', () => { paused = motion.matches; syncSlides(); });
document.addEventListener('visibilitychange', syncSlides);
syncSlides();

const frame = document.querySelector('.compare-frame');
function revealAt(event) {
  const bounds = frame.getBoundingClientRect();
  const fraction = (event.clientX - bounds.left) / bounds.width;
  range.value = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
  range.dispatchEvent(new Event('input'));
}
frame.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  frame.setPointerCapture(event.pointerId);
  revealAt(event);
});
frame.addEventListener('pointermove', event => {
  if (frame.hasPointerCapture(event.pointerId)) revealAt(event);
});
