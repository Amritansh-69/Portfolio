/* ============================================
   AMRITANSH — PORTFOLIO
   Canvas Space Scene + Interactions
   ============================================ */

/* ============================================
   [1] AURORA SPACE BACKGROUND
   ============================================ */
class SpaceScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.W = this.H = 0;
    this.t = 0;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    // Aurora nebula blobs — position as fraction of viewport, then scaled
    this.blobs = [
      { ox: 0.15, oy: 0.20, r: 0.50, rgb: [8, 47, 120],  op: 0.22, spd: 0.00035, ph: 0.0 },
      { ox: 0.80, oy: 0.70, r: 0.55, rgb: [15, 88, 160], op: 0.18, spd: 0.00028, ph: 1.8 },
      { ox: 0.50, oy: 0.55, r: 0.65, rgb: [5, 35, 90],   op: 0.14, spd: 0.00020, ph: 0.9 },
      { ox: 0.30, oy: 0.75, r: 0.48, rgb: [10, 70, 130], op: 0.16, spd: 0.00032, ph: 2.5 },
      { ox: 0.75, oy: 0.20, r: 0.44, rgb: [40, 20, 110], op: 0.15, spd: 0.00030, ph: 3.7 },
      { ox: 0.60, oy: 0.90, r: 0.42, rgb: [0, 55, 100],  op: 0.13, spd: 0.00025, ph: 1.2 },
      { ox: 0.10, oy: 0.60, r: 0.40, rgb: [20, 15, 80],  op: 0.12, spd: 0.00038, ph: 4.1 },
    ];

    // Star field — stored as fractions
    this.stars = Array.from({ length: 220 }, () => ({
      fx:    Math.random(),
      fy:    Math.random(),
      sz:    Math.random() * 1.3 + 0.2,
      base:  Math.random() * 0.45 + 0.08,
      tspd:  Math.random() * 0.018 + 0.004,
      tph:   Math.random() * Math.PI * 2,
      depth: Math.random() * 0.7 + 0.15,
    }));

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
    window.addEventListener('mousemove', e => {
      this.mouse.tx = e.clientX;
      this.mouse.ty = e.clientY;
    }, { passive: true });
    this.loop();
  }

  resize() {
    this.W = this.canvas.width  = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
    if (!this.mouse.tx) {
      this.mouse.x  = this.W / 2;
      this.mouse.y  = this.H / 2;
      this.mouse.tx = this.W / 2;
      this.mouse.ty = this.H / 2;
    }
  }

  drawBlobs() {
    const { ctx, W, H, t, mouse } = this;
    const mx = (mouse.x / W - 0.5) * 0.07;
    const my = (mouse.y / H - 0.5) * 0.07;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    this.blobs.forEach(b => {
      const x = (b.ox + Math.sin(t * b.spd + b.ph)        * 0.13 + mx) * W;
      const y = (b.oy + Math.cos(t * b.spd * 0.65 + b.ph) * 0.10 + my) * H;
      const r = b.r * Math.min(W, H);

      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const [r2, g2, b2] = b.rgb;
      g.addColorStop(0,    `rgba(${r2},${g2},${b2},${b.op})`);
      g.addColorStop(0.45, `rgba(${r2},${g2},${b2},${b.op * 0.25})`);
      g.addColorStop(1,    `rgba(${r2},${g2},${b2},0)`);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  drawStars() {
    const { ctx, W, H, t, mouse } = this;
    const cx = W / 2, cy = H / 2;
    const mx = (mouse.x - cx) * 0.012;
    const my = (mouse.y - cy) * 0.012;

    this.stars.forEach(s => {
      const px = ((s.fx * W + mx * s.depth) % W + W) % W;
      const py = ((s.fy * H + my * s.depth) % H + H) % H;
      const a  = s.base * (0.55 + 0.45 * Math.sin(t * s.tspd + s.tph));

      ctx.beginPath();
      ctx.arc(px, py, s.sz, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(195, 220, 255, ${a})`;
      ctx.fill();
    });
  }

  drawVignette() {
    const { ctx, W, H } = this;
    const v = ctx.createRadialGradient(W/2, H/2, H * 0.22, W/2, H/2, H * 0.95);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.72)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }

  loop() {
    const { ctx, W, H } = this;

    // Smooth mouse lag
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.055;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.055;

    // Deep space base
    ctx.fillStyle = '#04080f';
    ctx.fillRect(0, 0, W, H);

    this.drawBlobs();
    this.drawStars();
    this.drawVignette();

    this.t++;
    requestAnimationFrame(() => this.loop());
  }
}

/* ============================================
   [2] BOOT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Start the background
  const bgCanvas = document.getElementById('bgCanvas');
  if (bgCanvas) new SpaceScene(bgCanvas);

  // ==========================================
  // CURSOR
  // ==========================================
  const curDot  = document.getElementById('curDot');
  const curRing = document.getElementById('curRing');
  let rx = -100, ry = -100, cx = -100, cy = -100;

  document.addEventListener('mousemove', e => {
    cx = e.clientX; cy = e.clientY;
    curDot.style.left = cx + 'px';
    curDot.style.top  = cy + 'px';
  }, { passive: true });

  (function ringLoop() {
    rx += (cx - rx) * 0.12;
    ry += (cy - ry) * 0.12;
    curRing.style.left = rx + 'px';
    curRing.style.top  = ry + 'px';
    requestAnimationFrame(ringLoop);
  })();

  document.querySelectorAll('a, button, .skill-list li').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
  });

  // ==========================================
  // NAV — SCROLL STATE + ACTIVE LINK
  // ==========================================
  const navEl    = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNav() {
    navEl.classList.toggle('scrolled', window.scrollY > 60);
    let curr = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 320) curr = s.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + curr));
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ==========================================
  // MOBILE MENU
  // ==========================================
  const ham     = document.getElementById('hamburger');
  const mobMenu = document.getElementById('mobMenu');

  function closeMenu() {
    ham.classList.remove('open');
    mobMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    mobMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobMenu.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMenu));

  // ==========================================
  // SMOOTH SCROLL
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        closeMenu();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ==========================================
  // SCROLL REVEAL
  // ==========================================
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 5) * 0.07 + 's';
    revealObs.observe(el);
  });

  // ==========================================
  // PROJECT ACCORDION
  // ==========================================
  document.querySelectorAll('.proj').forEach(proj => {
    const btn = proj.querySelector('.proj-btn');
    btn.addEventListener('click', () => {
      const isOpen = proj.classList.contains('open');

      // Collapse all
      document.querySelectorAll('.proj.open').forEach(p => {
        p.classList.remove('open');
        p.querySelector('.proj-btn').setAttribute('aria-expanded', 'false');
      });

      // Expand this one if it was closed
      if (!isOpen) {
        proj.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==========================================
  // COUNTING STATS
  // ==========================================
  const aboutSection = document.getElementById('about');
  if (aboutSection) {
    let done = false;
    const cntObs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done) {
        done = true;
        document.querySelectorAll('.stat-n').forEach(el => {
          const target = parseInt(el.dataset.to, 10);
          let v = 0;
          const s = target / 50;
          const id = setInterval(() => {
            v = Math.min(v + s, target);
            el.textContent = Math.floor(v);
            if (v >= target) { el.textContent = target + '+'; clearInterval(id); }
          }, 28);
        });
        cntObs.disconnect();
      }
    }, { threshold: 0.4 });
    cntObs.observe(aboutSection);
  }

});
