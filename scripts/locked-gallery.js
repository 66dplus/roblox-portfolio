for (const section of document.querySelectorAll('[data-gallery]')) {
  const gallery = section.querySelector('.locked-gallery');
  const controls = section.querySelector('.locked-gallery-controls');
  const previous = controls.querySelector('[data-prev]');
  const next = controls.querySelector('[data-next]');
  const update = () => {
    previous.disabled = gallery.scrollLeft <= 1;
    next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1;
  };
  const move = (direction) => {
    const first = gallery.querySelector('figure');
    const gap = Number.parseFloat(getComputedStyle(gallery).columnGap) || 0;
    const distance = first.getBoundingClientRect().width + gap;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gallery.scrollBy({ left: direction * distance, behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  gallery.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  controls.hidden = false;
  update();
}
