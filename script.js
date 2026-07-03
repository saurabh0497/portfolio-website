// ==================== BOOT SCREEN ====================
window.addEventListener('load', () => {
  const boot = document.getElementById('boot-screen');
  setTimeout(() => {
    boot.classList.add('hidden');
    document.body.style.overflow = '';
    playHeroIntro();
  }, 2600);
});
document.body.style.overflow = 'hidden';
setTimeout(() => { document.body.style.overflow = ''; }, 3200); // safety fallback

// ==================== CUSTOM CURSOR ====================
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

if (cursorDot && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .stat-card, .skill-card, .timeline-card, .contact-card, .award-card')
    .forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
}

// ==================== SCROLL PROGRESS ====================
const progressBar = document.getElementById('scroll-progress');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// ==================== NAVBAR ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// active section highlighting
const sections = document.querySelectorAll('.section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(l => l.classList.toggle('active', l.dataset.section === id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
sections.forEach(s => sectionObserver.observe(s));

// ==================== HERO TYPED TEXT ====================
const typedTextEl = document.getElementById('typed-text');
const roles = [
  'Backend Engineer.',
  'Java & Spring Boot Specialist.',
  'API Gateway Architect.',
  'Cloud & Microservices Enthusiast.',
  'Competitive Programmer.'
];

function typeLoop(el, words, i = 0, char = 0, deleting = false) {
  const word = words[i];
  if (!deleting) {
    el.textContent = word.slice(0, char + 1);
    char++;
    if (char === word.length) {
      setTimeout(() => typeLoop(el, words, i, char, true), 1400);
      return;
    }
  } else {
    el.textContent = word.slice(0, char - 1);
    char--;
    if (char === 0) {
      deleting = false;
      i = (i + 1) % words.length;
    }
  }
  setTimeout(() => typeLoop(el, words, i, char, deleting), deleting ? 35 : 65);
}

function playHeroIntro() {
  if (typedTextEl) typeLoop(typedTextEl, roles);
  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline()
    .to('.hero-kicker', { opacity: 1, y: 0, duration: .7, ease: 'power3.out' })
    .to('.hero-hi', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.4')
    .to('#hero-name', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, '-=.4')
    .to('.hero-typed-row', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.3')
    .to('.hero-desc', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.3')
    .to('.hero-actions', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.3')
    .to('.hero-tags', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.3');

  initScrollReveals();
  initCounters();
}

// ==================== SCROLL REVEALS (non-hero) ====================
function initScrollReveals() {
  const revealEls = document.querySelectorAll('.section:not(.hero) .reveal-up');
  revealEls.forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // stagger children within grids for a nicer cascade
  gsap.utils.toArray('.skills-grid, .award-grid, .about-stats, .contact-grid').forEach(grid => {
    const children = grid.children;
    gsap.from(children, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: grid, start: 'top 85%' }
    });
  });
}

// ==================== COUNTERS ====================
function initCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.floor(obj.val) + suffix; }
        });
      }
    });
  });
}

// ==================== MATRIX RAIN CANVAS ====================
(function matrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const chars = '01SPRINGJAVAKAFKADOCKERAWS{}<>/=;'.split('');
  let columns, drops, fontSize = 15;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = new Array(columns).fill(0).map(() => Math.random() * -50);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(9, 12, 16, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#5eead4';
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ==================== COPY TO CLIPBOARD ====================
const toast = document.getElementById('copy-toast');
document.querySelectorAll('.contact-card[data-copy]').forEach(card => {
  card.addEventListener('click', (e) => {
    const value = card.dataset.copy;
    if (navigator.clipboard && value) {
      e.preventDefault();
      navigator.clipboard.writeText(value).then(() => {
        toast.textContent = `copied "${value}" to clipboard ✓`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 1800);
      });
    }
  });
});

// ==================== HIRE EASTER EGG ====================
const hireBtn = document.getElementById('hire-btn');
const hireResponse = document.getElementById('hire-response');
const hireLines = [
  '[sudo] password for recruiter: ********',
  'Permission granted.',
  '> Deploying Saurabh to your team... done ✓',
  "Let's build something great together."
];
let hireBusy = false;
hireBtn.addEventListener('click', () => {
  if (hireBusy) return;
  hireBusy = true;
  let i = 0;
  hireResponse.classList.add('show');
  function step() {
    if (i < hireLines.length) {
      hireResponse.textContent = hireLines[i];
      i++;
      setTimeout(step, 900);
    } else {
      hireBusy = false;
    }
  }
  step();
});

// ==================== FOOTER YEAR ====================
document.getElementById('year').textContent = new Date().getFullYear();
