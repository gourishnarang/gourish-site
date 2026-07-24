/* ============================================================
   GOURISH NARANG — VOL. I
   Scroll-scrubbed hero: the scene only moves when YOU move.
   GSAP ScrollTrigger + Lenis + canvas spark + Three.js helix
   ============================================================ */

/* ---------- CONFIG: tweak these, nothing else needed ---------- */
const CONFIG = {
  // Where the finger-spark lives inside the hero (fractions of panel width/height)
  spark: { x: 0.50, y: 0.137 },
  touchAt: 0.58,           // hero scroll progress (0-1) where the fingers touch
  heroScrollLength: 200,   // how many % of viewport height the hero pin lasts
  sparkRate: 6,            // particles/frame while scrolling past the touch
  burstSize: 220,          // particles on the touch moment
  pink: '#ff2d9b',
  bone: '#ede8dc',
};

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Fail-safe: if CDNs are blocked, still show the site ---------- */
function bailStatic() {
  document.querySelectorAll('.reveal, .reveal-line').forEach((el) => {
    el.style.opacity = 1; el.style.transform = 'none';
  });
  const pre = document.getElementById('preloader');
  if (pre) pre.remove();
}
if (!window.gsap || !window.ScrollTrigger) { bailStatic(); }
else { init(); }

