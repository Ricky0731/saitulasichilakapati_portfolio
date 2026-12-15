/* ══════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animFollower);
})();

/* ══════════════════════════════════════════
   NAV SCROLL
══════════════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ══════════════════════════════════════════
   HAMBURGER
══════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  document.body.classList.toggle('nav-mobile-open');
});
document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => document.body.classList.remove('nav-mobile-open'));
});

/* ══════════════════════════════════════════
   PARTICLE CANVAS
══════════════════════════════════════════ */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.vx = (Math.random() - .5) * .4;
    this.vy = (Math.random() - .5) * .4;
    this.r  = Math.random() * 1.5 + .4;
    this.alpha = Math.random() * .5 + .1;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(110,231,247,${this.alpha})`;
    ctx.fill();
  }
}

const particles = Array.from({ length: 90 }, () => new Particle());
const MAX_DIST = 130;

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MAX_DIST) {
        const alpha = (1 - dist / MAX_DIST) * 0.12;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(110,231,247,${alpha})`;
        ctx.lineWidth = .6;
        ctx.stroke();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animParticles);
}
animParticles();

/* ══════════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════════ */
function animateCount(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statNums.forEach(el => {
        animateCount(el, +el.dataset.target);
      });
    }
  });
}, { threshold: .3 });

heroObserver.observe(document.querySelector('.hero-stats'));

/* ══════════════════════════════════════════
   SCROLL FADE-UP ANIMATIONS
══════════════════════════════════════════ */
const fadeEls = document.querySelectorAll(
  '.exp-card, .tl-card, .project-card, .edu-card, .contact-card, .skill-group'
);
fadeEls.forEach(el => el.classList.add('fade-up'));

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in-view'), i * 80);
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: .12 });

fadeEls.forEach(el => fadeObserver.observe(el));

/* ══════════════════════════════════════════
   SKILL BAR ANIMATION
══════════════════════════════════════════ */
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: .3 });

barFills.forEach(b => barObserver.observe(b));

/* ══════════════════════════════════════════
   ACTIVE NAV LINK (Scroll spy)
══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(s => spyObserver.observe(s));

/* ══════════════════════════════════════════
   EXPERTISE CARD TILT
══════════════════════════════════════════ */
document.querySelectorAll('.exp-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left - rect.width / 2;
    const y     = e.clientY - rect.top  - rect.height / 2;
    const tiltX = (y / rect.height * 2) * -6;
    const tiltY = (x / rect.width  * 2) *  6;
    card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    card.style.transition = 'transform .05s linear';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s cubic-bezier(.4,0,.2,1)';
  });
});

/* ══════════════════════════════════════════
   TERMINAL TYPEWRITER (re-animate on view)
══════════════════════════════════════════ */
const terminalLines = document.querySelectorAll('.t-line');
let termAnimated = false;

const termObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !termAnimated) {
    termAnimated = true;
    terminalLines.forEach((line, i) => {
      line.style.opacity = '0';
      setTimeout(() => {
        line.style.transition = 'opacity .3s';
        line.style.opacity = '1';
      }, i * 100);
    });
  }
}, { threshold: .4 });

const termEl = document.querySelector('.about-terminal');
if (termEl) termObserver.observe(termEl);

/* ══════════════════════════════════════════
   RESUME PREVIEW MODAL
══════════════════════════════════════════ */
const RESUME_PREVIEW_URL = 'https://drive.google.com/file/d/1egRSyMP6L7xpBdVU-n5Dgc2RvzHYEBWD/preview';
const resumeModal = document.getElementById('resumeModal');
const resumeIframe = document.getElementById('resumeIframe');
const resumeCloseBtn = document.getElementById('resumeCloseBtn');
const resumeBackdrop = document.getElementById('resumeBackdrop');

function openResumeModal() {
  if (!resumeIframe.src) {
    resumeIframe.src = RESUME_PREVIEW_URL;
  }
  resumeModal.classList.add('open');
  resumeModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
  resumeModal.classList.remove('open');
  resumeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.open-resume-btn').forEach(btn => {
  btn.addEventListener('click', openResumeModal);
});

if (resumeCloseBtn) resumeCloseBtn.addEventListener('click', closeResumeModal);
if (resumeBackdrop) resumeBackdrop.addEventListener('click', closeResumeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && resumeModal.classList.contains('open')) {
    closeResumeModal();
  }
});
