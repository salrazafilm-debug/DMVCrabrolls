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
const bridge = document.createElement('div');
bridge.className = 'brand-bridge';
bridge.innerHTML = '<span class="dmv-stamp">DMV MADE<span>GOOD FOOD · GOOD PEOPLE</span><b>★ DC · MD · VA ★</b></span><p>Big flavor.<br><em>Even bigger heart.</em></p>';
document.querySelector('#team').before(bridge);
const locationSection = document.querySelector('#find-us');
locationSection.innerHTML = '<div class="location-clean"><p class="eyebrow">COME HUNGRY</p><h2>Find your<br><em>game-day favorite.</em></h2><div class="location-line"><strong>Northwest Stadium</strong><span>Section 141 · Landover, Maryland</span></div><a class="button yellow" href="https://www.google.com/maps/search/?api=1&query=Northwest+Stadium+Landover+Maryland" target="_blank" rel="noopener">Get directions</a><p class="location-note">Visit us during stadium events. Admission and concession availability vary by event.</p></div>';
const catering = document.createElement('section');
catering.id = 'catering'; catering.className = 'catering-refresh';
catering.innerHTML = '<div><p class="eyebrow">BRING THE DMV TO YOUR TABLE</p><h2>Your people.<br>Our flavor.</h2><p>Planning a party, work gathering, or community celebration? Tell us what you have in mind.</p><span class="catering-seal">LET’S FEED<br>YOUR CROWD ★</span></div><form id="quick-inquiry"><h3>Let’s talk catering.</h3><label>Your name<input name="name" autocomplete="name" required placeholder="Your name"></label><label>Where can we contact you?<input name="contact" required placeholder="Email or phone number"></label><label>Your event details<textarea name="event" required rows="4" placeholder="Date, location, guest count, and what you’re planning"></textarea></label><button class="button yellow" type="submit">Prepare inquiry</button><p class="form-help">Prepare your details, then send them to us on Instagram.</p><div id="quick-result" hidden><p>Your inquiry is ready. Copy it below, then paste it into an Instagram message to @thedmvcrabrolls.</p><textarea aria-label="Your prepared inquiry" rows="6" readonly></textarea><a class="button yellow" href="https://www.instagram.com/thedmvcrabrolls/" target="_blank" rel="noopener">Message us on Instagram</a></div></form>';
locationSection.before(catering);
document.querySelector('#quick-inquiry').addEventListener('submit', e => {
  e.preventDefault(); const d = new FormData(e.currentTarget);
  const result = document.querySelector('#quick-result');
  result.hidden = false; result.querySelector('textarea').value = `CATERING INQUIRY\nName: ${d.get('name')}\nContact: ${d.get('contact')}\nEvent: ${d.get('event')}`;
  result.querySelector('textarea').select();
});
document.querySelectorAll('.footer-links a,.footer-social a').forEach(a => { a.textContent = a.textContent.replace('↗', '').trim(); });
const footerCatering = document.createElement('a'); footerCatering.href = '#catering'; footerCatering.textContent = 'Catering'; document.querySelector('.footer-links').append(footerCatering);
const ticker = document.querySelector('.dmv-ticker');
window.addEventListener('scroll', () => { ticker.style.opacity = String(Math.max(0, 1 - Math.max(0, -ticker.getBoundingClientRect().top) / 140)); }, {passive:true});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('arrived'); observer.unobserve(e.target); } }), {threshold:0.12});
  document.querySelectorAll('.brand-bridge,.team-grid2,.catering-refresh,.location-clean').forEach(el => {el.classList.add('arrival'); observer.observe(el);});
}
