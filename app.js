/* ═══════════════════════════════════════════════
   ALEK CABALLERO · CLASES DE PROGRAMACIÓN
   app.js — Interactividad principal
═══════════════════════════════════════════════ */

'use strict';

// ── Constantes ──────────────────────────────────
const WA_URL = 'https://wa.me/573195477475';

// ── Utilidad: verificar que todos los links de WA
//    apunten al número correcto ──────────────────
function checkWaLinks() {
  document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    if (!link.href.startsWith(WA_URL)) {
      console.warn('Link de WhatsApp incorrecto detectado:', link.href);
      link.href = WA_URL;
    }
  });
}

// ── Menú móvil ───────────────────────────────────
function initMobileMenu() {
  const toggle    = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
  });

  // Cerrar al hacer clic en un link interno
  mobileNav.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

// ── Scroll suave para anchors ────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = 72; // altura del header fijo
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ── Acordeón FAQ ─────────────────────────────────
function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    if (!btn || !ans) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Cerrar todos los demás
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        const a = i.querySelector('.faq-a');
        if (a) a.hidden = false; // hidden se maneja visualmente por CSS
      });

      // Toggle el actual
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ── Reveal al hacer scroll ───────────────────────
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

// ── Header: sombra al hacer scroll ──────────────
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.style.background = window.scrollY > 40
      ? 'rgba(5, 12, 20, 0.97)'
      : 'rgba(5, 12, 20, 0.82)';
  }, { passive: true });
}

// ── Efecto typing en el terminal del hero ────────
function initTerminalTyping() {
  const cursor = document.querySelector('.t-cursor');
  if (!cursor) return;
  // El cursor ya tiene animación CSS; nada extra necesario.
}

// ── Hover: efecto glow sutil en tarjetas ─────────
function initCardGlow() {
  const cards = document.querySelectorAll(
    '.audience-card, .level-card, .project-card, .teaching-card'
  );
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
    });
  });
}


// ── Mini demo interactiva ───────────────────────
function initMiniDemo() {
  const robot = document.getElementById('demoRobot');
  const scoreEl = document.getElementById('demoScore');
  const messageEl = document.getElementById('demoMessage');
  const buttons = document.querySelectorAll('[data-demo-action]');

  if (!robot || !scoreEl || !messageEl || !buttons.length) return;

  let score = 0;
  let colorIndex = 0;
  const colorClasses = ['demo-robot-blue', 'demo-robot-purple', 'demo-robot-green'];
  const messages = {
    jump: 'Evento detectado: el robot saltó. Un botón acaba de mandar una orden, qué civilizado.',
    color: 'Cambio de estado: el personaje cambió de color sin drama existencial.',
    point: 'Variable actualizada: sumaste energía. Así nacen los puntajes de los juegos.'
  };

  function setMessage(action) {
    messageEl.textContent = messages[action] || 'Interacción lista.';
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const action = button.dataset.demoAction;

      if (action === 'jump') {
        robot.classList.remove('is-jumping');
        void robot.offsetWidth; // reinicia la animación sin montar una tragedia técnica
        robot.classList.add('is-jumping');
      }

      if (action === 'color') {
        robot.classList.remove(...colorClasses);
        colorIndex = (colorIndex + 1) % colorClasses.length;
        robot.classList.add(colorClasses[colorIndex]);
      }

      if (action === 'point') {
        score += 1;
        scoreEl.textContent = score;
      }

      setMessage(action);
    });
  });
}

// ── Animación de entrada del hero (stagger) ──────
function initHeroStagger() {
  const items = document.querySelectorAll('.hero .reveal');
  items.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
    // Forzar visible inmediatamente para el hero
    requestAnimationFrame(() => el.classList.add('visible'));
  });
}

// ── Inicialización ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  checkWaLinks();
  initMobileMenu();
  initSmoothScroll();
  initFaq();
  initReveal();
  initHeaderScroll();
  initTerminalTyping();
  initCardGlow();
  initMiniDemo();
  initHeroStagger();
});
