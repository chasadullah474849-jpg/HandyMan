// src/animations.js
// 100% Layout-Safe Animations:
// - Does NOT change position, z-index, width, height, margin, padding, or parent divs
// - Only uses opacity + subtle transform on scroll, and color-matched filter drop-shadow on image hover

const animationStyles = `
  html {
    scroll-behavior: smooth;
  }

  /* Safe scroll reveal — only animates opacity and slight Y shift */
  [data-hm-anim] {
    opacity: 0;
    transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  }

  [data-hm-anim="fade-up"] {
    transform: translateY(20px);
  }

  [data-hm-anim="text"] {
    transform: translateY(12px);
  }

  [data-hm-anim].hm-visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Safe color-matched glow on hover — ONLY changes filter (zero layout impact) */
  .hm-safe-img-glow {
    transition: filter 0.35s ease;
  }

  .hm-safe-img-glow:hover {
    filter: drop-shadow(0 8px 18px rgba(var(--hm-glow-rgb, 107, 70, 246), 0.42))
            drop-shadow(0 0 12px rgba(var(--hm-glow-rgb, 107, 70, 246), 0.28));
  }

  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {
    [data-hm-anim] {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }
  }
`;

// Reads dominant RGB color from image without touching DOM or layout
function extractDominantRGB(img) {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    const size = 20;
    canvas.width = size;
    canvas.height = size;
    ctx.drawImage(img, 0, 0, size, size);

    const { data } = ctx.getImageData(0, 0, size, size);
    let rTotal = 0;
    let gTotal = 0;
    let bTotal = 0;
    let weightTotal = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      if (a < 120) continue;
      const brightness = (r + g + b) / 3;
      if (brightness > 240 || brightness < 25) continue;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      const weight = 0.25 + saturation * 2.5;

      rTotal += r * weight;
      gTotal += g * weight;
      bTotal += b * weight;
      weightTotal += weight;
    }

    if (weightTotal === 0) return '107, 70, 246';

    return `${Math.round(rTotal / weightTotal)}, ${Math.round(
      gTotal / weightTotal
    )}, ${Math.round(bTotal / weightTotal)}`;
  } catch {
    return '107, 70, 246';
  }
}

function attachSafeImageGlow() {
  document.querySelectorAll('img').forEach((img) => {
    // Skip decorative waves, underlines, and background ellipses
    if (
      img.classList.contains('loc-wave') ||
      img.classList.contains('trust-wave') ||
      img.classList.contains('loc-underline-img') ||
      img.classList.contains('app-underline-img') ||
      img.classList.contains('app-phone-ellipse') ||
      img.hasAttribute('data-hm-glow')
    ) {
      return;
    }

    img.setAttribute('data-hm-glow', 'true');
    img.classList.add('hm-safe-img-glow');

    const applyColor = () => {
      const rgb = extractDominantRGB(img);
      if (rgb) {
        img.style.setProperty('--hm-glow-rgb', rgb);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      applyColor();
    } else {
      img.addEventListener('load', applyColor, { once: true });
    }
  });
}

export function initAnimations() {
  // 1. Inject CSS only once
  if (!document.getElementById('handyman-animations-style')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'handyman-animations-style';
    styleEl.textContent = animationStyles;
    document.head.appendChild(styleEl);
  }

  // 2. Safe scroll reveal on cards & footer (leaves <section> layout untouched)
  const cardSelector = [
    '.service-card',
    '.step-card',
    '.pro-card',
    '.gallery-card',
    '.trust-card',
    '.country-card',
    '.faq-item',
    '.qr-box',
    '.stat-item',
  ].join(', ');

  document.querySelectorAll(cardSelector).forEach((el, idx) => {
    if (!el.hasAttribute('data-hm-anim')) {
      el.setAttribute('data-hm-anim', 'fade-up');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    }
  });

  // 3. Safe subtle text reveal on headings & main descriptions
  const textSelector = [
    'section h1',
    'section h2',
    'section .section-subtitle',
    'section .location-desc',
    'section .app-promo-desc',
    'section .faq-desc',
    'section .become-pro-desc',
  ].join(', ');

  document.querySelectorAll(textSelector).forEach((el, idx) => {
    if (!el.hasAttribute('data-hm-anim')) {
      el.setAttribute('data-hm-anim', 'text');
      el.style.transitionDelay = `${(idx % 3) * 65}ms`;
    }
  });

  // 4. Attach color-matched glow ONLY via CSS filter (zero layout shift)
  attachSafeImageGlow();

  // 5. Reveal items entering viewport
  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll('[data-hm-anim]:not(.hm-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh - 15) {
        el.classList.add('hm-visible');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('hm-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -15px 0px' }
  );

  document.querySelectorAll('[data-hm-anim]:not(.hm-visible)').forEach((el) => {
    observer.observe(el);
  });

  requestAnimationFrame(revealVisible);
  window.addEventListener('scroll', revealVisible, { passive: true });
  const timer = setTimeout(revealVisible, 300);

  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', revealVisible);
    clearTimeout(timer);
  };
}