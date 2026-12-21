/* ============================================================
   ADITYA SASE — PORTFOLIO SCRIPTS
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(hover: hover) and (min-width: 992px)').matches;

  /* ----------------------------------------------------------
     1. PRELOADER
  ---------------------------------------------------------- */
  const preloader = document.getElementById('preloader');

  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add('done');
    setTimeout(() => preloader.remove(), 700);
  }

  if (document.readyState === 'complete') {
    setTimeout(hidePreloader, 400);
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 500));
  }

  /* ----------------------------------------------------------
     2. AOS INIT
  ---------------------------------------------------------- */
  if (typeof AOS !== 'undefined' && !prefersReducedMotion) {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70
    });
  }

  /* ----------------------------------------------------------
     3. TYPED.JS
  ---------------------------------------------------------- */
  const typedEl = document.getElementById('typed');

  if (typedEl && typeof Typed !== 'undefined' && !prefersReducedMotion) {
    new Typed(typedEl, {
      strings: [
        'Python Backend Developer',
        'Django Developer',
        'Full Stack Python Developer',
        'REST API Developer'
      ],
      typeSpeed: 55,
      backSpeed: 28,
      backDelay: 1700,
      startDelay: 500,
      loop: true,
      showCursor: false
    });
  } else if (typedEl) {
    typedEl.textContent = 'Python Backend Developer';
  }

  /* ----------------------------------------------------------
     4. CURRENT YEAR
  ---------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------
     5. NAVBAR: SCROLL STATE + ACTIVE LINK
  ---------------------------------------------------------- */
  const navbarWrap = document.getElementById('navbarWrap');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function onScroll() {
    const y = window.scrollY;

    if (navbarWrap) {
      navbarWrap.classList.toggle('scrolled', y > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle('active', y > 420);
    }

    // Active section highlight
    let currentId = '';
    const offset = 140;

    for (const section of sections) {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (y >= top && y < bottom) {
        currentId = section.getAttribute('id');
        break;
      }
    }

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + currentId);
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        onScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  onScroll();

  /* ----------------------------------------------------------
     6. SMOOTH SCROLL + CLOSE MOBILE MENU
  ---------------------------------------------------------- */
  const navCollapseEl = document.getElementById('navMenu');

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = 84;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      // Close mobile menu if open
      if (navCollapseEl && navCollapseEl.classList.contains('show') && typeof bootstrap !== 'undefined') {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  /* ----------------------------------------------------------
     7. BACK TO TOP
  ---------------------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ----------------------------------------------------------
     8. CUSTOM CURSOR + MOUSE GLOW (DESKTOP)
  ---------------------------------------------------------- */
  if (isDesktop && !prefersReducedMotion) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    const mouseGlow = document.getElementById('mouseGlow');

    if (cursorDot && cursorRing) {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';

      let mouseX = 0, mouseY = 0;
      let ringX = 0, ringY = 0;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';

        if (mouseGlow) {
          mouseGlow.style.opacity = '1';
          mouseGlow.style.left = mouseX + 'px';
          mouseGlow.style.top = mouseY + 'px';
        }
      });

      (function animateRing() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';

        requestAnimationFrame(animateRing);
      })();

      // Grow on interactive elements
      const interactiveSelector = 'a, button, .tag, .stat-card, .social-card, .project-card, .edu-card, .cert-card';

      document.querySelectorAll(interactiveSelector).forEach(el => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('grow'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('grow'));
      });

      document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
        if (mouseGlow) mouseGlow.style.opacity = '0';
      });

      document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      });
    }
  }

  /* ----------------------------------------------------------
     9. BACKGROUND PARTICLES CANVAS
  ---------------------------------------------------------- */
  const canvas = document.getElementById('particles');

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    let width = 0;
    let height = 0;

    const CONFIG = {
      count: 0,
      maxDistance: 140,
      speed: 0.28
    };

    function resizeCanvas() {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;

      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';

      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);

      // Fewer particles on smaller screens
      const screenW = window.innerWidth;
      CONFIG.count = screenW < 576 ? 28 : screenW < 992 ? 48 : 78;

      createParticles();
    }

    function createParticles() {
      particles = [];
      const w = window.innerWidth;
      const h = window.innerHeight;

      for (let i = 0; i < CONFIG.count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * CONFIG.speed,
          vy: (Math.random() - 0.5) * CONFIG.speed,
          radius: Math.random() * 1.6 + 0.6,
          alpha: Math.random() * 0.45 + 0.15
        });
      }
    }

    function drawParticles() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONFIG.maxDistance) {
            const opacity = (1 - dist / CONFIG.maxDistance) * 0.16;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      animationId = requestAnimationFrame(drawParticles);
    }

    function startParticles() {
      if (animationId === null) drawParticles();
    }

    function stopParticles() {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }

    resizeCanvas();
    startParticles();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 200);
    });

    // Pause when tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopParticles();
      else startParticles();
    });
  }

  /* ----------------------------------------------------------
     10. PROJECT CARD 3D TILT (DESKTOP)
  ---------------------------------------------------------- */
  if (isDesktop && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll('.tilt');

    tiltCards.forEach(card => {
      const MAX_TILT = 8;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * MAX_TILT;
        const rotateX = -((y - centerY) / centerY) * MAX_TILT;

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  /* ----------------------------------------------------------
     11. SUBTLE PARALLAX ON HERO ORBS
  ---------------------------------------------------------- */
  if (isDesktop && !prefersReducedMotion) {
    const orbs = document.querySelectorAll('.hero-orb');

    if (orbs.length) {
      window.addEventListener('mousemove', (e) => {
        const relX = (e.clientX / window.innerWidth) - 0.5;
        const relY = (e.clientY / window.innerHeight) - 0.5;

        orbs.forEach((orb, index) => {
          const depth = (index + 1) * 14;
          orb.style.transform = `translate(${relX * depth}px, ${relY * depth}px)`;
        });
      }, { passive: true });
    }
  }

  /* ----------------------------------------------------------
     12. HERO ENTRANCE ANIMATION
  ---------------------------------------------------------- */
  if (!prefersReducedMotion) {
    const heroAnimated = document.querySelectorAll('[data-anim]');

    heroAnimated.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = 'opacity .8s ease, transform .8s cubic-bezier(.22,1,.36,1)';

      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 850 + index * 130);
    });
  }

})();
