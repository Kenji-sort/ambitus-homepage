document.addEventListener('DOMContentLoaded', () => {
  // ── ハンバーガーメニュー ──
  const hamburger = document.querySelector('.hamburger');
  const siteNav   = document.querySelector('.site-nav');
  if (hamburger && siteNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('is-active');
      hamburger.setAttribute('aria-expanded', isOpen);
      siteNav.classList.toggle('nav-open');
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('nav-open');
      });
    });
  }

  const scrollButtons = document.querySelectorAll('[data-scroll]');
  scrollButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

  initPageBubbleAnimation();
});

function initPageBubbleAnimation() {
  const canvas = document.getElementById('page-bubbles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const bubbleColors = ['255,182,193', '255,192,203', '173,216,230', '135,206,250'];
  const bubbles = Array.from({ length: 80 }, () => createBubble(canvas, bubbleColors));

  function createBubble(canvas, bubbleColors) {
    const radius = 8 + Math.random() * 18;
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * canvas.height,
      radius,
      speed: 0.35 + Math.random() * 0.65,
      drift: (Math.random() - 0.5) * 0.3,
      swirlRadius: 8 + Math.random() * 14,
      angle: Math.random() * Math.PI * 2,
      angularSpeed: 0.015 + Math.random() * 0.02,
      alpha: 0.14 + Math.random() * 0.16,
      color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.008 + Math.random() * 0.012,
    };
  }

  function resetBubble(bubble) {
    bubble.x = Math.random() * canvas.width;
    bubble.y = canvas.height + bubble.radius * 3;
    bubble.speed = 0.35 + Math.random() * 0.65;
    bubble.drift = (Math.random() - 0.5) * 0.3;
    bubble.swirlRadius = 8 + Math.random() * 14;
    bubble.angle = Math.random() * Math.PI * 2;
    bubble.angularSpeed = 0.015 + Math.random() * 0.02;
    bubble.alpha = 0.12 + Math.random() * 0.18;
    bubble.pulse = Math.random() * Math.PI * 2;
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    bubbles.forEach((bubble) => {
      bubble.y -= bubble.speed;
      bubble.angle += bubble.angularSpeed;
      bubble.x += Math.cos(bubble.angle) * bubble.swirlRadius * 0.04 + bubble.drift;
      bubble.pulse += bubble.pulseSpeed;
      const r = bubble.radius + Math.sin(bubble.pulse) * 2;
      const gradient = ctx.createRadialGradient(
        bubble.x,
        bubble.y,
        r * 0.1,
        bubble.x,
        bubble.y,
        r
      );
      gradient.addColorStop(0, `rgba(${bubble.color}, ${bubble.alpha.toFixed(2)})`);
      gradient.addColorStop(0.7, `rgba(${bubble.color}, ${(bubble.alpha * 0.28).toFixed(2)})`);
      gradient.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.beginPath();
      ctx.arc(bubble.x, bubble.y, r, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      if (bubble.y + r < 0 || bubble.x < -r || bubble.x > canvas.width + r) {
        resetBubble(bubble);
      }
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}
