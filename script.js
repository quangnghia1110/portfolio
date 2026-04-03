(function(){
  /* Mobile nav toggle */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* Scroll animations (fade-up, fade-left, fade-right, scale-in, stagger) */
  const animated = document.querySelectorAll('.fade-up,.fade-left,.fade-right,.scale-in,.stagger');
  const animObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.classList.contains('stagger')) {
          e.target.querySelectorAll('.skill-badge').forEach((b, i) => {
            b.style.transitionDelay = (i * 0.06) + 's';
          });
        }
        animObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  animated.forEach(el => animObs.observe(el));

  /* Active nav highlight */
  const allSections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');
  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAs.forEach(a => a.classList.remove('active'));
        const match = document.querySelector('.nav-links a[href="#' + e.target.id + '"]');
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  allSections.forEach(s => activeObs.observe(s));

  /* Scroll progress bar */
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
  });

  /* Cursor glow follow */
  const glow = document.getElementById('cursorGlow');
  if (window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* Particles background */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 45;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      r: Math.random() * 1.5 + .5
    });
  }
  function drawParticles() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(100,255,218,.25)';
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(100,255,218,' + (.08 * (1 - dist / 150)) + ')';
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* Nav shrink on scroll */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) nav.style.boxShadow = '0 4px 20px rgba(0,0,0,.3)';
    else nav.style.boxShadow = 'none';
  });

  /* Preloader */
  window.addEventListener('load', () => {
    document.getElementById('preloader').classList.add('hidden');
  });

  /* Back to top button */
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backBtn.classList.add('visible');
    else backBtn.classList.remove('visible');
  });
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Theme toggle */
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') { document.body.classList.add('light'); themeBtn.innerHTML = '\u2600'; }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeBtn.innerHTML = isLight ? '\u2600' : '\u263E';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  /* Animated counters */
  function animateCounter(el, target, suffix, prefix) {
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = (prefix || '') + (Number.isInteger(target) ? Math.floor(current) : current.toFixed(2)) + (suffix || '');
    }, 16);
  }
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const val = e.target.querySelector('.highlight-value');
        const text = val.textContent.trim();
        if (text.includes('3.61')) { val.textContent = '0'; animateCounter(val, 3.61, ' / 4.0'); }
        else if (text.includes('835')) { val.textContent = '0'; animateCounter(val, 835, '', 'TOEIC '); }
        counterObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.highlight-card').forEach(c => counterObs.observe(c));

  /* ========== TYPEWRITER EFFECT ========== */
  const roles = [
    'Backend Engineer',
    'Java Developer',
    'Spring Boot Specialist',
    'Problem Solver',
    'API Architect'
  ];
  const heroTitle = document.getElementById('heroTitle');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const TYPE_SPEED = 80;
  const DELETE_SPEED = 40;
  const PAUSE_AFTER_TYPE = 2000;
  const PAUSE_AFTER_DELETE = 500;

  function typeWriter() {
    const current = roles[roleIndex];
    if (!isDeleting) {
      heroTitle.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeWriter, PAUSE_AFTER_TYPE);
        return;
      }
      setTimeout(typeWriter, TYPE_SPEED);
    } else {
      heroTitle.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeWriter, PAUSE_AFTER_DELETE);
        return;
      }
      setTimeout(typeWriter, DELETE_SPEED);
    }
  }
  /* Start typewriter after hero animation completes */
  setTimeout(typeWriter, 1500);

  /* ========== SKILL PROGRESS BARS ========== */
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          const pct = bar.getAttribute('data-pct');
          bar.style.width = pct + '%';
        });
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  const barSection = document.getElementById('skillBars');
  if (barSection) barObs.observe(barSection);

})();