function init() {
  gsap.registerPlugin(ScrollTrigger);

  // Phone: drop the heavy pinned/scrubbed choreography, show scenes statically.
  const isMobile = window.matchMedia('(max-width: 780px)').matches;

  /* =============== SMOOTH SCROLL (Lenis, optional) =============== */
  let lenis = null;
  if (window.Lenis && !prefersReduced) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.0 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  document.querySelectorAll('a[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.6 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* =============== CURSOR =============== */
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (cursor && matchMedia('(hover:hover)').matches) {
    // same CSS-transform parsing trap: re-anchor centering as percents
    gsap.set([cursor, ring], { xPercent: -50, yPercent: -50, x: 0, y: 0 });
    const cx = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power2' });
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power2' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power2' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power2' });
    window.addEventListener('mousemove', (e) => {
      if (!document.body.classList.contains('cursor-ready')) document.body.classList.add('cursor-ready');
      cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY);
    });
    document.querySelectorAll('a, button, .writing-row, .proj-card').forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* =============== MOUSE PARALLAX (the "3D scene" illusion) =============== */
  if (!prefersReduced && matchMedia('(hover:hover)').matches) {
    const movers = [...document.querySelectorAll('.layer[data-depth]')].map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth) * (el.hasAttribute('data-invert') ? -1 : 1),
      qx: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      qy: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
    }));
    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      const ny = (e.clientY / innerHeight - 0.5) * 2;
      movers.forEach((m) => {
        m.qx(-nx * m.depth * 240);
        m.qy(-ny * m.depth * 140);
      });
    });
  }

  /* =============== SCROLL PARALLAX (non-hero sections) =============== */
  if (!prefersReduced) {
    document.querySelectorAll('[data-scrollspeed]').forEach((el) => {
      const panel = el.closest('.panel');
      if (panel && panel.id === 'overture') return; // hero is fully scrub-choreographed
      const speed = parseFloat(el.dataset.scrollspeed);
      gsap.fromTo(el, { yPercent: -speed * 18 }, {
        yPercent: speed * 18,
        ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    document.querySelectorAll('[data-drift]').forEach((el) => {
      const dir = el.hasAttribute('data-invert') ? -1 : 1;
      // x:0,y:0 is critical — it clears the px offset GSAP parses out of the
      // CSS translate(-50%,-50%), which otherwise double-shifts the word left.
      gsap.fromTo(el, { xPercent: -50 + 8 * dir, yPercent: -50, x: 0, y: 0 }, {
        xPercent: -50 - 8 * dir,
        yPercent: -50,
        x: 0,
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: el.closest('.panel'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  /* =============== IDLE LIFE ===============
     Nothing is ever perfectly still: every image breathes on a slow cycle,
     each with its own period and phase. Drift lives on the img INSIDE each
     layer — the wrapper belongs to the cursor parallax, so they never fight. */
  if (!prefersReduced) {
    document.querySelectorAll('.layer img, .portal-bg, .proj-card img').forEach((img, i) => {
      const isFigure = !!img.closest('.layer-figure, .layer-portrait');
      gsap.to(img, {
        y: 5 + (i % 3) * 3,
        scale: 1.012 + (i % 2) * 0.006,
        rotation: isFigure ? ((i % 2 ? 1 : -1) * 0.35) : 0,
        duration: 4.5 + (i % 4) * 1.2,
        delay: (i % 5) * 0.55,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    });
  }

  /* =============== REVEALS =============== */
  document.querySelectorAll('.reveal-line').forEach((line) => {
    const inner = document.createElement('span');
    inner.style.display = 'inline-block';
    while (line.firstChild) inner.appendChild(line.firstChild);
    line.appendChild(inner);
    line.style.overflow = 'hidden';
    gsap.set(inner, { yPercent: 115 });
  });

  ScrollTrigger.batch('main .panel:not(#overture) .reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, {
      opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12,
    }),
  });

  /* =============== RAIL SCROLLSPY =============== */
  const railLinks = [...document.querySelectorAll('.rail-link')];
  document.querySelectorAll('main .panel').forEach((panel, i) => {
    ScrollTrigger.create({
      trigger: panel,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => {
        if (self.isActive && railLinks[i]) {
          railLinks.forEach((l) => l.classList.remove('is-active'));
          railLinks[i].classList.add('is-active');
        }
      },
    });
  });

  /* =============== PROJECTS: pinned card/description swap =============== */
  const cards = [...document.querySelectorAll('.proj-card')];
  const texts = [...document.querySelectorAll('.proj-text')];
  const idxEl = document.getElementById('projIndex');
  const total = cards.length;
  let current = -1;

  function setProject(i) {
    if (i === current) return;
    current = i;
    cards.forEach((c, k) => {
      c.classList.toggle('is-active', k === i);
      c.classList.toggle('is-prev', k === i - 1);
    });
    texts.forEach((t, k) => t.classList.toggle('is-active', k === i));
    idxEl.textContent = String(i + 1).padStart(2, '0');
  }
  setProject(0);

  // Desktop only: pin & scrub through the cards. Phone shows all cards stacked (CSS).
  if (!isMobile) {
    ScrollTrigger.create({
      trigger: '#projects',
      start: 'top top',
      end: '+=' + (total - 1) * 100 + '%',
      pin: '.projects-stage',
      anticipatePin: 1,
      refreshPriority: 1, // refresh AFTER the hero pin (priority 2) so its spacer is accounted for
      onUpdate: (self) => setProject(Math.min(total - 1, Math.round(self.progress * (total - 1)))),
    });
  }

  /* =============== SPARK STATE (driven by hero scroll) =============== */
  let heroP = 0;      // hero scrub progress 0..1
  let heroVel = 0;    // scroll velocity, decays each frame
  let lastP = 0;

  function heroProgress(p, v) {
    // one-shot burst exactly when the fingers meet (forward crossing)
    if (lastP < CONFIG.touchAt && p >= CONFIG.touchAt) sparkBurst(CONFIG.burstSize);
    heroP = p;
    heroVel = v;
    lastP = p;
  }

  /* =============== PRELOADER (time-based — it's a loader) =============== */
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const preNum = document.getElementById('preNum');

  gsap.set('.pre-mask-inner', { yPercent: 112 });
  gsap.set('#sparkGlow', { opacity: 0, scale: 0.25 });

  // circle clip helper — always centered on the spark point
  const circ = (r) => 'circle(' + r + '% at ' + (CONFIG.spark.x * 100) + '% ' + (CONFIG.spark.y * 100) + '%)';
  gsap.set('#heroPortal', { clipPath: circ(0) });
  gsap.set('#portalRim', { clipPath: circ(0) });

  const preTl = gsap.timeline();
  if (prefersReduced || isMobile) {
    // Static reveal: brief loader, then the name-card scene is simply present.
    preTl.to('.pre-mask-inner', { yPercent: 0, duration: 0.5, ease: 'power3.out' }, 0.1)
      .to('#preFill', { scaleX: 1, duration: 0.8, ease: 'power1.inOut' }, 0.25)
      .to('#preloader', { autoAlpha: 0, duration: 0.5 }, '+=0.1')
      .set('#preloader', { display: 'none' })
      .set('#heroPortal', { clipPath: circ(150) })
      .set('.hero-title .reveal-line span', { yPercent: 0 })
      .to('.portal-copy .reveal', { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      .add(() => startGlowLife());
  } else {
    preTl.to('.pre-mask-inner', { yPercent: 0, duration: 0.9, ease: 'power4.out' }, 0.15)
      .to('#preFill', { scaleX: 1, duration: 1.2, ease: 'power1.inOut' }, 0.35);
    numerals.forEach((n, i) => preTl.call(() => { preNum.textContent = n; }, null, 0.35 + (1.2 / numerals.length) * i));
    preTl.to('#preloader', { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'power4.inOut' }, '+=0.15')
      .set('#preloader', { display: 'none' })
      .add(() => startGlowLife());
  }

  /* =============== HERO: SCROLL-SCRUBBED CHOREOGRAPHY ===============
     The hero pins. Scrolling drives everything — forward OR backward:
       0.00 → 0.68  figures approach from far offscreen
       0.68         fingers touch → particle burst (one-shot)
       0.68 → 0.80  shockwave expands, glow ignites
       0.75 → 1.00  title + copy reveal
     Stop scrolling = elegant still frame (glow breathes, nothing else). */
  if (!prefersReduced && !isMobile) {
    gsap.set('.layer-figure--left', { xPercent: -105, rotation: -6, scale: 0.92 });
    gsap.set('.layer-figure--right', { xPercent: 105, rotation: 6, scale: 0.92 });

    const hero = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '#overture',
        start: 'top top',
        end: '+=' + CONFIG.heroScrollLength + '%',
        pin: true,
        scrub: 0.7,               // the smoothing — this is your 60fps butter
        anticipatePin: 1,
        refreshPriority: 2,       // topmost pin must refresh first — everything below depends on its spacer
        onUpdate: (self) => heroProgress(self.progress, self.getVelocity()),
      },
    });

    const T = CONFIG.touchAt;
    hero
      // approach (slight ease so the last stretch feels like a reach)
      .to('.layer-figure--left', { xPercent: 0, rotation: 0, scale: 1, duration: T, ease: 'power1.inOut' }, 0)
      .to('.layer-figure--right', { xPercent: 0, rotation: 0, scale: 1, duration: T, ease: 'power1.inOut' }, 0)
      // glow builds faintly during approach, ignites at touch
      .fromTo('#sparkGlow', { opacity: 0, scale: 0.25 }, { opacity: 0.35, scale: 0.5, duration: T - 0.08 }, 0.08)
      .to('#sparkGlow', { opacity: 1, scale: 1.15, duration: 0.05, ease: 'power2.in' }, T - 0.02)
      .to('#sparkGlow', { scale: 1, duration: 0.08 }, T + 0.03)
      // shockwave flash — scrubbed, reversing shrinks it back
      .fromTo('#colorwave', { scale: 0.015, opacity: 0 }, { scale: 0.05, opacity: 1, duration: 0.02, ease: 'none' }, T - 0.02)
      .to('#colorwave', { scale: 0.8, opacity: 0, duration: 0.12, ease: 'power1.out' }, T)

      // THE PORTAL — pink rim leads by a thin ring (not a disc: same start,
      // +1.5% radius). power1.in = small circle lingers, then accelerates —
      // you get a moment of peeking into the next world before it swallows you.
      .fromTo('#portalRim', { clipPath: circ(1.5) }, { clipPath: circ(105), duration: 0.32, ease: 'power1.in' }, T + 0.03)
      .fromTo('#heroPortal', { clipPath: circ(0) }, { clipPath: circ(100), duration: 0.32, ease: 'power1.in' }, T + 0.03)

      // name + copy reveal inside the portal, settle before unpin
      .to('.hero-title .reveal-line span', { yPercent: 0, duration: 0.10, stagger: 0.04, ease: 'power2.out' }, 0.82)
      .to('.portal-copy .reveal', { opacity: 1, y: 0, duration: 0.09, stagger: 0.04, ease: 'power2.out' }, 0.88);
      // 0.97 → 1.00 is a deliberate still frame before the pin releases
  }

  /* =============== WHO: portrait rides in from the right =============== */
  if (!prefersReduced && !isMobile) {
    gsap.fromTo('#who .layer-portrait', { xPercent: 55, rotation: 2 }, {
      xPercent: 0, rotation: 0, ease: 'none',
      scrollTrigger: { trigger: '#who', start: 'top bottom', end: 'top 12%', scrub: 0.5 },
    });
  }

  /* =============== SPARK CANVAS =============== */
  const sparkCanvas = document.getElementById('spark');
  const glow = document.getElementById('sparkGlow');
  const heroEl = document.getElementById('overture');
  const ctx = sparkCanvas.getContext('2d');
  let particles = [];
  let sw = 0, sh = 0, sx = 0, sy = 0;

  function sizeSpark() {
    sw = sparkCanvas.width = heroEl.offsetWidth;
    sh = sparkCanvas.height = heroEl.offsetHeight;
    sx = sw * CONFIG.spark.x;
    sy = sh * CONFIG.spark.y;
    glow.style.left = (CONFIG.spark.x * 100) + '%';
    glow.style.top = (CONFIG.spark.y * 100) + '%';
    const wave = document.getElementById('colorwave');
    if (wave) {
      wave.style.left = (CONFIG.spark.x * 100) + '%';
      wave.style.top = (CONFIG.spark.y * 100) + '%';
    }
  }
  sizeSpark();
  window.addEventListener('resize', sizeSpark);

  function spawn(n, spread) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.4 + Math.random() * (spread ? 7 : 2.2));
      particles.push({
        x: sx + (Math.random() - 0.5) * 6,
        y: sy + (Math.random() - 0.5) * 6,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.6,
        life: 0,
        max: 30 + Math.random() * 50,
        size: 0.6 + Math.random() * (spread ? 2.4 : 1.4),
        pink: Math.random() > 0.45,
      });
    }
  }
  function sparkBurst(n) {
    spawn(n, true);
    gsap.fromTo(glow, { filter: 'brightness(1.8)' }, { filter: 'brightness(1)', duration: 0.7, ease: 'power2.out' });
  }

  // "little life": the glow breathes via brightness only — never fights the scrub
  let glowLifeOn = false;
  function startGlowLife() {
    if (glowLifeOn || prefersReduced) return;
    glowLifeOn = true;
    (function breathe() {
      gsap.to(glow, {
        filter: 'brightness(' + (0.88 + Math.random() * 0.28) + ')',
        duration: 0.2 + Math.random() * 0.4,
        ease: 'sine.inOut',
        onComplete: breathe,
      });
    })();
  }

  let heroVisible = true;
  ScrollTrigger.create({
    trigger: heroEl, start: 'top bottom', end: 'bottom top',
    onToggle: (self) => { heroVisible = self.isActive; },
  });

  function drawSpark() {
    requestAnimationFrame(drawSpark);
    if (!heroVisible) return;
    ctx.clearRect(0, 0, sw, sh);

    // emission is scroll-driven: lively while you scrub, near-still when you stop
    if (!prefersReduced) {
      heroVel *= 0.92; // decay
      const scrolling = Math.abs(heroVel) > 60;
      if (heroP >= CONFIG.touchAt && heroP < 0.82) { // portal covers the sparks after 0.82
        if (scrolling) spawn(Math.round(CONFIG.sparkRate + Math.min(14, Math.abs(heroVel) / 500)), false);
        else if (Math.random() < 0.25) spawn(1, false); // faint idle shimmer
      } else if (heroP > 0.3 && heroP < CONFIG.touchAt && scrolling) {
        spawn(1, false); // pre-touch static crackle while approaching
      }
    }

    ctx.globalCompositeOperation = 'lighter';
    particles = particles.filter((p) => p.life < p.max);
    for (const p of particles) {
      p.life++;
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.985; p.vy *= 0.985;
      const t = 1 - p.life / p.max;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
      ctx.fillStyle = p.pink
        ? 'rgba(255,45,155,' + (0.9 * t) + ')'
        : 'rgba(255,244,214,' + (0.95 * t) + ')';
      ctx.fill();
    }
  }
  drawSpark();

  /* =============== THREE.JS HELIX (Signal section) =============== */
  const helixCanvas = document.getElementById('helix');
  if (window.THREE && helixCanvas) {
    let started = false;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) { started = true; startHelix(); io.disconnect(); }
    }, { rootMargin: '200px' });
    io.observe(helixCanvas);

    function startHelix() {
      const renderer = new THREE.WebGLRenderer({ canvas: helixCanvas, alpha: true, antialias: true });
      const parent = helixCanvas.parentElement;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 26;

      const group = new THREE.Group();
      scene.add(group);

      const turns = 2.6, per = 220, radius = 3.4, height = 22;
      const pink = new THREE.Color(CONFIG.pink);
      const bone = new THREE.Color(CONFIG.bone);

      function strandGeometry(phase) {
        const pos = [];
        for (let i = 0; i <= per; i++) {
          const f = i / per;
          const a = f * turns * Math.PI * 2 + phase;
          pos.push(Math.cos(a) * radius, -height / 2 + f * height, Math.sin(a) * radius);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        return g;
      }

      const matPink = new THREE.PointsMaterial({ color: pink, size: 0.16, transparent: true, opacity: 0.95 });
      const matBone = new THREE.PointsMaterial({ color: bone, size: 0.13, transparent: true, opacity: 0.8 });
      group.add(new THREE.Points(strandGeometry(0), matPink));
      group.add(new THREE.Points(strandGeometry(Math.PI), matBone));

      const rungMat = new THREE.LineBasicMaterial({ color: bone, transparent: true, opacity: 0.22 });
      for (let i = 0; i <= 26; i++) {
        const f = i / 26;
        const a = f * turns * Math.PI * 2;
        const y = -height / 2 + f * height;
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius),
          new THREE.Vector3(Math.cos(a + Math.PI) * radius, y, Math.sin(a + Math.PI) * radius),
        ]);
        group.add(new THREE.Line(g, rungMat));
      }

      group.rotation.z = 0.35;

      let mx = 0, my = 0;
      window.addEventListener('mousemove', (e) => {
        mx = (e.clientX / innerWidth - 0.5) * 2;
        my = (e.clientY / innerHeight - 0.5) * 2;
      });

      function sizeHelix() {
        const w = parent.offsetWidth, h = parent.offsetHeight;
        renderer.setSize(w, h, false);
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      sizeHelix();
      window.addEventListener('resize', sizeHelix);

      (function render() {
        requestAnimationFrame(render);
        group.rotation.y += 0.0035 + mx * 0.004;
        group.rotation.x += ((my * 0.25) - group.rotation.x) * 0.04;
        renderer.render(scene, camera);
      })();
    }
  }

  // CRITICAL: sort triggers by document position + priority, then recalc.
  // Without this, the projects pin measures its position before the hero's
  // 200% pin-spacer exists and pins itself ~2 screens early.
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
