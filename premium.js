/* Sri Ganesh Constructions: premium 3D interactions. Load AFTER script.js */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  // Brand name: Construction -> Constructions (safety net for any leftover text)
  document.title = document.title.replace(/Constructions?/, 'Constructions');
  document.querySelectorAll('.brand small').forEach(el => {
    el.textContent = 'CONSTRUCTIONS';
  });

  // Scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (reduce) return;

  // Floating 3D shapes in hero
  const hero = document.querySelector('.hero');
  if (hero) {
    [
      ['y', 64, '8%', '46%', '0s'],
      ['', 44, '72%', '4%', '-4s'],
      ['y', 30, '86%', '58%', '-8s'],
      ['', 54, '3%', '78%', '-2s']
    ].forEach(([c, s, l, t, d]) => {
      const e = document.createElement('i');
      e.className = 'fx-shape ' + c;
      e.style.cssText = `width:${s}px;height:${s}px;left:${l};top:${t};animation-delay:${d}`;
      hero.appendChild(e);
    });
  }

  // 3D tilt + light sheen on cards
  if (fine) {
    document.querySelectorAll('.feature-card,.benefit-card,.role-card').forEach(card => {
      card.classList.add('tilt');
      const sheen = document.createElement('span');
      sheen.className = 'shine';
      card.appendChild(sheen);
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 14}deg) translateY(-8px) scale(1.02)`;
        card.style.setProperty('--mx', x * 100 + '%');
        card.style.setProperty('--my', y * 100 + '%');
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });

    // Hero phone follows the pointer
    const vis = document.querySelector('.hero-visual-promo');
    const art = document.querySelector('.hero-3d-art');
    if (vis && art) {
      vis.addEventListener('pointermove', e => {
        const r = vis.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        art.style.animation = 'none';
        art.style.transform = `perspective(1400px) rotateY(${-13 + x * 22}deg) rotateX(${4 - y * 16}deg) rotateZ(-1deg) translate3d(${x * 20}px,${-14 + y * 14}px,60px)`;
      });
      vis.addEventListener('pointerleave', () => {
        art.style.transform = '';
        art.style.animation = '';
      });
    }
  }

  // Scroll parallax for glows, shapes and the screenshot gallery
  const glows = document.querySelectorAll('.page-glow');
  const shots = document.querySelectorAll('.screen-item');
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      glows.forEach((g, i) => (g.style.transform = `translateY(${y * (i ? -0.08 : 0.12)}px)`));
      shots.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const p = (r.top - innerHeight / 2) / innerHeight;
        s.style.translate = `0 ${p * (i % 2 ? -28 : 28)}px`;
      });
      ticking = false;
    });
  }, { passive: true });

  // Count-up for dashboard numbers
  document.querySelectorAll('.mini-stats b').forEach(el => {
    const end = parseInt(el.textContent, 10);
    if (isNaN(end)) return;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min((t - t0) / 1200, 1);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3)))).padStart(2, '0');
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
    io.observe(el);
  });
})();