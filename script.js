/**
 * Portfolio Interactions — Chitikiredday Amara Jyothi
 * Vanilla JavaScript (no external dependencies)
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initCopyrightYear();
    initNavigation();
    initScrollEffects();
    initTypingEffect();
    initScrollReveal();
    initScoreBars();
    initCounters();
    initSpotlightCards();
    initSmokeCursor();
    initCopyEmail();
    initBackToTop();
  });

  /* ==================== 1. DYNAMIC COPYRIGHT YEAR ==================== */
  function initCopyrightYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ==================== 2. RESPONSIVE NAVIGATION & SMOOTH SCROLL ==================== */
  function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const header = document.getElementById('siteHeader');

    function setMenuOpen(isOpen) {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navMenu.classList.toggle('open', isOpen);
      if (navBackdrop) {
        navBackdrop.classList.toggle('visible', isOpen);
      }
      document.body.classList.toggle('nav-open', isOpen);
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function () {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!expanded);
      });

      if (navBackdrop) {
        navBackdrop.addEventListener('click', function () {
          setMenuOpen(false);
        });
      }

      // Close mobile menu when pressing Escape
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('open')) {
          setMenuOpen(false);
          navToggle.focus();
        }
      });

      // Close mobile menu when clicking outside header/menu
      document.addEventListener('click', function (event) {
        if (!navMenu.classList.contains('open')) return;
        const target = event.target;
        if (header && !header.contains(target)) {
          setMenuOpen(false);
        }
      });

      // Reset mobile drawer state when resizing to desktop
      window.addEventListener('resize', function () {
        if (window.innerWidth > 920 && navMenu.classList.contains('open')) {
          setMenuOpen(false);
        }
      });
    }

    // Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        setMenuOpen(false);

        const headerHeight = header ? header.offsetHeight : 76;
        const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 2;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    });

    // Active section tracking on scroll
    const trackedSections = navLinks
      .map(function (link) {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    function updateActiveLink() {
      if (!trackedSections.length) return;

      const headerHeight = header ? header.offsetHeight : 76;
      const scrollPosition = window.scrollY + headerHeight + 120;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      let activeId = trackedSections[0].id;

      if (nearBottom) {
        activeId = trackedSections[trackedSections.length - 1].id;
      } else {
        for (let i = 0; i < trackedSections.length; i++) {
          const section = trackedSections[i];
          if (scrollPosition >= section.offsetTop) {
            activeId = section.id;
          }
        }
      }

      navLinks.forEach(function (link) {
        const isActive = link.getAttribute('href') === '#' + activeId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    let scrollTicking = false;
    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(function () {
          updateActiveLink();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });

    updateActiveLink();
  }

  /* ==================== 3. HEADER & SCROLL PROGRESS ==================== */
  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgress');
    let ticking = false;

    function updateScrollUI() {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 36);
      }

      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
        progressBar.style.width = pct.toFixed(2) + '%';
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    updateScrollUI();
  }

  /* ==================== 4. HERO TYPING EFFECT ==================== */
  function initTypingEffect() {
    const typingEl = document.getElementById('typingText');
    if (!typingEl) return;

    const phrases = [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Problem Solving',
      'Software Development'
    ];

    // Keep static phrase for reduced-motion preference
    if (prefersReducedMotion) {
      typingEl.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = false;

    function tick() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typingEl.textContent = currentPhrase.slice(0, charIndex);

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 420;
      }

      window.setTimeout(tick, delay);
    }

    window.setTimeout(function () {
      isDeleting = true;
      tick();
    }, 2000);
  }

  /* ==================== 5. SCROLL REVEAL (INTERSECTION OBSERVER) ==================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const delay = Number(el.getAttribute('data-reveal-delay')) || 0;

          if (delay > 0) {
            window.setTimeout(function () {
              el.classList.add('is-visible');
            }, delay);
          } else {
            el.classList.add('is-visible');
          }

          obs.unobserve(el);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -48px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ==================== 6. EDUCATION SCORE INDICATOR BARS ==================== */
  function initScoreBars() {
    const fills = document.querySelectorAll('.score-fill[data-width]');
    if (!fills.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      fills.forEach(function (bar) {
        bar.style.width = bar.getAttribute('data-width') || '0%';
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const bar = entry.target;
          bar.style.width = bar.getAttribute('data-width') || '0%';
          obs.unobserve(bar);
        });
      },
      { threshold: 0.4 }
    );

    fills.forEach(function (bar) {
      observer.observe(bar);
    });
  }

  /* ==================== 7. ANIMATED ACHIEVEMENT COUNTERS ==================== */
  function initCounters() {
    const counters = document.querySelectorAll('.counter[data-target]');
    if (!counters.length) return;

    function formatValue(el, value) {
      const decimals = Number(el.getAttribute('data-decimals')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      return value.toFixed(decimals) + suffix;
    }

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      if (!Number.isFinite(target)) return;

      if (prefersReducedMotion) {
        el.textContent = formatValue(el, target);
        return;
      }

      const duration = 1500;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        el.textContent = formatValue(el, progress < 1 ? current : target);

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.45 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* ==================== 8. MOUSE SPOTLIGHT ON GLASS CARDS ==================== */
  function initSpotlightCards() {
    if (!hasFinePointer || prefersReducedMotion) return;

    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
      });
    });
  }

  /* ==================== 8B. SMOKY CURSOR EFFECT ==================== */
  function initSmokeCursor() {
    if (!hasFinePointer || prefersReducedMotion) return;

    const canvas = document.getElementById('smokeCursor');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;

    const particles = [];
    const MAX_PARTICLES = 150;
    let lastPointerX = null;
    let lastPointerY = null;
    let activePointerX = -999;
    let activePointerY = -999;
    let hasPointer = false;
    let colorCycle = 0;

    // Palette matched to the portfolio background (#080B18, #10162B) & accents (#9B6DFF, #4DA6FF)
    const palette = [
      { r: 155, g: 109, b: 255, alpha: 0.30 }, // Purple accent (#9B6DFF)
      { r: 77, g: 166, b: 255, alpha: 0.26 },  // Blue accent (#4DA6FF)
      { r: 88, g: 72, b: 178, alpha: 0.34 },   // Deep indigo-violet midtone
      { r: 34, g: 52, b: 112, alpha: 0.38 }    // Luminous midnight-blue echoing #10162B
    ];

    // Pre-render soft, multi-lobed organic smoke puff sprites for silky GPU rendering
    function createSmokeSprite(color) {
      const size = 160;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const octx = off.getContext('2d');
      const cx = size / 2;
      const cy = size / 2;

      const lobes = [
        { ox: 0, oy: 0, rad: size * 0.44, a: 0.72 },
        { ox: -14, oy: -10, rad: size * 0.32, a: 0.45 },
        { ox: 15, oy: 8, rad: size * 0.34, a: 0.42 },
        { ox: 6, oy: -16, rad: size * 0.26, a: 0.34 },
        { ox: -10, oy: 15, rad: size * 0.28, a: 0.36 }
      ];

      lobes.forEach(function (lobe) {
        const grad = octx.createRadialGradient(
          cx + lobe.ox,
          cy + lobe.oy,
          0,
          cx + lobe.ox,
          cy + lobe.oy,
          lobe.rad
        );
        const peak = (color.alpha * lobe.a).toFixed(3);
        const mid = (color.alpha * lobe.a * 0.42).toFixed(3);
        grad.addColorStop(0, 'rgba(' + color.r + ',' + color.g + ',' + color.b + ',' + peak + ')');
        grad.addColorStop(0.45, 'rgba(' + color.r + ',' + color.g + ',' + color.b + ',' + mid + ')');
        grad.addColorStop(1, 'rgba(' + color.r + ',' + color.g + ',' + color.b + ',0)');
        octx.fillStyle = grad;
        octx.beginPath();
        octx.arc(cx + lobe.ox, cy + lobe.oy, lobe.rad, 0, Math.PI * 2);
        octx.fill();
      });

      return off;
    }

    const sprites = palette.map(createSmokeSprite);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnPuff(x, y, vx, vy, sizeScale) {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }

      const sprite = sprites[colorCycle % sprites.length];
      colorCycle++;

      const life = 0.95 + Math.random() * 0.85;
      particles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: vx * 0.14 + (Math.random() - 0.5) * 26,
        vy: vy * 0.14 - (14 + Math.random() * 24),
        size: (38 + Math.random() * 34) * (sizeScale || 1),
        grow: 46 + Math.random() * 44,
        age: 0,
        life: life,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.65,
        swirlPhase: Math.random() * Math.PI * 2,
        swirlSpeed: 1.4 + Math.random() * 1.4,
        sprite: sprite
      });

      ensureLoop();
    }

    function ensureLoop() {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(render);
    }

    function render(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient aura halo around active cursor position
      if (hasPointer) {
        const aura = ctx.createRadialGradient(
          activePointerX,
          activePointerY,
          0,
          activePointerX,
          activePointerY,
          120
        );
        aura.addColorStop(0, 'rgba(155, 109, 255, 0.13)');
        aura.addColorStop(0.5, 'rgba(77, 166, 255, 0.06)');
        aura.addColorStop(1, 'rgba(8, 11, 24, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(activePointerX, activePointerY, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;

        if (p.age >= p.life) {
          particles.splice(i, 1);
          continue;
        }

        const t = p.age / p.life;
        // Organic horizontal swirl drift & gentle upward curl
        const swirl = Math.sin(p.swirlPhase + p.age * p.swirlSpeed) * 18;
        p.vx *= 0.96;
        p.vy = p.vy * 0.965 - 6 * dt;
        p.x += (p.vx + swirl) * dt;
        p.y += p.vy * dt;
        p.size += p.grow * dt * (1 - t * 0.35);
        p.rotation += p.spin * dt;

        // Smooth fade-in then silky fade-out
        const fadeIn = Math.min(1, t / 0.16);
        const fadeOut = Math.pow(1 - t, 1.85);
        const alpha = fadeIn * fadeOut;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const half = p.size / 2;
        ctx.drawImage(p.sprite, -half, -half, p.size, p.size);
        ctx.restore();
      }

      if (particles.length > 0 || hasPointer) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    function onPointerMove(event) {
      if (event.pointerType === 'touch') return;

      const x = event.clientX;
      const y = event.clientY;
      activePointerX = x;
      activePointerY = y;
      hasPointer = true;

      if (lastPointerX === null || lastPointerY === null) {
        lastPointerX = x;
        lastPointerY = y;
        spawnPuff(x, y, 0, 0, 1);
        return;
      }

      const dx = x - lastPointerX;
      const dy = y - lastPointerY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 6) {
        // Interpolate along fast mouse sweeps so the smoke trail stays continuous
        const steps = Math.min(5, Math.max(1, Math.floor(dist / 16)));
        for (let s = 1; s <= steps; s++) {
          const ratio = s / steps;
          spawnPuff(
            lastPointerX + dx * ratio,
            lastPointerY + dy * ratio,
            dx * 1.6,
            dy * 1.6,
            0.95 + Math.min(0.45, dist / 140)
          );
        }
        lastPointerX = x;
        lastPointerY = y;
      } else {
        ensureLoop();
      }
    }

    function onPointerDown(event) {
      if (event.pointerType === 'touch') return;
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const speed = 55 + Math.random() * 45;
        spawnPuff(
          event.clientX,
          event.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          1.25
        );
      }
    }

    function onPointerLeave() {
      hasPointer = false;
      lastPointerX = null;
      lastPointerY = null;
    }

    function onVisibilityChange() {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && (particles.length > 0 || hasPointer)) {
        ensureLoop();
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
  }

  /* ==================== 9. COPY EMAIL TO CLIPBOARD ==================== */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyLabel = document.getElementById('copyBtnLabel');
    const copyStatus = document.getElementById('copyStatus');
    if (!copyBtn) return;

    let resetTimer = null;

    function showFeedback(message) {
      if (copyLabel) copyLabel.textContent = 'Copied!';
      copyBtn.classList.add('copied');
      if (copyStatus) copyStatus.textContent = message;

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        if (copyLabel) copyLabel.textContent = 'Copy';
        copyBtn.classList.remove('copied');
        if (copyStatus) copyStatus.textContent = '';
      }, 2200);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showFeedback('Email address copied to clipboard.');
      } catch (err) {
        if (copyStatus) copyStatus.textContent = 'Could not copy email automatically.';
      }
      document.body.removeChild(textarea);
    }

    copyBtn.addEventListener('click', function () {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showFeedback('Email address copied to clipboard.');
          },
          function () {
            fallbackCopy(email);
          }
        );
      } else {
        fallbackCopy(email);
      }
    });
  }

  /* ==================== 10. BACK TO TOP BUTTON ==================== */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    btn.hidden = false;

    function toggleVisibility() {
      btn.classList.toggle('visible', window.scrollY > 460);
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
