// A compact brand refresh, shared by desktop and phone.
const foodPrompt = document.querySelector('.menu-kicker');
if (foodPrompt) {
  foodPrompt.remove();
}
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
  document.querySelectorAll('.boss-in,.reel,.crew-in,.cater-in,.clip-in,.feast-in').forEach(el => {el.classList.add('arrival'); observer.observe(el);});
}
// Reel on phones: the strip glides through the photos on its own, loops seamlessly,
// pauses while the visitor touches it, and picks back up a moment after.
(() => {
  const strip = document.querySelector('.reel-strip');
  if (!strip || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phone = matchMedia('(max-width: 800px)');
  const originals = [...strip.querySelectorAll('.reel-panel')];
  originals.forEach(panel => {
    const clone = panel.cloneNode(true);
    clone.classList.add('reel-clone');
    clone.removeAttribute('data-photo');
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    clone.addEventListener('click', () => panel.click());
    strip.append(clone);
  });
  const SPEED = 34; // pixels per second
  let pos = 0, last = 0, frame = 0, visible = false, holdUntil = 0;
  const loopWidth = () => strip.querySelector('.reel-clone').offsetLeft - originals[0].offsetLeft;
  const tick = now => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (now < holdUntil) { pos = strip.scrollLeft; return; }
    const w = loopWidth();
    pos += SPEED * dt;
    if (pos >= w) pos -= w;
    strip.scrollLeft = pos;
  };
  const update = () => {
    const run = phone.matches && visible;
    strip.classList.toggle('is-auto', phone.matches);
    if (run && !frame) { last = 0; pos = strip.scrollLeft; frame = requestAnimationFrame(tick); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const hold = ms => { holdUntil = performance.now() + ms; };
  strip.addEventListener('pointerdown', () => hold(1e9), { passive: true });
  strip.addEventListener('touchstart', () => hold(1e9), { passive: true });
  ['pointerup', 'pointercancel', 'touchend'].forEach(t => strip.addEventListener(t, () => hold(2500), { passive: true }));
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; update(); }).observe(strip);
  else visible = true;
  phone.addEventListener('change', update);
  update();
})();

/* owner fun fact: tap to open the classified card */
(function(){var f=document.querySelector('.boss-fact');if(!f)return;var b=f.querySelector('.bf-btn'),c=f.querySelector('.bf-card');
b.addEventListener('click',function(){c.hidden=false;f.classList.add('is-open');b.setAttribute('aria-expanded','true');c.setAttribute('tabindex','-1');c.focus({preventScroll:true});});})();

/* game day video: autoplay everywhere (phones too), pause off screen */
(function(){var v=document.querySelector('.clip video');if(!v)return;
v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.playsInline=true;
var onScreen=true;function go(){if(onScreen&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){});}}
go();v.addEventListener('canplay',go);
['touchstart','pointerdown','scroll'].forEach(function(t){window.addEventListener(t,go,{passive:true});});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){onScreen=e[0].isIntersecting;if(onScreen)go();else v.pause();},{threshold:.15}).observe(v);})();

// Chef James photo stack: tap the photos (or the button) to send the front one to the back
(function(){var w=document.querySelector('[data-shuffle]');if(!w)return;
var cards=[].slice.call(w.querySelectorAll('.boss-photo')),btn=document.querySelector('.boss-shuffle'),out=btn&&btn.querySelector('span'),n=cards.length,front=0,busy=false,
calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function next(){if(busy)return;busy=true;var top=cards[front];if(!calm)top.classList.add('is-toss');
setTimeout(function(){top.classList.remove('is-toss');front=(front+1)%n;cards.forEach(function(c,i){c.dataset.pos=(i-front+n)%n;});if(out)out.textContent=(front+1)+' / '+n;busy=false;},calm?0:260);}
w.addEventListener('click',next);if(btn)btn.addEventListener('click',next);})();
// "IN THE LAND" scream: number each letter so they can grow left to right.
(function(){
  var land = document.querySelector('.home-d .hd-c .w:last-child .wi');
  if (land && !land.querySelector('.xd')) { land.lastElementChild.classList.add('xd'); for (var x = 0; x < 3; x++) { var d = document.createElement('span'); d.className = x < 2 ? 'ch xd' : 'ch xd xbang'; d.textContent = x < 2 ? 'D' : '!'; d.setAttribute('aria-hidden', 'true'); land.appendChild(d); } }
  var chs = document.querySelectorAll('.home-d .hd-c .ch');
  chs.forEach(function(c, k){ c.style.setProperty('--k', k); });
  var c = document.querySelector('.home-d .hd-c');
  if (c) { c.style.setProperty('--n', chs.length); c.classList.add('hd-scream'); }
})();
