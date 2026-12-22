import React, { useState, useEffect, useRef } from 'react';

// Work Gallery Project Photos (strictly .png format)
import kitchenSinkImg from '../assets/Project photo — Kitchen Sink Replacement.png';
import marbleCrackImg from '../assets/Project photo — Marble Crack Repair & Polishing.png';
import outdoorTileImg from '../assets/Project photo — Outdoor Tile Installation.png';
import floorCleaningImg from '../assets/image 13.png';
import stoneEdgeImg from '../assets/image 13 (1).png';
import waterTankImg from '../assets/Project photo — Water Tank Installation.png';
import tankRepairImg from '../assets/Project photo — Tank Repair & Maintenance.png';

// Decorative & Background Assets
import waveBgTopLeft from '../assets/Vector 5.png';
import waveBgBottomRight from '../assets/Vector 4 (1).png';
import accentUnderline from '../assets/Vector (1).png';

// Filter Tab & Tag Icons (clean .png names)
import gridIcon from '../assets/grid icon.png';
import tapIcon from '../assets/tap icon.png';
import boltIcon from '../assets/bolt icon.png';
import broomIcon from '../assets/broom icon.png';
import snowIcon from '../assets/snow icon.png';
import paintIcon from '../assets/paint icon.png';
import wrenchIcon from '../assets/wrench icon.png';

const tabs = [
  { name: 'All Work', icon: gridIcon },
  { name: 'Plumbing', icon: tapIcon },
  { name: 'Electrical', icon: boltIcon },
  { name: 'Cleaning', icon: broomIcon },
  { name: 'AC Service', icon: snowIcon },
  { name: 'Painting', icon: paintIcon },
  { name: 'Repair', icon: wrenchIcon },
];

const worksData = [
  {
    tag: 'Plumbing',
    category: 'Plumbing',
    tagIcon: tapIcon,
    count: 6,
    title: 'Kitchen Sink Replacement',
    img: kitchenSinkImg,
    isBeforeAfter: false,
  },
  {
    tag: 'Repair',
    category: 'Repair',
    tagIcon: wrenchIcon,
    count: 8,
    title: 'Marble Crack Repair & Polishing',
    img: marbleCrackImg,
    isBeforeAfter: true,
    // Crops out the vertical white bar along the left edge
    baSize: '230% 108%',
    baLeftPos: '8% center',
    baRightPos: '94% center',
  },
  {
    tag: 'Exterior',
    category: 'Repair',
    tagIcon: gridIcon,
    count: 5,
    title: 'Outdoor Tile Installation',
    img: outdoorTileImg,
    isBeforeAfter: false,
  },
  {
    tag: 'Furniture',
    category: 'Repair',
    tagIcon: wrenchIcon,
    count: 7,
    title: 'Custom Kitchen Setup',
    img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=500&q=80',
    isBeforeAfter: false,
  },
  {
    tag: 'Cleaning',
    category: 'Cleaning',
    tagIcon: broomIcon,
    count: 4,
    title: 'Floor Tile Deep Cleaning',
    img: floorCleaningImg,
    isBeforeAfter: true,
  },
  {
    tag: 'Repair',
    category: 'Repair',
    tagIcon: wrenchIcon,
    count: 6,
    title: 'Stone Edge Restoration',
    img: stoneEdgeImg,
    isBeforeAfter: true,
    // Crops out the extra white strip & dark edge on the right side
    baSize: '235% 110%',
    baLeftPos: '4% center',
    baRightPos: '86% center',
  },
  {
    tag: 'Plumbing',
    category: 'Plumbing',
    tagIcon: tapIcon,
    count: 5,
    title: 'Water Tank Installation',
    img: waterTankImg,
    isBeforeAfter: false,
  },
  {
    tag: 'Repair',
    category: 'Repair',
    tagIcon: wrenchIcon,
    count: 4,
    title: 'Tank Repair & Maintenance',
    img: tankRepairImg,
    isBeforeAfter: false,
  },
];

