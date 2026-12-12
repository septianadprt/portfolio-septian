const qs = (s, p=document) => p.querySelector(s);
const qsa = (s, p=document) => [...p.querySelectorAll(s)];

window.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = motionPreference.matches;
  let motionExplicit = false;
  root.dataset.motion = motionPaused ? 'paused' : 'running';

  // Loader
  const loader = qs('#site-loader');
  loader.hidden = false;
  setTimeout(() => loader.remove(), 3500);
  const progress = qs('#loader-progress');
  let percent = 0;
  const timer = setInterval(() => {
    percent = Math.min(percent + Math.random() * 20, 100);
    progress.style.width = percent + '%';
    if (percent >= 100) clearInterval(timer);
  }, 120);
  window.addEventListener('load', () => {
    progress.style.width = '100%';
    setTimeout(() => loader.classList.add('is-hidden'), 350);
    setTimeout(() => loader.remove(), 950);
  });

  // Current year
  qs('#year').textContent = new Date().getFullYear();

  // Theme
  const themeToggle = qs('#theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  themeToggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', root.dataset.theme);
  });
  if (!root.dataset.theme) root.dataset.theme = 'dark';

  // Floating hamburger
  const menuToggle = qs('#menu-toggle');
  const navLinks = qs('#nav-links');
  const navAnchors = qsa('.nav-links a');
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };
  menuToggle?.addEventListener('click', () => {
    const open = !navLinks.classList.contains('is-open');
    navLinks.classList.toggle('is-open', open);
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navAnchors.forEach(a => a.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

  // Active nav / progress
  const sections = qsa('main section[id]');
  const progressBar = qs('#progress');
  const onScroll = () => {
    const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.max(0, Math.min(1, scrolled)) * 100}%`;
    const marker = window.scrollY + 150;
    let activeId = 'home';
    sections.forEach(sec => {
      if (marker >= sec.offsetTop) activeId = sec.id;
    });
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  qsa('.reveal').forEach(el => observer.observe(el));

  // Typing effect
  const words = ['Programming', 'Design', 'Photography', 'Editing', 'Creative Media'];
  const typedWord = qs('#typed-word');
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const typeLoop = () => {
    if (!typedWord) return;
    if (motionPaused) { setTimeout(typeLoop, 250); return; }
    const current = words[wordIndex];
    typedWord.textContent = current.slice(0, charIndex);
    if (!deleting) {
      charIndex++;
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(typeLoop, 1100);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
      }
    }
    setTimeout(typeLoop, deleting ? 45 : 90);
  };
  typeLoop();

  // Tilt cards and portrait 3D
  const tiltTargets = qsa('.tilt-card');
  const tilt = (e, el) => {
    if (motionPaused || window.innerWidth < 761 || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - .5) * 10;
    const rotateX = (.5 - py) * 8;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  };
  tiltTargets.forEach(el => {
    el.addEventListener('mousemove', e => tilt(e, el));
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // Lightbox for certificates
  const lightbox = qs('#lightbox');
  const lightboxImg = qs('#lightbox-image');
  const lightboxTitle = qs('#lightbox-title');
  qsa('.open-lightbox').forEach(btn => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.image;
      lightboxImg.alt = btn.dataset.title || 'Sertifikat';
      lightboxTitle.textContent = btn.dataset.title || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      body.style.overflow = 'hidden';
    });
  });
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    lightboxImg.src = '';
  };
  qs('#lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // Audio controls
  const audio = qs('#bg-audio');
  const musicToggle = qs('#music-toggle');
  let playing = false;
  audio.volume = 0.35;
  musicToggle?.addEventListener('click', async () => {
    try {
      if (!playing) {
        await audio.play();
        playing = true;
        musicToggle.setAttribute('aria-pressed', 'true');
        musicToggle.querySelector('.tool-label').textContent = 'Playing';
      } else {
        audio.pause();
        playing = false;
        musicToggle.setAttribute('aria-pressed', 'false');
        musicToggle.querySelector('.tool-label').textContent = 'Music';
      }
    } catch (err) {
      musicToggle.querySelector('.tool-label').textContent = 'Tap again';
    }
  });

  // Motion toggle
  const motionToggle = qs('#motion-toggle');
  const updateMotion = () => {
    root.dataset.motion = motionPaused ? 'paused' : 'running';
    motionToggle.setAttribute('aria-pressed', String(motionPaused));
    const label = motionPaused ? 'Aktifkan animasi' : 'Jeda animasi';
    motionToggle.setAttribute('aria-label', label);
    motionToggle.title = label;
    motionToggle.querySelector('.tool-label').textContent = motionPaused ? 'Play motion' : 'Motion';
    motionToggle.querySelector('.tool-icon').textContent = motionPaused ? '▶' : '◌';
    if (motionPaused) tiltTargets.forEach(el => el.style.transform = '');
    syncStars();
  };
  motionToggle?.addEventListener('click', () => {
    motionExplicit = true;
    motionPaused = !motionPaused;
    updateMotion();
  });
  motionPreference.addEventListener('change', e => {
    if (!motionExplicit) { motionPaused = e.matches; updateMotion(); }
  });

  // Cinematic starfield
  const canvas = qs('#starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  const resizeCanvas = () => {
    canvas.width = window.innerWidth * Math.min(2, window.devicePixelRatio || 1);
    canvas.height = window.innerHeight * Math.min(2, window.devicePixelRatio || 1);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    const count = Math.min(window.innerWidth < 760 ? 42 : 90, 110);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + .2,
      a: Math.random() * .6 + .25,
      s: Math.random() * .35 + .08
    }));
  };
  let starFrame = null;
  const drawStars = () => {
    starFrame = null;
    if (motionPaused || document.hidden || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      star.y += star.s;
      if (star.y > canvas.height) { star.y = -10; star.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${star.a})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    starFrame = requestAnimationFrame(drawStars);
  };
  function syncStars() {
    if (starFrame !== null) cancelAnimationFrame(starFrame);
    starFrame = null;
    if (!motionPaused && !document.hidden && ctx) starFrame = requestAnimationFrame(drawStars);
  }
  resizeCanvas();
  updateMotion();
  document.addEventListener('visibilitychange', syncStars);
  window.addEventListener('resize', resizeCanvas);
});
