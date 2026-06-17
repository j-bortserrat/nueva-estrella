// Nav scroll
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

// Burger
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
  }));
}

// Year en footer
const yEl = document.getElementById('year');
if (yEl) yEl.textContent = new Date().getFullYear();

// Resaltar dia actual en horario
const today = new Date().getDay();
document.querySelectorAll('.hor-row').forEach(r => {
  if (parseInt(r.dataset.day, 10) === today) r.classList.add('today');
});

// Status Abierto/Cerrado en vivo
(function() {
  const HORARIO = {
    0: [12, 17], 1: null, 2: null, 3: [12, 17], 4: [12, 17], 5: [12, 23.5], 6: [12, 23.5]
  };
  const NOMBRE_DIA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const fmt = h => {
    const hh = Math.floor(h);
    const mm = Math.round((h - hh) * 60);
    return `${hh}:${mm.toString().padStart(2,'0')}`;
  };
  function update() {
    const el = document.getElementById('statusFloat');
    const lbl = document.getElementById('statusLabel');
    const sub = document.getElementById('statusSub');
    if (!el || !lbl || !sub) return;
    const now = new Date();
    const day = now.getDay();
    const hora = now.getHours() + now.getMinutes()/60;
    const hoy = HORARIO[day];
    if (hoy && hora >= hoy[0] && hora < hoy[1]) {
      el.classList.add('is-open'); el.classList.remove('is-closed');
      lbl.textContent = 'Abierto';
      sub.textContent = `Hasta las ${fmt(hoy[1])}`;
    } else {
      el.classList.add('is-closed'); el.classList.remove('is-open');
      lbl.textContent = 'Cerrado';
      for (let i = 1; i <= 7; i++) {
        const d = (day + i) % 7;
        const horarioD = HORARIO[d];
        if (horarioD) {
          const cuando = (i === 1) ? 'mañana' : NOMBRE_DIA[d];
          sub.textContent = `Abre ${cuando} a las ${fmt(horarioD[0])}`;
          return;
        }
      }
    }
  }
  update();
  setInterval(update, 60000);
})();

// Toggle Carta / Menú
const modoBtns = document.querySelectorAll('.modo-btn');
const modoPanels = document.querySelectorAll('.modo-panel');
modoBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modoBtns.forEach(b => b.classList.remove('active'));
    modoPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.modo).classList.add('active');
  });
});

// Tabs dentro de Carta
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.carta-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// Reveal animations
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal, .reveal-scale').forEach(el => revealObs.observe(el));

// Counters
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('es-ES');
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString('es-ES');
      };
      requestAnimationFrame(step);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));

// Parallax suave about
const aboutImg = document.querySelector('.about-img-wrap img');
if (aboutImg) {
  window.addEventListener('scroll', () => {
    const rect = aboutImg.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (window.innerHeight - rect.top) * 0.04;
      aboutImg.style.transform = `translateY(${-offset}px) scale(1.05)`;
    }
  }, { passive: true });
}

// Parallax hero
const heroBg = document.querySelector('.hero');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.backgroundPositionY = (y * 0.4) + 'px';
    }
  }, { passive: true });
}
