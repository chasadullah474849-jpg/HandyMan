import React, { useState, useEffect, useRef } from 'react';

// Pro Portraits (all .png format)
import img16 from '../assets/image 16.png';
import waqas1 from '../assets/Muhammad Waqas portrait.png';
import waqas2 from '../assets/Muhammad Waqas portrait (1).png';
import djaafar1 from '../assets/Djaafar yaiche portrait.png';
import img20 from '../assets/image 20.png';

// Uploaded UI Icons
import gridIcon from '../assets/grid icon.png';
import tapIcon from '../assets/tap icon.png';
import boltIcon from '../assets/bolt icon.png';
import broomIcon from '../assets/broom icon.png';
import snowIcon from '../assets/snow icon.png';
import paintIcon from '../assets/paint icon.png';
import wrenchIcon from '../assets/wrench icon.png';
import heartIcon from '../assets/heart icon.png';
import verifiedBadge from '../assets/Verified professional badge.png';
import chatIcon from '../assets/chat icon.png';
import pinIcon from '../assets/pin icon.png';

const tabs = [
  { name: 'All Pros', icon: gridIcon },
  { name: 'Plumbing', icon: tapIcon },
  { name: 'Electrical', icon: boltIcon },
  { name: 'Cleaning', icon: broomIcon },
  { name: 'AC Service', icon: snowIcon },
  { name: 'Painting', icon: paintIcon },
  { name: 'Repair', icon: wrenchIcon },
];

const prosData = [
  {
    name: 'Andrew',
    role: 'Plumber · Cleaner',
    category: ['Plumbing', 'Cleaning'],
    rating: '4.9',
    reviews: '(128 reviews)',
    badge: 'Speaks your language',
    badgeType: 'green',
    badgeIcon: chatIcon,
    location: 'Dubai · Since 2018',
    price: '151',
    img: img16,
  },
  {
    name: 'Muhammad Waqas',
    role: 'AC Technician · Painter',
    category: ['AC Service', 'Painting'],
    rating: '4.8',
    reviews: '(92 reviews)',
    badge: 'Company of pros',
    badgeType: 'blue',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '150',
    img: waqas1,
  },
  {
    name: 'Djaafar yaiche',
    role: 'AC Technician · Electrician',
    category: ['AC Service', 'Electrical'],
    rating: '4.9',
    reviews: '(76 reviews)',
    badge: 'Number verified',
    badgeType: 'mint',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '120',
    img: djaafar1,
  },
  {
    name: 'Andrew',
    role: 'Plumber · Cleaner',
    category: ['Plumbing', 'Cleaning'],
    rating: '4.9',
    reviews: '(128 reviews)',
    badge: 'Speaks your language',
    badgeType: 'green',
    badgeIcon: chatIcon,
    location: 'Dubai · Since 2018',
    price: '151',
    img: djaafar1,
  },
  {
    name: 'Muhammad Waqas',
    role: 'AC Technician · Painter',
    category: ['AC Service', 'Painting'],
    rating: '4.8',
    reviews: '(92 reviews)',
    badge: 'Company of pros',
    badgeType: 'blue',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '150',
    img: waqas2,
  },
  {
    name: 'Djaafar yaiche',
    role: 'AC Technician · Electrician',
    category: ['AC Service', 'Electrical', 'Repair'],
    rating: '4.9',
    reviews: '(76 reviews)',
    badge: 'Number verified',
    badgeType: 'mint',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '120',
    img: img20,
  },
  {
    name: 'Muhammad Waqas',
    role: 'AC Technician · Painter',
    category: ['AC Service', 'Painting'],
    rating: '4.8',
    reviews: '(92 reviews)',
    badge: 'Company of pros',
    badgeType: 'blue',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '150',
    img: waqas1,
  },
  {
    name: 'Andrew',
    role: 'Plumber · Cleaner',
    category: ['Plumbing', 'Cleaning', 'Repair'],
    rating: '4.9',
    reviews: '(128 reviews)',
    badge: 'Speaks your language',
    badgeType: 'green',
    badgeIcon: chatIcon,
    location: 'Dubai · Since 2018',
    price: '151',
    img: img16,
  },
  {
    name: 'Djaafar yaiche',
    role: 'AC Technician · Electrician',
    category: ['AC Service', 'Electrical', 'Repair'],
    rating: '4.9',
    reviews: '(76 reviews)',
    badge: 'Number verified',
    badgeType: 'mint',
    badgeIcon: null,
    location: 'Dubai · Since 2022',
    price: '120',
    img: djaafar1,
  },
];

