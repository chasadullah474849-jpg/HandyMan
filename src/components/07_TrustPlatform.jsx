import React from 'react';

// Uploaded Card Illustrations
import verifiedProImg from '../assets/Verified & Reviewed Pros — editable vector.png';
import payDoneImg from '../assets/Pay When It’s Done — editable vector.png';
import reviewsImg from '../assets/Real Customer Reviews — editable vector.png';
import supportImg from '../assets/Dedicated Support — editable vector.png';

// Uploaded Stats Bar Icons
import usersIcon from '../assets/users icon.png';
import shieldIcon from '../assets/shield icon.png';

// Uploaded Background Waves (Fixed filenames)
import waveTopRight from '../assets/Vector 4.png';
import waveBottomLeft from '../assets/Vector 3.png';

const trustItems = [
  {
    img: verifiedProImg,
    title: 'Verified & Reviewed Pros',
    desc: 'We verify phone, identity and experience, and show real customer reviews.',
  },
  {
    img: payDoneImg,
    title: "Pay When It's Done",
    desc: 'Your payment is held securely and released only after the job is completed.',
  },
  {
    img: reviewsImg,
    title: 'Real Customer Reviews',
    desc: 'Read genuine reviews from homeowners to choose with confidence.',
  },
  {
    img: supportImg,
    title: 'Dedicated Support',
    desc: 'Need help? Our friendly support team is here to resolve any issue, quickly.',
  },
];

const stats = [
  {
    type: 'img',
    icon: usersIcon,
    num: '50,000+',
    label: 'Happy Customers',
  },
  {
    type: 'img',
    icon: shieldIcon,
    num: '2,500+',
    label: 'Verified Pros',
  },
  {
    type: 'svg',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
        <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
        <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
        <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
      </svg>
    ),
    num: '11',
    label: 'Service Categories',
  },
  {
    type: 'svg',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="5" x2="5" y2="19"></line>
        <circle cx="6.5" cy="6.5" r="2.5"></circle>
        <circle cx="17.5" cy="17.5" r="2.5"></circle>
      </svg>
    ),
    num: '7.7%',
    label: 'Commission in UAE',
    hasInfo: true,
  },
];

