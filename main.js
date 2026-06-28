/* ============================================================
   PARTICLE BACKGROUND
============================================================ */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

const PARTICLE_COUNT = 65;
const MAX_DIST = 130;

let particles = [];
let animFrameId;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.38;
    this.vy = (Math.random() - 0.5) * 0.38;
    this.radius = Math.random() * 1.2 + 0.4;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.45)';
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MAX_DIST) {
        const alpha = (1 - dist / MAX_DIST) * 0.18;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  animFrameId = requestAnimationFrame(animate);
}

resize();
initParticles();
animate();

window.addEventListener('resize', () => {
  cancelAnimationFrame(animFrameId);
  resize();
  initParticles();
  animate();
}, { passive: true });

/* ============================================================
   NAV — blur on scroll
============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ============================================================
   SCROLL REVEAL
   Sections fade + slide up as they enter the viewport.
   .stagger-child elements inside a section animate in sequence.
============================================================ */
const sections = document.querySelectorAll('.section');
sections.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    el.classList.add('visible');

    // Stagger any children marked for sequenced animation
    el.querySelectorAll('.stagger-child').forEach((child, i) => {
      setTimeout(() => child.classList.add('visible'), 120 + i * 160);
    });

    revealObserver.unobserve(el);
  });
}, { threshold: 0.08 });

sections.forEach(el => revealObserver.observe(el));
