import React, { useState } from 'react';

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

  const filteredWorks =
    activeTab === 'All Work'
      ? worksData
      : worksData.filter(
          (work) => work.category === activeTab || work.tag === activeTab
        );

  return (
    <section id="work-gallery" className="gallery-section figma-gallery-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-gallery-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          position: relative;
          overflow: hidden;
          background: #faf8ff;
        }

        /* Corner Decorative Background Waves */
        .figma-gallery-typo .gallery-wave-top {
          position: absolute;
          top: 0;
          left: 0;
          width: clamp(220px, 28vw, 420px);
          height: auto;
          pointer-events: none;
          z-index: 0;
        }

        .figma-gallery-typo .gallery-wave-bottom {
          position: absolute;
          bottom: 0;
          right: 0;
          width: clamp(220px, 28vw, 420px);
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

        /* Main Section Heading */
        .figma-gallery-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
          line-height: 1.18 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 16px;
          margin-bottom: 12px;
        }

        .figma-gallery-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-gallery-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-gallery-typo .gallery-underline-img {
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 100%;
          height: auto;
          pointer-events: none;
        }

        /* Subtitle */
        .figma-gallery-typo .section-subtitle {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 580px;
          margin: 0 auto;
        }

        /* Filter Tabs */
        .figma-gallery-typo .filter-tab {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #261e42;
        }

        .figma-gallery-typo .filter-tab.active {
          color: #ffffff;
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
        }

        /* Card Tags & Count */
        .figma-gallery-typo .gallery-tag,
        .figma-gallery-typo .gallery-count {
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          z-index: 6;
        }

        /* View More Button */
        .figma-gallery-typo .gallery-more-btn {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          letter-spacing: -0.01em;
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

        @media (max-width: 640px) {
          .figma-gallery-typo .section-header h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-gallery-typo .section-subtitle {
            font-size: 14.5px !important;
          }
          .figma-gallery-typo .gallery-card-body h4 {
            font-size: 14px !important;
          }
          .figma-gallery-typo .gallery-wave-top,
          .figma-gallery-typo .gallery-wave-bottom {
            width: 180px;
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
              className={`filter-tab ${activeTab === tab.name ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.name)}
            >
              <img src={tab.icon} alt="" className="tab-icon-img" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* 4x2 Responsive Gallery Grid */}
        <div className="gallery-grid">
          {filteredWorks.map((work, idx) => (
            <DraggableSliderCard key={idx} work={work} />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="center-btn">
          <button className="btn-primary gallery-more-btn">
            View More Work →
          </button>
        </div>
      </div>
    </section>
  );
}