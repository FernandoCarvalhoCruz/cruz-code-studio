// ---------- Scroll suave e linear até uma section ----------
// Qualquer elemento com data-scroll-to="id-da-section" usa esse efeito.

const SPEED = 0.8;            // px por ms (maior = mais rápido)
const MIN_MS = 200;           // duração mínima
const MAX_MS = 300;          // duração máxima
let scrollFrame = null;

function cancelScroll() {
  if (scrollFrame) {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = null;
  }
}

function scrollToSection(target) {
  cancelScroll();

  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.min(target.getBoundingClientRect().top + startY, maxY);
  const distance = endY - startY;
  if (!distance) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: endY, behavior: 'instant' });
    return;
  }

  const duration = Math.min(Math.max(Math.abs(distance) / SPEED, MIN_MS), MAX_MS);
  let startTime = null;

  const step = (now) => {
    startTime ??= now;
    const t = Math.min((now - startTime) / duration, 1); // t linear = movimento linear
    window.scrollTo({ top: startY + distance * t, behavior: 'instant' });
    scrollFrame = t < 1 ? requestAnimationFrame(step) : null;
  };

  scrollFrame = requestAnimationFrame(step);
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-scroll-to]');
  if (!trigger) return;

  const target = document.getElementById(trigger.dataset.scrollTo);
  if (!target) return;

  e.preventDefault();
  scrollToSection(target);
});

// se a pessoa mexer no scroll durante a animação, ela é interrompida
['wheel', 'touchstart', 'keydown'].forEach((type) => {
  window.addEventListener(type, cancelScroll, { capture: true, passive: true });
});


// ---------- Scroll do mouse não dá zoom no iPhone 3D ----------
// Impede que o evento "wheel" chegue nos listeners do modelo 3D,
// então a roda do mouse só rola a página.

const phoneStage = document.getElementById('phone-stage');
if (phoneStage) {
  phoneStage.addEventListener('wheel', (e) => e.stopPropagation(), {
    capture: true,
    passive: true,
  });
}