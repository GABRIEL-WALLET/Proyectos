/* ═══════════════════════════════════════════════════════
   GABRIEL CHAVEZ — PORTFOLIO | script.js
═══════════════════════════════════════════════════════ */

window.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  /* ─── 1. LOADER ───────────────────────────────────────
     FIX: El loader NO espera a que los videos carguen.
     Solo espera 2 segundos fijos y luego desaparece.
     Esto evita que se quede pegado en Netlify cuando
     los videos son externos o tardan en cargar.
  ────────────────────────────────────────────────────── */
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  let progress = 0;
  let loaderDone = false;

  const fillInterval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) { progress = 100; clearInterval(fillInterval); }
    loaderFill.style.width = progress + '%';
  }, 80);

  function hideLoader() {
    if (loaderDone) return;   // evitar doble ejecución
    loaderDone = true;
    clearInterval(fillInterval);
    loaderFill.style.width = '100%';

    // Usar GSAP si está disponible, si no, CSS puro
    if (typeof gsap !== 'undefined' && loader) {
      gsap.to(loader, {
        opacity: 0, duration: 0.7, delay: 0.2, ease: 'power2.inOut',
        onComplete: () => {
          loader.style.display = 'none';
          initHeroAnimations();
        }
      });
    } else if (loader) {
      loader.style.transition = 'opacity 0.7s ease';
      loader.style.opacity    = '0';
      setTimeout(() => {
        loader.style.display = 'none';
        initHeroAnimations();
      }, 800);
    }
  }

  // Esperar SOLO 2 segundos — sin depender de videos ni recursos externos
  setTimeout(hideLoader, 2000);

  // Si la página entera carga antes de los 2s, ocultar ya
  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 500);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 300));
  }


  /* ─── 2. NAVEGACIÓN ─── */
  function scrollToSection(href) {
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      if (!document.querySelector(href)) return;
      e.preventDefault();
      scrollToSection(href);
      if (typeof mobDrawer !== 'undefined' && mobDrawer.classList.contains('open')) closeMobMenu();
    });
  });


  /* ─── 3. SCROLL REVEAL ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));


  /* ─── 4. HERO ANIMATIONS ─── */
  function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('#heroEyebrow', { opacity:0, x:-30 }, { opacity:1, x:0, duration:0.7 }, 0);
    tl.fromTo('#htLine1', { opacity:0, y:80, skewY:4 }, { opacity:1, y:0, skewY:0, duration:0.9 }, 0.2)
      .fromTo('#htLine2', { opacity:0, y:80, skewY:4 }, { opacity:1, y:0, skewY:0, duration:0.9 }, 0.38);
    tl.fromTo('#heroRole', { opacity:0, y:24 }, { opacity:1, y:0, duration:0.6 }, 0.65)
      .fromTo('#heroDesc', { opacity:0, y:20 }, { opacity:1, y:0, duration:0.6 }, 0.78);
    tl.fromTo('#heroTags .htag', { opacity:0, y:16, scale:0.9 }, { opacity:1, y:0, scale:1, duration:0.5, stagger:0.1 }, 0.9);
    tl.fromTo('#heroCta .btn',   { opacity:0, y:20, scale:0.95 }, { opacity:1, y:0, scale:1, duration:0.55, stagger:0.12 }, 1.05);
    tl.fromTo('#heroStats',      { opacity:0, y:16 }, { opacity:1, y:0, duration:0.55 }, 1.25);
    tl.fromTo('.scroll-hint',    { opacity:0 }, { opacity:1, duration:0.6 }, 1.5);
  }


  /* ─── 5. SCROLL ANIMATIONS ─── */
  gsap.utils.toArray('.sec-hd').forEach(hd => {
    const targets = [hd.querySelector('.sec-tag'), hd.querySelector('.sec-title'), hd.querySelector('.sec-sub')].filter(Boolean);
    gsap.fromTo(targets, { opacity:0, y:40 },
      { opacity:1, y:0, duration:0.8, stagger:0.12, ease:'power3.out',
        scrollTrigger: { trigger:hd, start:'top 85%' } }
    );
  });

  gsap.fromTo('.price-card', { opacity:0, y:50, scale:0.95 },
    { opacity:1, y:0, scale:1, duration:0.7, stagger:0.15, ease:'power3.out',
      scrollTrigger: { trigger:'.price-grid', start:'top 82%' } }
  );

  gsap.fromTo('.contact-card', { opacity:0, x:-30 },
    { opacity:1, x:0, duration:0.7, stagger:0.15, ease:'power3.out',
      scrollTrigger: { trigger:'.contact-row', start:'top 85%' } }
  );

  const featCard = document.querySelector('.vid-card--feat');
  if (featCard) {
    gsap.fromTo(featCard, { opacity:0, scale:0.97 },
      { opacity:1, scale:1, duration:0.9, ease:'power3.out',
        scrollTrigger: { trigger:featCard, start:'top 82%' } }
    );
  }

  gsap.utils.toArray('#contentGrid .vid-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity:0, y:40 },
      { opacity:1, y:0, duration:0.7, delay:i*0.1, ease:'power3.out',
        scrollTrigger: { trigger:card, start:'top 88%' } }
    );
  });

  gsap.utils.toArray('.sec--motion .vid-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity:0, x: i%2===0 ? -40 : 40 },
      { opacity:1, x:0, duration:0.8, delay:i*0.1, ease:'power3.out',
        scrollTrigger: { trigger:card, start:'top 88%' } }
    );
  });

  gsap.utils.toArray('.secure-note, .site-footer').forEach(el => {
    gsap.fromTo(el, { opacity:0, y:20 },
      { opacity:1, y:0, duration:0.6, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 92%' } }
    );
  });


  /* ─── 6. NAVBAR ─── */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.style.background = window.scrollY > 60 ? 'rgba(3,3,5,.92)' : 'rgba(3,3,5,.72)';
    updateActiveNav();
  }, { passive: true });

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = 'home';
    ['home','content','motion','pricing','contact'].forEach(id => {
      const s = document.getElementById(id);
      if (s && s.offsetTop <= scrollY) current = id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href').replace('#','') === current);
    });
  }
  updateActiveNav();


  /* ─── 7. MOBILE MENU ─── */
  const hamburger = document.getElementById('hamburger');
  const mobDrawer = document.getElementById('mobDrawer');

  hamburger.addEventListener('click', () => {
    mobDrawer.classList.contains('open') ? closeMobMenu() : openMobMenu();
  });
  function openMobMenu()  { mobDrawer.classList.add('open');    hamburger.classList.add('open');    document.body.style.overflow = 'hidden'; }
  function closeMobMenu() { mobDrawer.classList.remove('open'); hamburger.classList.remove('open'); document.body.style.overflow = ''; }


  /* ─── 8. CURSOR ─── */
  const dot  = document.getElementById('c-dot');
  const ring = document.getElementById('c-ring');
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  (function animCursor() {
    if (dot)  { dot.style.left=mx+'px';  dot.style.top=my+'px'; }
    rx+=(mx-rx)*0.13; ry+=(my-ry)*0.13;
    if (ring) { ring.style.left=rx+'px'; ring.style.top=ry+'px'; }
    requestAnimationFrame(animCursor);
  })();
  document.querySelectorAll('a,button,.vid-card,.price-card,.contact-card,.htag').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });


  /* ─── 9. VIDEO SONIDO — FIX MÓVIL ─────────────────────
     volume en lugar de muted para evitar freeze en iOS/Android
  ────────────────────────────────────────────────────── */
  const allVideos   = document.querySelectorAll('[data-vid]');
  const allMuteBtns = document.querySelectorAll('[data-mute]');

  allVideos.forEach(v => {
    v.volume = 0;
    v.muted  = false;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto';
  });

  allMuteBtns.forEach(btn => {
    const card      = btn.closest('[data-vc]');
    const video     = card ? card.querySelector('[data-vid]') : null;
    if (!video) return;
    const iconSound = btn.querySelector('.icon-sound');
    const iconMuted = btn.querySelector('.icon-muted');

    btn.addEventListener('click', e => {
      e.stopPropagation();
      e.preventDefault();

      const isSilent = video.volume === 0;

      if (isSilent) {
        allVideos.forEach(v => {
          if (v === video) return;
          v.volume = 0;
          const c = v.closest('[data-vc]');
          if (!c) return;
          const b = c.querySelector('[data-mute]');
          if (!b) return;
          b.querySelector('.icon-sound').style.display = 'none';
          b.querySelector('.icon-muted').style.display = 'block';
        });
        video.volume = 1;
        if (iconSound) iconSound.style.display = 'block';
        if (iconMuted) iconMuted.style.display = 'none';
      } else {
        video.volume = 0;
        if (iconSound) iconSound.style.display = 'none';
        if (iconMuted) iconMuted.style.display = 'block';
      }

      gsap.fromTo(btn, { scale:0.85 }, { scale:1, duration:0.35, ease:'elastic.out(1,0.5)' });
    });
  });

  const vidObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        setTimeout(() => { v.play().catch(() => {}); }, 50);
      } else {
        v.pause();
        v.volume = 0;
        const c = v.closest('[data-vc]');
        if (c) {
          const b = c.querySelector('[data-mute]');
          if (b) {
            const s = b.querySelector('.icon-sound');
            const m = b.querySelector('.icon-muted');
            if (s) s.style.display = 'none';
            if (m) m.style.display = 'block';
          }
        }
      }
    });
  }, { threshold: 0.05, rootMargin: '50px 0px' });
  allVideos.forEach(v => vidObserver.observe(v));


  /* ─── 10. PARTICLES ─── */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x   = Math.random() * W;
        this.y   = Math.random() * H;
        this.r   = Math.random() * 1.4 + 0.4;
        this.vx  = (Math.random() - .5) * .25;
        this.vy  = (Math.random() - .5) * .25;
        this.a   = Math.random() * .5 + .15;
        this.col = Math.random() < .5 ? '0,240,255' : '255,201,64';
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x<0||this.x>W||this.y<0||this.y>H) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(${this.col},${this.a})`;
        ctx.fill();
      }
    }

    function initP() {
      particles = [];
      const n = Math.min(Math.floor(W*H/8000), 90);
      for (let i=0; i<n; i++) particles.push(new Particle());
    }
    function drawP() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(drawP);
    }

    resize(); initP(); drawP();
    window.addEventListener('resize', () => { resize(); initP(); });
  }


  /* ─── 11. ORB PARALLAX ─── */
  const orbA = document.querySelector('.amb-orb--a');
  const orbB = document.querySelector('.amb-orb--b');
  const orbC = document.querySelector('.amb-orb--c');
  let orbTick = false;

  document.addEventListener('mousemove', e => {
    if (orbTick) return;
    orbTick = true;
    requestAnimationFrame(() => {
      const cx = (e.clientX/window.innerWidth  - .5) * 2;
      const cy = (e.clientY/window.innerHeight - .5) * 2;
      if (orbA) gsap.to(orbA, { x:cx*22,  y:cy*18,  duration:1.8, ease:'power1.out' });
      if (orbB) gsap.to(orbB, { x:cx*-16, y:cy*-12, duration:2.2, ease:'power1.out' });
      if (orbC) gsap.to(orbC, { x:cx*10,  y:cy*8,   duration:1.6, ease:'power1.out' });
      orbTick = false;
    });
  });


  /* ─── 12. MAGNETIC BUTTONS ─── */
  document.querySelectorAll('.btn--neon,.btn--ghost').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX-r.left-r.width/2)*.22,
        y: (e.clientY-r.top-r.height/2)*.22,
        duration:.35, ease:'power2.out'
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x:0, y:0, duration:.55, ease:'elastic.out(1,.4)' });
    });
  });


  /* ─── 13. COUNTER ─── */
  const statNums    = [...document.querySelectorAll('.hstat-num')];
  const statTargets = [50, 10000, 3];
  const statSuffix  = ['+', 'K+', ' años'];
  let statsAnimated = false;

  ScrollTrigger.create({
    trigger: '#heroStats', start: 'top 92%',
    onEnter: () => {
      if (statsAnimated) return;
      statsAnimated = true;
      statNums.forEach((el, i) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: statTargets[i], duration: 1.5+i*.2, ease:'power2.out',
          onUpdate: () => {
            el.textContent = i===1
              ? Math.floor(obj.val/1000) + statSuffix[i]
              : Math.floor(obj.val) + statSuffix[i];
          }
        });
      });
    }
  });


  /* ─── 14. SCROLL PROGRESS BAR ─── */
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;top:0;left:0;height:2px;width:0%;background:linear-gradient(90deg,#00f0ff,#ffc940);z-index:10001;pointer-events:none;transition:width .1s linear;';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY/total)*100 : 0) + '%';
  }, { passive: true });

}); // end DOMContentLoaded