export default function ProsSection() {
  const [activeTab, setActiveTab] = useState('All Pros');
  const gridRef = useRef(null);
  const isPausedRef = useRef(false);
  const pauseTimerRef = useRef(null);

  const filtered =
    activeTab === 'All Pros'
      ? prosData
      : prosData.filter((pro) => pro.category.includes(activeTab));

  const getScrollStep = (el) => {
    const firstCard = el.querySelector('.pro-card');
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
    <section id="pros" className="pros-section figma-pros-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-pros-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          width: 100%;
          overflow-x: hidden;
          box-sizing: border-box;
        }

        .figma-pros-typo *,
        .figma-pros-typo *::before,
        .figma-pros-typo *::after {
          box-sizing: border-box;
        }

        .figma-pros-typo .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .figma-pros-typo .section-header {
          text-align: center;
          margin-bottom: 34px;
        }

        /* Top Professionals Badge */
        .figma-pros-typo .pros-top-badge {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #5b3df5;
          background: #f3efff;
          border: 1px solid #e6ddff;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 16px;
          border-radius: 999px;
        }

        .figma-pros-typo .pros-badge-img {
          width: 15px;
          height: 15px;
          object-fit: contain;
        }

        /* Main Section Heading */
        .figma-pros-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(26px, 3.2vw, 42px) !important;
          line-height: 1.18 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 16px;
          margin-bottom: 12px;
        }

        .figma-pros-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        /* Subtitle */
        .figma-pros-typo .section-subtitle {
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
        .figma-pros-typo .filter-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }

        .figma-pros-typo .filter-tab {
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

        .figma-pros-typo .filter-tab:hover {
          border-color: #6b46f6;
          background: #f8f5ff;
        }

        .figma-pros-typo .filter-tab.active {
          background: #6b46f6;
          border-color: #6b46f6;
          color: #ffffff;
          box-shadow: 0 8px 20px rgba(107, 70, 246, 0.25);
        }

        .figma-pros-typo .tab-icon-img {
          width: 16px;
          height: 16px;
          object-fit: contain;
          flex-shrink: 0;
        }

        /* Desktop Pros Grid: 3 Columns */
        .figma-pros-typo .pros-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
        }

        /* Pro Card */
        .figma-pros-typo .pro-card {
          background: #ffffff;
          border: 1px solid #ede6ff;
          border-radius: 20px;
          padding: 18px;
          box-shadow: 0 8px 24px rgba(22, 17, 42, 0.04);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .figma-pros-typo .pro-top {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          min-width: 0;
        }

        .figma-pros-typo .pro-img-wrap {
          position: relative;
          width: 82px;
          height: 82px;
          flex-shrink: 0;
          border-radius: 16px;
          overflow: hidden;
        }

        .figma-pros-typo .pro-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .figma-pros-typo .pro-verified-badge-img {
          position: absolute;
          bottom: 4px;
          right: 4px;
          width: 22px;
          height: 22px;
          object-fit: contain;
        }

        .figma-pros-typo .pro-info {
          flex: 1;
          min-width: 0;
        }

        .figma-pros-typo .pro-name-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
        }

        .figma-pros-typo .pro-name-row h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.02em !important;
          color: #16112a !important;
          margin: 0;
          word-break: break-word;
        }

        .figma-pros-typo .pro-heart-btn {
          background: transparent;
          border: none;
          padding: 2px;
          cursor: pointer;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .figma-pros-typo .heart-icon-img {
          width: 18px;
          height: 18px;
          object-fit: contain;
        }

        /* Role & Rating */
        .figma-pros-typo .pro-role {
          font-family: 'Inter', sans-serif !important;
          font-size: 12.5px !important;
          font-weight: 500;
          color: #6b6485 !important;
          margin: 3px 0 4px;
        }

        .figma-pros-typo .pro-rating {
          font-family: 'Inter', sans-serif !important;
          font-size: 12.5px !important;
          color: #16112a;
          margin: 0 0 6px;
        }

        .figma-pros-typo .pro-rating strong {
          font-weight: 700;
        }

        .figma-pros-typo .review-count {
          color: #7c7594;
          font-weight: 400;
        }

        /* Inline Status Badge */
        .figma-pros-typo .pro-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 11.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.005em;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 9px;
          border-radius: 999px;
          margin-bottom: 6px;
          max-width: 100%;
        }

        .figma-pros-typo .badge-inline-icon {
          width: 12px;
          height: 12px;
          object-fit: contain;
          flex-shrink: 0;
        }

        /* Location */
        .figma-pros-typo .pro-location {
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          font-weight: 500;
          color: #6b6485 !important;
          display: flex;
          align-items: center;
          gap: 5px;
          margin: 0;
        }

        .figma-pros-typo .loc-pin-img {
          width: 13px;
          height: 13px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .figma-pros-typo .pro-divider {
          height: 1px;
          background: #f0ebff;
          margin: 14px 0;
        }

        /* Price & CTA Row */
        .figma-pros-typo .pro-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .figma-pros-typo .price-label {
          font-family: 'Inter', sans-serif !important;
          font-size: 11.5px !important;
          font-weight: 500;
          color: #7c7594 !important;
          display: block;
          line-height: 1.1;
        }

        .figma-pros-typo .price-value strong {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: 18px !important;
          letter-spacing: -0.02em;
          color: #16112a !important;
        }

        .figma-pros-typo .price-value small {
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          font-weight: 500;
          color: #6b6485 !important;
        }

        .figma-pros-typo .pro-view-btn {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 13px !important;
          letter-spacing: -0.01em;
          white-space: nowrap;
          padding: 10px 16px;
        }

        /* Carousel Navigation Buttons (Hidden on Desktop) */
        .figma-pros-typo .pros-carousel-controls {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 16px;
        }

        .figma-pros-typo .carousel-nav-btn {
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

        .figma-pros-typo .carousel-nav-btn:hover,
        .figma-pros-typo .carousel-nav-btn:active {
          background: #6b46f6;
          border-color: #6b46f6;
          color: #ffffff;
          transform: scale(1.06);
        }

        /* Tablet (<= 1024px): Horizontal Auto-Scrolling Carousel + Prev/Next Buttons */
        @media (max-width: 1024px) {
          .figma-pros-typo .pros-grid {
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

          .figma-pros-typo .pros-grid::-webkit-scrollbar {
            display: none;
          }

          .figma-pros-typo .pro-card {
            flex: 0 0 calc(50% - 8px);
            min-width: 280px;
            scroll-snap-align: start;
          }

          .figma-pros-typo .pros-carousel-controls {
            display: flex;
          }
        }

        /* Mobile (<= 640px, down to 320px): Smooth Single-Card Auto-Scroll + Clean Scrollable Tabs */
        @media (max-width: 640px) {
          .figma-pros-typo .container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .figma-pros-typo .section-header {
            margin-bottom: 24px;
          }

          .figma-pros-typo .section-header h2 {
            font-size: 26px !important;
            letter-spacing: -0.025em !important;
          }

          .figma-pros-typo .section-subtitle {
            font-size: 14px !important;
          }

          /* Hide scrollbar while keeping smooth horizontal swipe */
          .figma-pros-typo .filter-tabs {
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

          .figma-pros-typo .filter-tabs::-webkit-scrollbar {
            display: none;
          }

          .figma-pros-typo .filter-tab {
            padding: 8px 14px;
            font-size: 12.5px !important;
          }

          .figma-pros-typo .pros-grid {
            gap: 12px;
          }

          .figma-pros-typo .pro-card {
            flex: 0 0 88%;
            min-width: 250px;
            max-width: 320px;
            padding: 14px;
            border-radius: 16px;
            scroll-snap-align: start;
          }

          .figma-pros-typo .pro-img-wrap {
            width: 68px;
            height: 68px;
            border-radius: 14px;
          }

          .figma-pros-typo .pro-name-row h4 {
            font-size: 15px !important;
          }

          .figma-pros-typo .pro-view-btn {
            padding: 9px 14px;
            font-size: 12.5px !important;
          }
        }

        /* Extra Small Phones (<= 360px) */
        @media (max-width: 360px) {
          .figma-pros-typo .pro-card {
            flex: 0 0 92%;
            min-width: 240px;
          }

          .figma-pros-typo .pro-top {
            gap: 10px;
          }

          .figma-pros-typo .pro-img-wrap {
            width: 60px;
            height: 60px;
          }

          .figma-pros-typo .pro-bottom {
            gap: 8px;
          }

          .figma-pros-typo .pro-view-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="badge-pill pros-top-badge">
            <img src={chatIcon} alt="" className="pros-badge-img" /> Top Professionals
          </span>
          <h2>
            Pros on <span className="highlight-purple">HandyMan</span>
          </h2>
          <p className="section-subtitle">
            A pick of pros with real photos, verified skills, completed work and reviews.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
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

        {/* Responsive Pros Grid (Auto-Scrolling Carousel on Tablet & Mobile) */}
        <div
          ref={gridRef}
          className="pros-grid"
          onMouseEnter={() => { isPausedRef.current = true; }}
          onMouseLeave={() => { isPausedRef.current = false; }}
          onTouchStart={() => { isPausedRef.current = true; }}
          onTouchEnd={() => {
            setTimeout(() => { isPausedRef.current = false; }, 1200);
          }}
        >
          {filtered.map((pro, idx) => (
            <div key={idx} className="pro-card hover-lift">
              <div className="pro-top">
                <div className="pro-img-wrap">
                  <img src={pro.img} alt={pro.name} className="pro-img" />
                  <img
                    src={verifiedBadge}
                    alt="Verified Pro"
                    className="pro-verified-badge-img"
                  />
                </div>

                <div className="pro-info">
                  <div className="pro-name-row">
                    <h4>{pro.name}</h4>
                    <button type="button" className="pro-heart-btn" aria-label="Save pro">
                      <img src={heartIcon} alt="Save" className="heart-icon-img" />
                    </button>
                  </div>
                  <p className="pro-role">{pro.role}</p>
                  <p className="pro-rating">
                    <span className="star-icon">★</span>{' '}
                    <strong>{pro.rating}</strong>{' '}
                    <span className="review-count">{pro.reviews}</span>
                  </p>
                  <span className={`pro-badge badge-${pro.badgeType}`}>
                    {pro.badgeIcon && (
                      <img src={pro.badgeIcon} alt="" className="badge-inline-icon" />
                    )}
                    {pro.badge}
                  </span>
                  <p className="pro-location">
                    <img src={pinIcon} alt="" className="loc-pin-img" /> {pro.location}
                  </p>
                </div>
              </div>

              <div className="pro-divider" />

              <div className="pro-bottom">
                <div className="pro-price">
                  <span className="price-label">from</span>
                  <div className="price-value">
                    <strong>{pro.price}</strong> <small>AED/h</small>
                  </div>
                </div>
                <button type="button" className="btn-primary pro-view-btn">
                  View Profile →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Navigation Buttons (Tablet & Mobile only) */}
        <div className="pros-carousel-controls" aria-label="Carousel navigation">
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() => handleManualScroll('prev')}
            aria-label="Previous pro"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() => handleManualScroll('next')}
            aria-label="Next pro"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}