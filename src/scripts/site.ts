const gallery = document.querySelector<HTMLElement>('[data-gallery]');
if (gallery) {
 const slides = [...gallery.querySelectorAll<HTMLElement>('[data-slide]')];
 const dialog = gallery.querySelector<HTMLDialogElement>('dialog')!;
 const full = gallery.querySelector<HTMLImageElement>('[data-full]')!;
 let index = 0;
 function render() {
  slides.forEach((slide,i) => { slide.hidden = i !== index; });
  gallery!.querySelectorAll('[data-count]').forEach(el => { el.textContent = (index+1) + ' / ' + slides.length; });
  const image = slides[index].querySelector('img')!;
  full.src = image.currentSrc || image.src;
  full.alt = image.alt;
 }
 function move(delta: number) { index = (index + delta + slides.length) % slides.length; render(); }
 gallery.querySelectorAll('[data-prev]').forEach(el => el.addEventListener('click', () => move(-1)));
 gallery.querySelectorAll('[data-next]').forEach(el => el.addEventListener('click', () => move(1)));
 gallery.querySelector('[data-open]')!.addEventListener('click', () => { render(); dialog.showModal(); });
 gallery.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
 dialog.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); });
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduced.matches) {
 const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
 }, { threshold: 0.08 });
 document.querySelectorAll('.reveal, .inner > section, .inner > .detail-list > article, .inner > .specs, .inner > .prose, .inner > .lead').forEach(el => { el.classList.add('observe'); observer.observe(el); });
}
