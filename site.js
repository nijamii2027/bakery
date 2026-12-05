document.querySelectorAll('[data-dialog]').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById(trigger.dataset.dialog).showModal();
  });
});
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
}
const rail = document.querySelector('.rail');
const slides = Array.from(rail.children);
const dots = Array.from(document.querySelectorAll('.dot'));
const status = document.querySelector('.gallery .sr');
let selected = 0;
function selectSlide(index) {
  selected = index;
  dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
  slides.forEach((slide, i) => slide.inert = i !== index);
  status.textContent = slides[index].getAttribute('aria-label');
}
function showSlide(index) {
  const next = (index + slides.length) % slides.length;
  selectSlide(next);
  rail.scrollTo({left: next * rail.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
document.querySelector('.prev').addEventListener('click', () => showSlide(selected - 1));
document.querySelector('.next').addEventListener('click', () => showSlide(selected + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
rail.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showSlide(selected + (event.key === 'ArrowRight' ? 1 : -1));
});
let settleTimer;
rail.addEventListener('scroll', () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    const index = Math.round(rail.scrollLeft / rail.clientWidth);
    if (index !== selected && slides[index]) selectSlide(index);
  }, 110);
}, {passive:true});
selectSlide(0);