export default function TrustPlatform() {
  return (
    <section id="trust" className="trust-section figma-trust-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-trust-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          position: relative;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .figma-trust-typo *,
        .figma-trust-typo *::before,
        .figma-trust-typo *::after {
          box-sizing: border-box;
        }

        .figma-trust-typo .trust-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* Background Waves */
        .figma-trust-typo .trust-wave {
          position: absolute;
          pointer-events: none;
          z-index: 0;
          height: auto;
        }

        .figma-trust-typo .trust-wave-top {
          top: 0;
          right: 0;
          width: clamp(160px, 24vw, 360px);
        }

        .figma-trust-typo .trust-wave-bottom {
          bottom: 0;
          left: 0;
          width: clamp(160px, 24vw, 360px);
        }

        .figma-trust-typo .section-header {
          text-align: center;
          margin-bottom: 44px;
        }

        /* Why People Trust Us Badge */
        .figma-trust-typo .trust-top-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #5b3df5 !important;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
          display: inline-flex;
          align-items: center;
          padding: 7px 18px;
          border-radius: 999px;
        }

        /* Main Section Heading */
        .figma-trust-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(26px, 3.2vw, 42px) !important;
          line-height: 1.2 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 14px;
        }

        .figma-trust-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        /* Underline strictly under "Services" */
        .figma-trust-typo .services-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-trust-typo .services-curve-svg {
          position: absolute;
          left: -2%;
          bottom: -8px;
          width: 104%;
          height: 10px;
          pointer-events: none;
          overflow: visible;
        }

        /* Subtitle */
        .figma-trust-typo .section-subtitle {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 560px;
          margin: 0 auto;
        }

        /* 4 Trust Feature Cards Grid */
        .figma-trust-typo .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 36px;
        }

        .figma-trust-typo .trust-card {
          background: #ffffff;
          border: 1px solid #ede6ff;
          border-radius: 20px;
          padding: 24px 20px;
          text-align: center;
          box-shadow: 0 8px 24px rgba(22, 17, 42, 0.04);
          min-width: 0;
        }

        .figma-trust-typo .trust-img-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          max-width: 120px;
        }

        .figma-trust-typo .trust-card-img {
          width: 100%;
          max-width: 110px;
          height: auto;
          object-fit: contain;
          display: block;
        }

        /* Trust Feature Card Titles */
        .figma-trust-typo .trust-card h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.015em !important;
          color: #16112a !important;
          margin-top: 14px;
          margin-bottom: 8px;
        }

        /* Trust Feature Card Descriptions */
        .figma-trust-typo .trust-card p {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 13.5px !important;
          line-height: 1.55 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0;
        }

        /* Purple Stats Bar: 4 Columns on Desktop */
        .figma-trust-typo .stats-bar {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          padding: 32px 28px;
          border-radius: 24px;
          background: linear-gradient(135deg, #6b46f6 0%, #5b34f1 100%);
          color: #ffffff;
          box-shadow: 0 18px 40px rgba(107, 70, 246, 0.24);
          width: 100%;
        }

        .figma-trust-typo .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-width: 0;
          padding: 6px 8px;
        }

        .figma-trust-typo .stat-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          color: #ffffff;
        }

        .figma-trust-typo .stat-icon-img {
          width: 28px;
          height: 28px;
          object-fit: contain;
        }

        /* Stats Bar Numbers & Labels */
        .figma-trust-typo .stat-item h3 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(22px, 2.2vw, 32px) !important;
          line-height: 1.15 !important;
          letter-spacing: -0.025em !important;
          color: #ffffff !important;
          margin: 8px 0 4px;
        }

        .figma-trust-typo .stat-label {
          font-family: 'Inter', sans-serif !important;
          font-weight: 500;
          font-size: 13.5px !important;
          line-height: 1.35 !important;
          letter-spacing: -0.005em;
          color: rgba(255, 255, 255, 0.92) !important;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 5px;
        }

        .figma-trust-typo .stat-info-dot {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.7);
          font-size: 10px;
          font-weight: 700;
          line-height: 1;
          flex-shrink: 0;
        }

        /* Tablet (<= 1024px): 2 Columns for Cards & 2x2 Stats Bar */
        @media (max-width: 1024px) {
          .figma-trust-typo .trust-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .figma-trust-typo .stats-bar {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 16px;
            padding: 28px 20px;
          }
        }

        /* Mobile (<= 640px, down to 320px): 1 Column Cards + Compact 2x2 Stats Bar */
        @media (max-width: 640px) {
          .figma-trust-typo .trust-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .figma-trust-typo .trust-wave-top,
          .figma-trust-typo .trust-wave-bottom {
            width: 130px;
          }

          .figma-trust-typo .section-header {
            margin-bottom: 28px;
          }

          .figma-trust-typo .section-header h2 {
            font-size: 26px !important;
            letter-spacing: -0.025em !important;
          }

          .figma-trust-typo .services-curve-svg {
            bottom: -6px;
            height: 8px;
          }

          .figma-trust-typo .section-subtitle {
            font-size: 14px !important;
          }

          .figma-trust-typo .trust-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-bottom: 26px;
          }

          .figma-trust-typo .trust-card {
            padding: 20px 16px;
            border-radius: 16px;
          }

          .figma-trust-typo .trust-card h4 {
            font-size: 15px !important;
          }

          .figma-trust-typo .trust-card p {
            font-size: 13px !important;
          }

          /* Compact 2x2 Stats Bar on Phones */
          .figma-trust-typo .stats-bar {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px 10px;
            padding: 22px 12px;
            border-radius: 18px;
          }

          .figma-trust-typo .stat-item {
            padding: 4px 2px;
          }

          .figma-trust-typo .stat-icon-wrap {
            width: 34px;
            height: 34px;
          }

          .figma-trust-typo .stat-icon-img {
            width: 22px;
            height: 22px;
          }

          .figma-trust-typo .stat-icon-wrap svg {
            width: 22px;
            height: 22px;
          }

          .figma-trust-typo .stat-item h3 {
            font-size: 20px !important;
            margin: 6px 0 3px;
          }

          .figma-trust-typo .stat-label {
            font-size: 11.5px !important;
          }
        }
      `}</style>

      {/* Decorative Background Waves */}
      <img src={waveTopRight} alt="" className="trust-wave trust-wave-top" />
      <img src={waveBottomLeft} alt="" className="trust-wave trust-wave-bottom" />

      <div className="container trust-container">
        <div className="section-header">
          <span className="badge-pill trust-top-badge">Why People Trust Us</span>
          <h2>
            A Trusted Platform for{' '}
            <span className="highlight-purple">
              Home{' '}
              <span className="services-underline-wrap">
                Services
                <svg
                  className="services-curve-svg"
                  viewBox="0 0 180 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C45 2.5 135 2 178 6.5"
                    stroke="#7c5cff"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>
          <p className="section-subtitle">
            Secure, transparent and built to give you a hassle-free experience.
          </p>
        </div>

        {/* 4 Trust Feature Cards */}
        <div className="trust-grid">
          {trustItems.map((item, idx) => (
            <div key={idx} className="trust-card hover-lift">
              <div className="trust-img-wrap">
                <img src={item.img} alt={item.title} className="trust-card-img" />
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Purple Stats Bar */}
        <div className="stats-bar">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <div className="stat-icon-wrap">
                {stat.type === 'img' ? (
                  <img src={stat.icon} alt="" className="stat-icon-img" />
                ) : (
                  stat.icon
                )}
              </div>
              <h3>{stat.num}</h3>
              <p className="stat-label">
                {stat.label}
                {stat.hasInfo && (
                  <span className="stat-info-dot" title="Standard service fee">i</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}