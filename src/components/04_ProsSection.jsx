import React, { useState } from 'react';

// Pro Portraits (all .png format)
import img16 from '../assets/image 16.png';
import waqas1 from '../assets/Muhammad Waqas portrait.png';
import waqas2 from '../assets/Muhammad Waqas portrait (1).png';
import djaafar1 from '../assets/Djaafar yaiche portrait.png';
import img20 from '../assets/image 20.png';

// Uploaded UI Icons (clean .png names without (1))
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

  const filtered =
    activeTab === 'All Pros'
      ? prosData
      : prosData.filter((pro) => pro.category.includes(activeTab));

  return (
    <section id="pros" className="pros-section figma-pros-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-pros-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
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

        /* Main Section Heading */
        .figma-pros-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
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
          font-size: clamp(14.5px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 580px;
          margin: 0 auto;
        }

        /* Filter Tabs */
        .figma-pros-typo .filter-tab {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #261e42;
        }

        .figma-pros-typo .filter-tab.active {
          color: #ffffff;
        }

        /* Pro Card Name */
        .figma-pros-typo .pro-name-row h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.02em !important;
          color: #16112a !important;
          margin: 0;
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
        }

        /* Location */
        .figma-pros-typo .pro-location {
          font-family: 'Inter', sans-serif !important;
          font-size: 12px !important;
          font-weight: 500;
          color: #6b6485 !important;
        }

        /* Price Area */
        .figma-pros-typo .price-label {
          font-family: 'Inter', sans-serif !important;
          font-size: 11.5px !important;
          font-weight: 500;
          color: #7c7594 !important;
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

        /* View Profile Button */
        .figma-pros-typo .pro-view-btn {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 13px !important;
          letter-spacing: -0.01em;
        }

        @media (max-width: 640px) {
          .figma-pros-typo .section-header h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-pros-typo .section-subtitle {
            font-size: 14.5px !important;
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
              className={`filter-tab ${activeTab === tab.name ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.name)}
            >
              <img src={tab.icon} alt="" className="tab-icon-img" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* 3x3 Responsive Pros Grid */}
        <div className="pros-grid">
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
                    <button className="pro-heart-btn" aria-label="Save pro">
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
                <button className="btn-primary pro-view-btn">
                  View Profile →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}