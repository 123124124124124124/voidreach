(() => {
  const TR = LMI.T;
  // Each stroke starts at the fixed base. As the fold advances by x, the
  // fabric marks inside travel 2x, turn around the lip and stop outside.
  const growth = document.getElementById('growth');
  growth.innerHTML = `<svg viewBox="0 0 640 410" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="air" x2="0" y2="1">
        <stop stop-color="#f77426" stop-opacity=".38"/><stop offset=".48" stop-color="#c05114" stop-opacity=".07"/>
        <stop offset="1" stop-color="#ff8437" stop-opacity=".37"/>
      </linearGradient>
      <linearGradient id="cap" x2="0" y2="1">
        <stop stop-color="#80898b"/><stop offset=".2" stop-color="#353d40"/><stop offset=".62" stop-color="#151a1c"/><stop offset="1" stop-color="#535955"/>
      </linearGradient>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#afcbcd" opacity=".12"/></pattern>
      <linearGradient id="beam"><stop stop-color="#ffedbc" stop-opacity=".36"/><stop offset="1" stop-color="#ffedbc" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="640" height="410" fill="url(#grid)"/>
    <path d="M30 29H610M30 381H610" stroke="#737d7e" opacity=".42" stroke-dasharray="2 8"/>
    <g fill="#e1e4dc" font-size="21">
      <text x="34" y="77"></text>
      <path d="M108 90V146" stroke="#ffaf70"/><circle cx="108" cy="146" r="4" fill="#ffb982"/>
      <text x="34" y="350"></text>
      <path d="M60 316V221L78 205" stroke="#ffc98f" fill="none"/>
    </g>
    <g id="foldDemo">
      <path id="airSpace" fill="url(#air)"/>
      <g fill="none" stroke="#ff7829" stroke-width="11" stroke-linejoin="round">
        <path id="fabricFold"/>
        <use href="#fabricFold" stroke="#ffe0a2" stroke-dasharray="4 40"/>
      </g>
      <path d="M91 166l11 8-11 8m25-16 11 8-11 8m-25 46 11 8-11 8m25-16 11 8-11 8" stroke="#ffb780" stroke-width="3" fill="none"/>
      <g id="sensorCap">
        <path d="M28 178L154 106V304L28 232Z" fill="url(#beam)"/>
        <rect x="5" y="144" width="35" height="122" rx="11" fill="url(#cap)" stroke="#899496" stroke-width="2"/>
        <rect x="33" y="183" width="13" height="44" rx="6" fill="#11191c" stroke="#8eafb4" stroke-width="2"/>
        <path d="M40 163v10m0 64v10" stroke="#fff3c9" stroke-width="5"/>
        <path d="M-21 143V115L-43 93" fill="none" stroke="#ffb178"/>
        <text x="14" y="78" text-anchor="end" fill="#ffaf70" font-size="21"></text>
        <path d="M23 269V310" stroke="#bdc8c9"/>
        <text x="46" y="350" text-anchor="end" fill="#e1e4dc" font-size="21"></text>
      </g>
    </g>
  </svg>`;
  const labels = growth.querySelectorAll('text');
  function labelFold() {
    labels[0].textContent = TR('外壁留在原位', 'Outer wall stays still');
    labels[1].textContent = TR('内层织物向前送入', 'Fabric feeds inside');
    labels[2].textContent = TR('织物在尖端外翻', 'Tip unfolds');
    labels[3].textContent = TR('传感器帽', 'Sensor cap');
  }
  if (window.LMI) LMI.on(labelFold);
  else labelFold();
  const fold = document.getElementById('fabricFold'), air = document.getElementById('airSpace');
  const cap = document.getElementById('sensorCap'), demo = document.getElementById('foldDemo');
  function unfold(x) {
    // Two mirror-image U turns, each anchored at the inlet.
    const top = `M30 152H${x}a22 22 0 0 1 0 44H30`;
    const bottom = `M30 258H${x}a22 22 0 0 0 0 -44H30`;
    fold.setAttribute('d', top + bottom);
    air.setAttribute('d', top + 'Z' + bottom + 'Z');
    cap.setAttribute('transform', `translate(${x + 24} 0)`);
  }
  unfold(474);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let raf;
    function animateFold(now) {
      const t = now % 8500;
      unfold(363 + 169 * Math.min(1, t / 6700));
      demo.style.opacity = Math.min(1, t / 350, (8500 - t) / 350);
      raf = requestAnimationFrame(animateFold);
    }
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(animateFold);
    }).observe(growth);
  }
  LMI.init();
  // Native lazy loading may fetch the entire photo gallery on the first screen.
  const photos = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.src = target.dataset.src;
      photos.unobserve(target);
    }
  }, { rootMargin: '350px' });
  document.querySelectorAll('img[data-src]').forEach(img => photos.observe(img));

  // Keep the 3D engine off the initial load, including when opened via file://.
  const button = document.getElementById('thBtn');
  const dark = document.getElementById('dark');
  let requested = false;
  function loadScene() {
    if (requested) return;
    requested = true;
    button.setAttribute('aria-busy', 'true');
    // Ordered classic scripts download in parallel and work without a server.
    for (const src of ['vendor/three.min.js', 'scene.js']) {
      const script = document.createElement('script');
      script.async = false;
      script.src = src;
      if (src === 'scene.js') {
        script.onload = script.onerror = () => {
          button.removeAttribute('aria-busy');
          button.removeEventListener('click', requestThermal);
          removeEventListener('keydown', hotkey);
          if (!window.THREE || !window.LM.total3) {
            button.disabled = true;
            button.setAttribute('aria-pressed', 'false');
            document.body.classList.add('nogl');
          } else {
            removeEventListener('scroll', checkPosition);
          }
        };
      }
      document.head.appendChild(script);
    }
  }
  function requestThermal() {
    button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
    loadScene();
  }
  function hotkey(e) {
    if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.body.classList.contains('day')) requestThermal();
  }
  function checkPosition() {
    const day = dark.getBoundingClientRect().bottom <= innerHeight * .1;
    document.body.classList.toggle('day', day);
    if (!day && scrollY > 0) loadScene();
  }
  button.addEventListener('click', requestThermal);
  addEventListener('keydown', hotkey);
  addEventListener('scroll', checkPosition, { passive: true });
  checkPosition();
})();
