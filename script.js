/* =========================================
   DATA: Project Case Studies
========================================= */
const PROJECTS = {
  aether: {
    title: 'Aether AI Analytics',
    cat: 'AI & Data Platform',
    year: '2026',
    img: 'assets/project-ai.jpg',
    desc: 'A next-generation telemetry and AI forecasting workspace designed for engineering and product teams. It streams live event pipelines, detects anomalies in real time, and presents insights inside a crisp dark glass interface with zero visual clutter.',
    tags: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'WebSockets', 'Tailwind'],
    highlights: [
      { value: '18ms', label: 'Avg Query Latency' },
      { value: '1.2M+', label: 'Events / Minute' },
      { value: '99.95%', label: 'Forecast Accuracy' },
    ],
  },
  nexus: {
    title: 'Nexus Cloud Mesh',
    cat: 'Cloud & Distributed API',
    year: '2025',
    img: 'assets/project-cloud.jpg',
    desc: 'A high-throughput API gateway and distributed service mesh crafted to unify microservices across multi-region clusters. Includes automated circuit breaking, live observability traces, and zero-downtime deployment pipelines.',
    tags: ['Node.js', 'Rust', 'Docker', 'Kubernetes', 'PostgreSQL', 'gRPC'],
    highlights: [
      { value: '12ms', label: 'Edge Routing Time' },
      { value: '99.99%', label: 'Cluster Uptime' },
      { value: '4.8x', label: 'Throughput Gain' },
    ],
  },
  vortex: {
    title: 'Vortex Pay Studio',
    cat: 'Web & Mobile Fintech',
    year: '2025',
    img: 'assets/project-fintech.jpg',
    desc: 'A sleek cross-platform digital wallet and smart portfolio experience built with instant settlement flows, end-to-end encryption, and responsive 60fps micro-interactions tailored for modern financial apps.',
    tags: ['React', 'React Native', 'GraphQL', 'Redis', 'Node.js', 'Stripe API'],
    highlights: [
      { value: '<0.8s', label: 'App Cold Start' },
      { value: '50K+', label: 'Active Wallets' },
      { value: '4.9/5', label: 'User Rating' },
    ],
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
    'Full-Stack Software Developer',
    'Creative Frontend Engineer',
    'AI & Cloud Systems Builder',
    'Interactive UI Craftsman',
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
   7. SCROLL REVEAL, COUNTERS & SKILL BARS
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

      el.querySelectorAll('.bar-fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.width}%`;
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
const modalCta = document.getElementById('modal-cta');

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
modalCta?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* =========================================
   11. TOAST, COPY EMAIL & CONTACT FORM
========================================= */
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-message');
let toastTimer;

function showToast(msg) {
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

const copyBtn = document.getElementById('copy-email-btn');
const copyBadge = document.getElementById('copy-badge');
copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyBadge.textContent = 'Copied!';
    showToast(`Copied ${email} to clipboard`);
    setTimeout(() => (copyBadge.textContent = 'Copy'), 2200);
  } catch {
    showToast(`Email: ${email}`);
  }
});

const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in all fields before sending.');
    return;
  }

  contactForm.reset();
  showToast(`Transmission received! Thanks, ${name}.`);
});

document.getElementById('year').textContent = String(new Date().getFullYear());
