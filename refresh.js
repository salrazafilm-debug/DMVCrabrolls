// A compact brand refresh, shared by desktop and phone.
const foodPrompt = document.querySelector('.menu-kicker');
if (foodPrompt) {
  const link = document.createElement('a');
  link.className = 'hero-food-link'; link.href = '#menu';
  link.textContent = 'SEE OUR FOOD ↓';
  document.querySelector('.home-d-stack').append(link);
  foodPrompt.remove();
}
document.querySelectorAll('a[href="#story"]').forEach(a => { a.href = '#team'; a.textContent = 'Our team'; });
document.querySelector('#quick-inquiry').addEventListener('submit', e => {
  e.preventDefault(); const d = new FormData(e.currentTarget);
  const result = document.querySelector('#quick-result');
  result.hidden = false; result.querySelector('textarea').value = `CATERING INQUIRY\nName: ${d.get('name')}\nContact: ${d.get('contact')}\nEvent: ${d.get('event')}`;
  result.querySelector('textarea').select();
});
const ticker = document.querySelector('.dmv-ticker');
window.addEventListener('scroll', () => { ticker.style.opacity = String(Math.max(0, 1 - Math.max(0, -ticker.getBoundingClientRect().top) / 140)); }, {passive:true});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('arrived'); observer.unobserve(e.target); } }), {threshold:0.12});
  document.querySelectorAll('.team-grid2,.cater').forEach(el => {el.classList.add('arrival'); observer.observe(el);});
}
