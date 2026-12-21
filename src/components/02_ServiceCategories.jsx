import React from 'react';

// All Service Category Images (exact file names from src/assets/)
import plumbingImg from '../assets/Plumbing — editable vector.png';
import electricalImg from '../assets/Electrical — editable vector.png';
import cleaningImg from '../assets/Cleaning — editable vector.png';
import furnitureImg from '../assets/Furniture — editable vector.png';
import byTheHourImg from '../assets/By the hour — editable vector.png';
import repairImg from '../assets/Repair — editable vector.png';
import movingImg from '../assets/Moving & loading — editable vector.png';
import carDetailingImg from '../assets/Mobile car detailing — editable vector.png';
import acServiceImg from '../assets/AC service — editable vector.png';
import paintingImg from '../assets/Painting — editable vector.png';
import applianceImg from '../assets/Appliance repair — editable vector.png';
import accentUnderline2 from '../assets/Accent underline (2).png';

const services = [
  { name: 'Plumbing', img: plumbingImg },
  { name: 'Electrical', img: electricalImg },
  { name: 'Cleaning', img: cleaningImg },
  { name: 'Furniture', img: furnitureImg },
  { name: 'By the hour', img: byTheHourImg },
  { name: 'Repair', img: repairImg },
  { name: 'Moving & loading', img: movingImg },
  { name: 'Mobile car detailing', img: carDetailingImg },
  { name: 'AC service', img: acServiceImg },
  { name: 'Painting', img: paintingImg },
  { name: 'Appliance repair', img: applianceImg },
];

export default function ServiceCategories() {
  return (
    <section id="services" className="services-section figma-services-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-services-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .figma-services-typo .section-header {
          text-align: center;
          margin-bottom: 44px;
        }

        /* Service Categories Badge */
        .figma-services-typo .service-badge {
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
        .figma-services-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
          line-height: 1.18 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 14px;
        }

        .figma-services-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-services-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-services-typo .service-underline-img {
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 100%;
          height: auto;
          pointer-events: none;
        }

        /* Subtitle */
        .figma-services-typo .section-subtitle {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 560px;
          margin: 0 auto;
        }

        /* Card Titles */
        .figma-services-typo .service-card h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          line-height: 1.35 !important;
          letter-spacing: -0.015em !important;
          color: #16112a !important;
          margin-top: 12px;
          margin-bottom: 0;
        }

        @media (max-width: 640px) {
          .figma-services-typo .section-header h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-services-typo .section-subtitle {
            font-size: 14.5px !important;
          }
          .figma-services-typo .service-card h4 {
            font-size: 13.5px !important;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="badge-pill service-badge">
            <span className="badge-icon">▦</span> Service Categories
          </span>
          <h2>
            All Home Services,{' '}
            <span className="highlight-underline-wrap">
              <span className="highlight-purple">One Place</span>
              <img
                src={accentUnderline2}
                alt=""
                className="service-underline-img"
              />
            </span>
          </h2>
          <p className="section-subtitle">
            Pick what you need — we&apos;ll match you with the best pros nearby.
          </p>
        </div>

        {/* Row 1: 6 cards | Row 2: 5 centered cards */}
        <div className="services-grid">
          {services.map((item, idx) => (
            <div key={idx} className="service-card hover-lift">
              <div className="service-icon-wrap">
                <img
                  src={item.img}
                  alt={item.name}
                  className="service-icon-img"
                />
              </div>
              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}