// Full-Width Split Before/After Slider (splits single side-by-side image cleanly)
function DraggableSliderCard({ work }) {
  const [sliderPos, setSliderPos] = useState(50);

  const bgSize = work.baSize || '200% 100%';
  const leftPos = work.baLeftPos || '0% center';
  const rightPos = work.baRightPos || '100% center';

  return (
    <div className="gallery-card hover-lift">
      <div className="gallery-img-wrap">
        {work.isBeforeAfter ? (
          <div className="ba-split-container">
            {/* RIGHT HALF (After) */}
            <div
              className="ba-layer ba-right-layer"
              style={{
                backgroundImage: `url("${work.img}")`,
                backgroundSize: bgSize,
                backgroundPosition: rightPos,
                backgroundRepeat: 'no-repeat',
              }}
              role="img"
              aria-label={`${work.title} After`}
            />

            {/* LEFT HALF (Before) — clipped by sliderPos */}
            <div
              className="ba-layer ba-left-layer"
              style={{
                backgroundImage: `url("${work.img}")`,
                backgroundSize: bgSize,
                backgroundPosition: leftPos,
                backgroundRepeat: 'no-repeat',
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
              role="img"
              aria-label={`${work.title} Before`}
            />

            {/* Moving Vertical Line & Circle Handle */}
            <div
              className="ba-vertical-line"
              style={{ left: `${sliderPos}%` }}
            />
            <div
              className="ba-slider-btn"
              style={{ left: `${sliderPos}%` }}
            >
              ‹ ›
            </div>

            {/* Invisible Range Input (0 = Full After, 100 = Full Before) */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="ba-range-input"
              aria-label="Slide left or right to compare before and after"
            />
          </div>
        ) : (
          <img src={work.img} alt={work.title} className="gallery-img" />
        )}

        {/* Top-left Category Tag */}
        <span className="gallery-tag">
          <img src={work.tagIcon} alt="" className="gallery-tag-icon" />
          {work.tag}
        </span>

        {/* Top-right Photo Count Badge */}
        <span className="gallery-count">
          <span className="gallery-count-symbol" aria-hidden="true">▤</span>
          {work.count}
        </span>
      </div>

      <div className="gallery-card-body">
        <h4>{work.title}</h4>
      </div>
    </div>
  );
}

export default function WorkGallery() {
  const [activeTab, setActiveTab] = useState('All Work');
  const gridRef = useRef(null);
  const isPausedRef = useRef(false);
  const pauseTimerRef = useRef(null);

  const filteredWorks =
    activeTab === 'All Work'
      ? worksData
      : worksData.filter(
          (work) => work.category === activeTab || work.tag === activeTab
        );

  const getScrollStep = (el) => {
    const firstCard = el.querySelector('.gallery-card');
    const gap = parseFloat(getComputedStyle(el).gap) || 14;
    return firstCard ? firstCard.offsetWidth + gap : 280;
  };

  // Manual scroll for Prev / Next buttons
  const handleManualScroll = (direction) => {
    const el = gridRef.current;
    if (!el) return;

    // Pause auto-scroll temporarily after button click
    isPausedRef.current = true;
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 3000);

    const step = getScrollStep(el);
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === 'next') {
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 8) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  };

  // Auto-scroll carousel on tablet & mobile (<= 1024px)
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    // Reset scroll position when tab changes
    el.scrollLeft = 0;

    let intervalId;
    const startAutoScroll = () => {
      if (intervalId) clearInterval(intervalId);

      intervalId = setInterval(() => {
        if (!el || isPausedRef.current) return;
        if (window.innerWidth > 1024) return;
        if (el.scrollWidth <= el.clientWidth + 4) return;

        const step = getScrollStep(el);
        const maxScroll = el.scrollWidth - el.clientWidth;

        if (el.scrollLeft >= maxScroll - 8) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          el.scrollBy({ left: step, behavior: 'smooth' });
        }
      }, 2800);
    };

    startAutoScroll();
    window.addEventListener('resize', startAutoScroll);

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      window.removeEventListener('resize', startAutoScroll);
    };
  }, [activeTab]);

  return (
    <section id="work-gallery" className="gallery-section figma-gallery-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-gallery-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          position: relative;
          overflow: hidden;
          background: #faf8ff;
          width: 100%;
          box-sizing: border-box;
        }

        .figma-gallery-typo *,
        .figma-gallery-typo *::before,
        .figma-gallery-typo *::after {
          box-sizing: border-box;
        }

        .figma-gallery-typo .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* Corner Decorative Background Waves */
        .figma-gallery-typo .gallery-wave-top {
          position: absolute;
          top: 0;
          left: 0;
          width: clamp(180px, 28vw, 420px);
          height: auto;
          pointer-events: none;
          z-index: 0;
        }

        .figma-gallery-typo .gallery-wave-bottom {
          position: absolute;
          bottom: 0;
          right: 0;
          width: clamp(180px, 28vw, 420px);
          height: auto;
          pointer-events: none;
          z-index: 0;
        }

        .figma-gallery-typo .gallery-container {
          position: relative;
          z-index: 2;
        }

        .figma-gallery-typo .section-header {
          text-align: center;
          margin-bottom: 34px;
        }

        /* Work by Our Pros Badge */
        .figma-gallery-typo .gallery-top-badge {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #5b3df5;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 16px;
          border-radius: 999px;
        }

        .figma-gallery-typo .gallery-badge-img {
          width: 15px;
          height: 15px;
          object-fit: contain;
        }

        /* Main Section Heading */
        .figma-gallery-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(26px, 3.2vw, 42px) !important;
          line-height: 1.2 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 16px;
          margin-bottom: 14px;
        }

        .figma-gallery-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        /* Exact-fit curved underline for "Real Professionals" */
        .figma-gallery-typo .highlight-underline-wrap {
          position: relative !important;
          display: inline-block !important;
          z-index: 1 !important;
        }

        .figma-gallery-typo .gallery-underline-img {
          position: absolute !important;
          left: 0 !important;
          right: 0 !important;
          bottom: -6px !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
          object-fit: contain !important;
          margin: 0 auto !important;
          pointer-events: none !important;
          z-index: -1 !important;
        }

        /* Subtitle */
        .figma-gallery-typo .section-subtitle {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 580px;
          margin: 0 auto;
        }

        /* Filter Tabs */
        .figma-gallery-typo .filter-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }

        .figma-gallery-typo .filter-tab {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #261e42;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 999px;
          border: 1px solid #e6ddff;
          background: #ffffff;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.22s ease;
        }

        .figma-gallery-typo .filter-tab:hover {
          border-color: #6b46f6;
          background: #f8f5ff;
        }

        .figma-gallery-typo .filter-tab.active {
          background: #6b46f6;
          border-color: #6b46f6;
          color: #ffffff;
          box-shadow: 0 8px 20px rgba(107, 70, 246, 0.25);
        }

        .figma-gallery-typo .tab-icon-img {
          width: 16px;
          height: 16px;
          object-fit: contain;
          flex-shrink: 0;
        }

        /* Desktop Gallery Grid: 4 Columns */
        .figma-gallery-typo .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
        }

        /* Gallery Card */
        .figma-gallery-typo .gallery-card {
          background: #ffffff;
          border: 1px solid #ede6ff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(22, 17, 42, 0.04);
          min-width: 0;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .figma-gallery-typo .gallery-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #f2eefc;
        }

        .figma-gallery-typo .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .figma-gallery-typo .gallery-card-body {
          padding: 14px 16px;
        }

        /* Card Title */
        .figma-gallery-typo .gallery-card-body h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          line-height: 1.35 !important;
          letter-spacing: -0.015em !important;
          color: #16112a !important;
          margin: 0;
          word-break: break-word;
        }

        /* Card Tags & Count */
        .figma-gallery-typo .gallery-tag,
        .figma-gallery-typo .gallery-count {
          position: absolute;
          top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          color: #1d1636;
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          box-shadow: 0 4px 12px rgba(22, 17, 42, 0.12);
          z-index: 6;
        }

        .figma-gallery-typo .gallery-tag {
          left: 10px;
        }

        .figma-gallery-typo .gallery-count {
          right: 10px;
        }

        .figma-gallery-typo .gallery-tag-icon {
          width: 13px;
          height: 13px;
          object-fit: contain;
        }

        /* Carousel Navigation Buttons (Hidden on Desktop) */
        .figma-gallery-typo .gallery-carousel-controls {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 18px;
        }

        .figma-gallery-typo .carousel-nav-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid #e6ddff;
          background: #ffffff;
          color: #6b46f6;
          font-size: 22px;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(107, 70, 246, 0.08);
          transition: all 0.2s ease;
        }

        .figma-gallery-typo .carousel-nav-btn:hover,
        .figma-gallery-typo .carousel-nav-btn:active {
          background: #6b46f6;
          border-color: #6b46f6;
          color: #ffffff;
          transform: scale(1.06);
        }

        /* View More Button */
        .figma-gallery-typo .center-btn {
          text-align: center;
          margin-top: 34px;
        }

        .figma-gallery-typo .gallery-more-btn {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          letter-spacing: -0.01em;
          padding: 13px 28px;
        }

        /* Before / After Slider Core Layout */
        .figma-gallery-typo .ba-split-container {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          user-select: none;
        }

        .figma-gallery-typo .ba-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .figma-gallery-typo .ba-vertical-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2.5px;
          background: #ffffff;
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 3;
          box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
        }

        .figma-gallery-typo .ba-slider-btn {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #ffffff;
          color: #6b46f6;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(22, 17, 42, 0.22);
          pointer-events: none;
          z-index: 4;
          letter-spacing: -1px;
        }

        .figma-gallery-typo .ba-range-input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          opacity: 0;
          cursor: ew-resize;
          z-index: 5;
        }

        /* Tablet (<= 1024px): Horizontal Auto-Scrolling Carousel + Prev/Next Buttons */
        @media (max-width: 1024px) {
          .figma-gallery-typo .gallery-grid {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            gap: 16px;
            padding: 4px 2px 8px;
          }

          .figma-gallery-typo .gallery-grid::-webkit-scrollbar {
            display: none;
          }

          .figma-gallery-typo .gallery-card {
            flex: 0 0 calc(50% - 8px);
            min-width: 260px;
            scroll-snap-align: start;
          }

          .figma-gallery-typo .gallery-carousel-controls {
            display: flex;
          }
        }

        /* Mobile (<= 640px, down to 320px): Smooth Single-Card Auto-Scroll + Clean Scrollable Tabs */
        @media (max-width: 640px) {
          .figma-gallery-typo .container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .figma-gallery-typo .section-header {
            margin-bottom: 24px;
          }

          .figma-gallery-typo .section-header h2 {
            font-size: 26px !important;
            letter-spacing: -0.025em !important;
          }

          .figma-gallery-typo .section-subtitle {
            font-size: 14px !important;
          }

          .figma-gallery-typo .gallery-underline-img {
            left: 2% !important;
            bottom: -4px !important;
            width: 96% !important;
            max-width: 96% !important;
            height: auto !important;
            object-fit: contain !important;
          }

          /* Hide scrollbar while keeping smooth horizontal swipe */
          .figma-gallery-typo .filter-tabs {
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding-bottom: 6px;
            margin-bottom: 22px;
            gap: 8px;
          }

          .figma-gallery-typo .filter-tabs::-webkit-scrollbar {
            display: none;
          }

          .figma-gallery-typo .filter-tab {
            padding: 8px 14px;
            font-size: 12.5px !important;
          }

          .figma-gallery-typo .gallery-grid {
            gap: 12px;
          }

          .figma-gallery-typo .gallery-card {
            flex: 0 0 88%;
            min-width: 245px;
            max-width: 310px;
            scroll-snap-align: start;
          }

          .figma-gallery-typo .gallery-card-body {
            padding: 12px 14px;
          }

          .figma-gallery-typo .gallery-card-body h4 {
            font-size: 14px !important;
          }

          .figma-gallery-typo .gallery-wave-top,
          .figma-gallery-typo .gallery-wave-bottom {
            width: 140px;
          }

          .figma-gallery-typo .center-btn {
            margin-top: 24px;
          }

          .figma-gallery-typo .gallery-more-btn {
            width: 100%;
            max-width: 280px;
          }
        }

        /* Extra Small Phones (<= 360px) */
        @media (max-width: 360px) {
          .figma-gallery-typo .gallery-card {
            flex: 0 0 92%;
            min-width: 235px;
          }
        }
      `}</style>

      {/* Decorative Background Waves — locked to exact top-left and bottom-right corners */}
      <img src={waveBgTopLeft} alt="" className="gallery-wave-top" />
      <img src={waveBgBottomRight} alt="" className="gallery-wave-bottom" />

      <div className="container gallery-container">
        <div className="section-header">
          <span className="badge-pill gallery-top-badge">
            <img src={gridIcon} alt="" className="gallery-badge-img" /> Work by Our Pros
          </span>
          <h2>
            Real Work from{' '}
            <span className="highlight-underline-wrap highlight-purple">
              Real Professionals
              <img
                src={accentUnderline}
                alt=""
                className="gallery-underline-img"
              />
            </span>
          </h2>
          <p className="section-subtitle">
            Photos the pros uploaded to their own profiles — tap one to open it.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs gallery-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              type="button"
              className={`filter-tab ${activeTab === tab.name ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.name)}
            >
              <img src={tab.icon} alt="" className="tab-icon-img" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Responsive Gallery Grid (Auto-Scrolling Carousel on Tablet & Mobile) */}
        <div
          ref={gridRef}
          className="gallery-grid"
          onMouseEnter={() => { isPausedRef.current = true; }}
          onMouseLeave={() => { isPausedRef.current = false; }}
          onTouchStart={() => { isPausedRef.current = true; }}
          onTouchEnd={() => {
            setTimeout(() => { isPausedRef.current = false; }, 1200);
          }}
        >
          {filteredWorks.map((work, idx) => (
            <DraggableSliderCard key={idx} work={work} />
          ))}
        </div>

        {/* Prev / Next Navigation Buttons (Tablet & Mobile only) */}
        <div className="gallery-carousel-controls" aria-label="Gallery carousel navigation">
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() => handleManualScroll('prev')}
            aria-label="Previous work"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() => handleManualScroll('next')}
            aria-label="Next work"
          >
            ›
          </button>
        </div>

        {/* Bottom CTA Button */}
        <div className="center-btn">
          <button type="button" className="btn-primary gallery-more-btn">
            View More Work →
          </button>
        </div>
      </div>
    </section>
  );
}