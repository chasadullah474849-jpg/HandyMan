import React from 'react';

// Assets for Service Locations Section
import uaeFlag from '../assets/United Arab Emirates flag.png';
import usaFlag from '../assets/United States flag.png';
import locationVisualImg from '../assets/image 14.png';
import accentUnderline from '../assets/Accent underline (1).png';
import waveTopLeft from '../assets/Vector 5.png';
import waveBottomRight from '../assets/Vector 4.png';
import pinIcon from '../assets/pin icon.png';
import userPlusIcon from '../assets/userplus icon.png';

export default function ServiceLocations() {
  return (
    <section id="locations" className="locations-section figma-locations-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-locations-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Where We Work Badge */
        .figma-locations-typo .location-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #5b3df5 !important;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 16px;
          border-radius: 999px;
        }

        /* Main Banner Heading */
        .figma-locations-typo .location-content h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
          line-height: 1.15 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 16px;
        }

        .figma-locations-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-locations-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-locations-typo .loc-underline-img {
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 100%;
          height: auto;
          pointer-events: none;
        }

        /* Description */
        .figma-locations-typo .location-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.05vw, 15.5px) !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin-bottom: 26px;
        }

        /* Country Card Headings */
        .figma-locations-typo .country-header h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 15px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.015em !important;
          color: #16112a !important;
          margin: 0;
        }

        /* Country Card Cities List */
        .figma-locations-typo .country-card p {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 13px !important;
          line-height: 1.55 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0;
        }

        /* Action Buttons */
        .figma-locations-typo .loc-btn-primary,
        .figma-locations-typo .loc-btn-outline {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 13.5px !important;
          letter-spacing: -0.01em;
        }

        .figma-locations-typo .loc-btn-outline {
          color: #1f1938 !important;
        }

        @media (max-width: 640px) {
          .figma-locations-typo .location-content h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-locations-typo .location-desc {
            font-size: 14.5px !important;
          }
          .figma-locations-typo .country-header h4 {
            font-size: 14.5px !important;
          }
        }
      `}</style>

      <div className="container">
        <div className="location-banner">
          {/* Decorative Background Waves */}
          <img src={waveTopLeft} alt="" className="loc-wave loc-wave-top" />
          <img src={waveBottomRight} alt="" className="loc-wave loc-wave-bottom" />

          {/* Left Content Column */}
          <div className="location-content">
            <span className="badge-pill location-badge">
              <img src={pinIcon} alt="" className="loc-badge-icon" />
              Where We Work
            </span>

            <h2>
              Serving the{' '}
              <span className="highlight-underline-wrap highlight-purple">
                UAE &amp; USA
                <img
                  src={accentUnderline}
                  alt=""
                  className="loc-underline-img"
                />
              </span>
            </h2>

            <p className="location-desc">
              HandyMan operates in the United Arab Emirates and the United States,
              opening city by city. Post a request from anywhere in them — we match
              you to pros near you.
            </p>

            {/* Country Cards with Uploaded Flags */}
            <div className="country-cards">
              <div className="country-card hover-lift">
                <div className="country-header">
                  <img src={uaeFlag} alt="UAE Flag" className="country-flag" />
                  <h4>United Arab Emirates</h4>
                </div>
                <p>Dubai · Abu Dhabi · Sharjah · Ajman · Ras Al Khaimah · Fujairah · Umm Al Quwain</p>
              </div>

              <div className="country-card hover-lift">
                <div className="country-header">
                  <img src={usaFlag} alt="USA Flag" className="country-flag" />
                  <h4>United States</h4>
                </div>
                <p>New York · Los Angeles · Chicago · Houston · Phoenix · San Antonio · San Diego · Dallas &amp; more cities...</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="location-actions">
              <button className="btn-primary loc-btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                Find handyman services
              </button>

              <button className="btn-outline loc-btn-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
                Read the hiring guides
              </button>

              <button className="btn-outline loc-btn-outline">
                <img src={userPlusIcon} alt="" className="loc-btn-icon" />
                Work with us as a pro
              </button>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="location-visual">
            <img
              src={locationVisualImg}
              alt="Handyman serving UAE and USA"
              className="location-main-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}