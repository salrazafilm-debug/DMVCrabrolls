(() => {
  const section = document.querySelector('#entry-pass');
  if (!section) return;
  const link = section.querySelector('.entry-pass-link');
  const ticket = section.querySelector('.entry-pass-ticket');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let frame = 0;
  let latestX = 0;
  let latestY = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    ticket.style.setProperty('--ticket-rx', '0deg');
    ticket.style.setProperty('--ticket-ry', '0deg');
  };
  link.addEventListener('pointermove', event => {
    if (paused || reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = link.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    latestX = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    latestY = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      ticket.style.setProperty('--ticket-rx', `${(-latestY * 4).toFixed(2)}deg`);
      ticket.style.setProperty('--ticket-ry', `${(latestX * 7).toFixed(2)}deg`);
    });
  });
  link.addEventListener('pointerleave', reset);
  link.addEventListener('pointercancel', reset);
  link.addEventListener('blur', reset);
  reducedMotion.addEventListener('change', reset);
})();

/* Tilt the ticket with the phone's gyroscope (touch screens only; iPhones ask for permission first) */
(() => {
  const section = document.querySelector('#entry-pass');
  if (!section) return;
  const ticket = section.querySelector('.entry-pass-ticket');
  const tiltButton = section.querySelector('.entry-pass-tilt');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
  let listening = false;
  let paused = false;
  // Measure from wherever the phone is held when tilt starts, so any comfortable angle works.
  let base = null;
  // Moderate tilt: a few degrees each way, eased so it glides instead of snapping.
  let rx = 0, ry = 0, targetX = 0, targetY = 0, raf = 0;
  const glide = () => {
    rx += (targetX - rx) * 0.18; ry += (targetY - ry) * 0.18;
    ticket.style.setProperty('--ticket-rx', `${rx.toFixed(2)}deg`);
    ticket.style.setProperty('--ticket-ry', `${ry.toFixed(2)}deg`);
    raf = Math.abs(targetX - rx) + Math.abs(targetY - ry) > 0.05 ? requestAnimationFrame(glide) : 0;
  };
  const onTilt = event => {
    if (paused || reducedMotion.matches || event.gamma == null) return;
    if (!base) base = { beta: event.beta, gamma: event.gamma };
    targetY = clamp((event.gamma - base.gamma) * 0.45, 10);
    targetX = clamp((event.beta - base.beta) * -0.35, 7);
    if (!raf) raf = requestAnimationFrame(glide);
  };
  const listen = () => {
    if (listening) return;
    listening = true;
    window.addEventListener('deviceorientation', onTilt);
    if (tiltButton) tiltButton.hidden = true;
  };
  // Phones only. iPhones need a tap on "Turn on tilt" to grant motion access; Android just starts.
  const touchOnly = matchMedia('(hover: none)').matches;
  if (touchOnly && !reducedMotion.matches && 'DeviceOrientationEvent' in window) {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      if (tiltButton) {
        tiltButton.hidden = false;
        tiltButton.addEventListener('click', async () => {
          try {
            if (await DeviceOrientationEvent.requestPermission() === 'granted') listen();
          } catch { /* permission not available here; the ticket stays still */ }
        });
      }
    } else {
      listen();
    }
  }
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { ticket.style.setProperty('--ticket-rx', '0deg'); ticket.style.setProperty('--ticket-ry', '0deg'); } });
})();
