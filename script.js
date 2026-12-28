/* =========================================
   DATA: Project Case Studies
========================================= */
const GITHUB = 'https://github.com/madusankapalliyaguru04-stack';

const PROJECTS = {
  bread: {
    title: 'BREAD',
    cat: 'Delivery & Sales',
    year: '2026',
    img: 'assets/app-bread.jpg',
    desc: 'A delivery app for bakeries. Tap a shop to load its usual order, enter what was delivered, returned and paid, and the net sale for the day is worked out for you. Drivers can find each shop on a map, share daily reports on WhatsApp, and keep working when the signal drops.',
    tags: ['JavaScript', 'Firebase', 'Leaflet', 'Service Worker', 'PWA'],
    highlights: [
      { value: 'Offline', label: 'Works without a signal' },
      { value: 'GPS', label: 'Shop map and navigation' },
      { value: 'Team', label: 'Shared data with logins' },
    ],
    live: '/BREAD/',
    code: `${GITHUB}/BREAD`,
  },
  label: {
    title: 'Label Studio',
    cat: 'Labels & Barcodes',
    year: '2026',
    img: 'assets/app-label.jpg',
    desc: 'A label maker for packaged food. Edit the price, dates, batch number and ingredients, give every product its own barcode, and print a full A4 sheet at the exact size. It warns about duplicate barcodes and can mix several products on one sheet.',
    tags: ['JavaScript', 'EAN-13', 'Code 128', 'jsPDF', 'PWA'],
    highlights: [
      { value: '12-16', label: 'Labels per A4 sheet' },
      { value: 'EAN-13', label: 'And Code 128 barcodes' },
      { value: 'PDF', label: 'Export, even offline' },
    ],
    live: '/LABAL/',
    code: `${GITHUB}/LABAL`,
  },
  expenses: {
    title: 'My Expenses',
    cat: 'Personal Finance',
    year: '2026',
    img: 'assets/app-expenses.jpg',
    desc: 'An expense manager that needs no account or server. Track income and spending across any number of accounts, move money between them, and see where it goes each month. An optional setup can collect bank SMS messages for you to sort. The picture shows sample data.',
    tags: ['JavaScript', 'PWA', 'Google Apps Script'],
    highlights: [
      { value: 'Private', label: 'Data stored on your device' },
      { value: '6 months', label: 'Income and expense chart' },
      { value: 'Backup', label: 'Save and restore anytime' },
    ],
    live: '/myexpences/',
    code: `${GITHUB}/myexpences`,
  },
  dotpress: {
    title: 'DotPress',
    cat: 'Creative Tool',
    year: '2026',
    img: 'assets/app-dotpress.jpg',
    desc: 'Drop in a photo and DotPress redraws it as dot-matrix art for a thermal receipt printer. Adjust the dot size and brightness, preview the result, then download a file ready to print. The studio needs a login.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      { value: '576px', label: 'Thermal print width' },
      { value: '3', label: 'Formats: PNG, JPG, WEBP' },
      { value: 'Live', label: 'Preview as you adjust' },
    ],
    live: '/pos-dot-art/',
    code: `${GITHUB}/pos-dot-art`,
  },
  salon: {
    title: 'Salon Manager',
    cat: 'Management System',
    year: '2026',
    img: 'assets/salon-cover.svg',
    desc: 'A complete system for running a salon. Staff start and stop a work timer and see the jobs for the day, while the admin side handles bookings, customers, services, salaries with commission, and bills with discounts and advance payments. It runs on your own computer or server.',
    tags: ['Python', 'Flask', 'SQLite'],
    highlights: [
      { value: '3 apps', label: 'Staff, admin, super admin' },
      { value: 'Salary', label: 'Basic pay plus commission' },
      { value: 'Secure', label: 'Hashed passwords, lockout' },
    ],
    code: `${GITHUB}/salon`,
  },
};

