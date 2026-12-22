import React from 'react';

// Uploaded Assets for Become a Pro Section
import proImage from '../assets/image 21.png';
import calendarIcon from '../assets/calendar icon.png';
import coinsIcon from '../assets/coins icon.png';

export default function BecomePro() {
  return (
    <section id="become-pro" className="become-pro-section figma-become-pro-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-become-pro-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(135deg, #6b46f6 0%, #5b34f1 100%);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
          position: relative;
        }

        .figma-become-pro-typo *,
        .figma-become-pro-typo *::before,
        .figma-become-pro-typo *::after {
          box-sizing: border-box;
        }

        .figma-become-pro-typo .become-pro-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 64px 24px 0;
        }

        /* 2-Column Desktop Grid */
        .figma-become-pro-typo .become-pro-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          align-items: center;
          gap: 40px;
        }

        .figma-become-pro-typo .become-pro-content {
          padding-bottom: 64px;
          min-width: 0;
        }

        /* Join Our Pro Community Badge */
        .figma-become-pro-typo .become-pro-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.25);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 16px;
          border-radius: 999px;
          backdrop-filter: blur(6px);
        }

        /* Main Heading */
        .figma-become-pro-typo .become-pro-content h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.8vw, 48px) !important;
          line-height: 1.14 !important;
          letter-spacing: -0.03em !important;
          color: #ffffff !important;
          margin-top: 20px;
          margin-bottom: 16px;
        }

        /* Description */
        .figma-become-pro-typo .become-pro-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14px, 1.1vw, 16px) !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: rgba(255, 255, 255, 0.9) !important;
          max-width: 480px;
          margin: 0 0 28px;
        }

        /* Action Buttons Row */
        .figma-become-pro-typo .become-pro-btns {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          margin-bottom: 32px;
        }

        .figma-become-pro-typo .btn-white-pro,
        .figma-become-pro-typo .btn-outline-pro {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 26px;
          border-radius: 999px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          white-space: nowrap;
        }

        .figma-become-pro-typo .btn-white-pro {
          background: #ffffff;
          color: #16112a !important;
          border: none;
          box-shadow: 0 10px 24px rgba(22, 17, 42, 0.16);
        }

        .figma-become-pro-typo .btn-white-pro:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(22, 17, 42, 0.22);
        }

        .figma-become-pro-typo .btn-outline-pro {
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff !important;
          border: 1.5px solid rgba(255, 255, 255, 0.55);
        }

        .figma-become-pro-typo .btn-outline-pro:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: translateY(-2px);
        }

        /* Bottom Perks Row */
        .figma-become-pro-typo .pro-perks {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
        }

        .figma-become-pro-typo .pro-perk-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #ffffff;
        }

        .figma-become-pro-typo .pro-perk-img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          flex-shrink: 0;
          display: block;
        }

        .figma-become-pro-typo .pro-perk-svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          display: block;
        }

        .figma-become-pro-typo .pro-perk-item span {
          font-family: 'Inter', sans-serif !important;
          font-size: 14px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #ffffff !important;
          white-space: nowrap;
          line-height: 1.2;
        }

        .figma-become-pro-typo .pro-perk-divider {
          width: 1px;
          height: 18px;
          background: rgba(255, 255, 255, 0.3);
        }

        /* Right Column Visual */
        .figma-become-pro-typo .become-pro-visual {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          min-width: 0;
        }

        .figma-become-pro-typo .become-pro-img {
          width: 100%;
          max-width: 460px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        /* Tablet (<= 1024px): Stacked Centered Layout */
        @media (max-width: 1024px) {
          .figma-become-pro-typo .become-pro-container {
            padding: 56px 24px 0;
          }

          .figma-become-pro-typo .become-pro-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 28px;
          }

          .figma-become-pro-typo .become-pro-content {
            padding-bottom: 12px;
          }

          .figma-become-pro-typo .become-pro-desc {
            margin-left: auto;
            margin-right: auto;
          }

          .figma-become-pro-typo .become-pro-btns {
            justify-content: center;
          }

          .figma-become-pro-typo .pro-perks {
            justify-content: center;
          }

          .figma-become-pro-typo .become-pro-img {
            max-width: 380px;
          }
        }

        /* Mobile (<= 640px, down to 320px): 1-Line Heading + Clean Aligned Perks */
        @media (max-width: 640px) {
          .figma-become-pro-typo .become-pro-container {
            padding: 40px 14px 0;
          }

          .figma-become-pro-typo .become-pro-content {
            padding-bottom: 8px;
          }

          .figma-become-pro-typo .become-pro-badge {
            font-size: 11.5px !important;
            padding: 6px 13px;
          }

          /* Keeps "Become a HandyMan Pro" cleanly sized on 1 line even at 320px */
          .figma-become-pro-typo .become-pro-content h2 {
            font-size: clamp(20px, 6.2vw, 27px) !important;
            line-height: 1.2 !important;
            letter-spacing: -0.025em !important;
            white-space: nowrap !important;
            margin-top: 16px;
            margin-bottom: 12px;
          }

          .figma-become-pro-typo .become-pro-desc {
            font-size: 13.5px !important;
            line-height: 1.55 !important;
            margin-bottom: 22px;
            padding: 0 4px;
          }

          .figma-become-pro-typo .become-pro-btns {
            flex-direction: column;
            width: 100%;
            gap: 10px;
            margin-bottom: 22px;
          }

          .figma-become-pro-typo .btn-white-pro,
          .figma-become-pro-typo .btn-outline-pro {
            width: 100%;
            max-width: 260px;
            padding: 12px 20px;
            font-size: 13.5px !important;
          }

          /* Neatly aligned horizontal perks with crisp icon sizing */
          .figma-become-pro-typo .pro-perks {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 10px 14px !important;
            width: 100%;
            padding: 0 2px;
          }

          .figma-become-pro-typo .pro-perk-divider {
            display: none !important;
          }

          .figma-become-pro-typo .pro-perk-item {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 6px !important;
          }

          .figma-become-pro-typo .pro-perk-img,
          .figma-become-pro-typo .pro-perk-svg {
            width: 16px !important;
            height: 16px !important;
          }

          .figma-become-pro-typo .pro-perk-item span {
            font-size: 12px !important;
            line-height: 1 !important;
          }

          .figma-become-pro-typo .become-pro-img {
            max-width: 260px;
          }
        }
      `}</style>

      <div className="container become-pro-container">
        <div className="become-pro-grid">
          {/* Left Column Content */}
          <div className="become-pro-content">
            <span className="become-pro-badge">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 18L4 6l5 5 3-7 3 7 5-5 2 12H2z" />
              </svg>
              Join Our Pro Community
            </span>

            <h2>Become a HandyMan Pro</h2>

            <p className="become-pro-desc">
              Get orders near home, work on your own schedule and earn more. Signing up and
              responding are free. In the UAE HandyMan keeps 7.7% of each paid job.
            </p>

            {/* Action Buttons */}
            <div className="become-pro-btns">
              <button type="button" className="btn-white-pro">
                Become a Pro
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <button type="button" className="btn-outline-pro">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                How It Works
              </button>
            </div>

            {/* Bottom Perks Row */}
            <div className="pro-perks">
              <div className="pro-perk-item">
                <img src={calendarIcon} alt="Flexible Schedule" className="pro-perk-img" />
                <span>Flexible Schedule</span>
              </div>

              <span className="pro-perk-divider" aria-hidden="true"></span>

              <div className="pro-perk-item">
                <img src={coinsIcon} alt="Earn More" className="pro-perk-img" />
                <span>Earn More</span>
              </div>

              <span className="pro-perk-divider" aria-hidden="true"></span>

              <div className="pro-perk-item">
                <svg
                  className="pro-perk-svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Free to Join</span>
              </div>
            </div>
          </div>

          {/* Right Column Visual */}
          <div className="become-pro-visual">
            <img
              className="become-pro-img anim-float"
              src={proImage}
              alt="HandyMan Pro"
            />
          </div>
        </div>
      </div>
    </section>
  );
}