/* =========================================
   1. NEURAL CONSTELLATION CANVAS
========================================= */
(function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  const mouse = { x: -9999, y: -9999, radius: 150 };

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(72, Math.max(28, Math.floor((w * h) / 19000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.8 + 0.8,
      hue: Math.random() > 0.45 ? '0, 240, 255' : '139, 92, 246',
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < mouse.radius && dist > 0) {
        const force = (mouse.radius - dist) / mouse.radius;
        p.x -= (dx / dist) * force * 0.7;
        p.y -= (dy / dist) * force * 0.7;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.7)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const ldist = Math.hypot(p.x - q.x, p.y - q.y);
        if (ldist < 140) {
          const alpha = (1 - ldist / 140) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${p.hue}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
})();

/* =========================================
   2. CURSOR GLOW & SPOTLIGHT CARDS
========================================= */
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
  if (cursorGlow) {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }
});

document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

/* =========================================
   3. 3D TILT CARDS
========================================= */
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* =========================================
   4. MAGNETIC BUTTONS
========================================= */
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* =========================================
   5. TYPEWRITER ROLE ROTATOR
========================================= */
(function initTypewriter() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Web App Developer',
    'Offline-First App Builder',
    'Small Business Software Maker',
    'Python & Flask Developer',
  ];

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = roles[roleIdx];
    el.textContent = current.slice(0, charIdx);

    let delay = deleting ? 36 : 72;
    if (!deleting && charIdx === current.length) {
      delay = 1900;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 360;
    } else {
      charIdx += deleting ? -1 : 1;
    }

    setTimeout(tick, delay);
  }

  tick();
})();

/* =========================================
   6. NAVBAR SCROLL & MOBILE MENU
========================================= */
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobile-toggle');
const navLinksWrap = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 30);

  let current = 'home';
  document.querySelectorAll('main section[id]').forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 190) {
      current = sec.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

mobileToggle?.addEventListener('click', () => {
  const open = navLinksWrap.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', String(open));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => navLinksWrap?.classList.remove('open'));
});

/* =========================================
   7. SCROLL REVEAL & COUNTERS
========================================= */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');

      el.querySelectorAll('.counter').forEach((counter) => {
        if (counter.dataset.done) return;
        counter.dataset.done = '1';
        const target = parseInt(counter.dataset.target, 10);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          cur = Math.min(target, cur + step);
          counter.textContent = String(cur);
          if (cur >= target) clearInterval(timer);
        }, 28);
      });

      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* =========================================
   8. HERO PARALLAX
========================================= */
const heroVisual = document.querySelector('[data-parallax="true"]');
window.addEventListener('mousemove', (e) => {
  if (!heroVisual || window.innerWidth < 900) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 16;
  const y = (e.clientY / window.innerHeight - 0.5) * 16;
  heroVisual.style.transform = `translate3d(${x}px, ${y}px, 0)`;
});

/* =========================================
   9. PROJECT FILTERING
========================================= */
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
      if (show) {
        card.classList.add('visible');
      }
    });
  });
});

/* =========================================
   10. PROJECT DETAIL MODAL
========================================= */
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalDismiss = document.getElementById('modal-dismiss');
const modalLive = document.getElementById('modal-live');
const modalCode = document.getElementById('modal-code');

function openModal(key) {
  const data = PROJECTS[key];
  if (!data || !modal) return;

  document.getElementById('modal-img').src = data.img;
  document.getElementById('modal-img').alt = `${data.title} showcase preview`;
  document.getElementById('modal-cat').textContent = data.cat;
  document.getElementById('modal-year').textContent = data.year;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-desc').textContent = data.desc;

  document.getElementById('modal-highlights').innerHTML = data.highlights
    .map(
      (h) => `
      <div class="highlight-box">
        <div class="highlight-val">${h.value}</div>
        <div class="highlight-lbl">${h.label}</div>
      </div>`
    )
    .join('');

  document.getElementById('modal-tags').innerHTML = data.tags
    .map((t) => `<span class="tag">${t}</span>`)
    .join('');

  modalLive.hidden = !data.live;
  if (data.live) modalLive.href = data.live;
  modalCode.href = data.code;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.project));
});

modalClose?.addEventListener('click', closeModal);
modalDismiss?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* =========================================
   11. FOOTER YEAR
========================================= */
document.getElementById('year').textContent = String(new Date().getFullYear());
