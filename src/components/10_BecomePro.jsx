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
          font-size: clamp(32px, 3.8vw, 48px) !important;
          line-height: 1.12 !important;
          letter-spacing: -0.03em !important;
          color: #ffffff !important;
          margin-top: 20px;
          margin-bottom: 16px;
        }

        /* Description */
        .figma-become-pro-typo .become-pro-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.1vw, 16px) !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: rgba(255, 255, 255, 0.9) !important;
          max-width: 480px;
          margin-bottom: 28px;
        }

        /* Action Buttons */
        .figma-become-pro-typo .btn-white-pro,
        .figma-become-pro-typo .btn-outline-pro {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 14.5px !important;
          letter-spacing: -0.01em;
        }

        .figma-become-pro-typo .btn-white-pro {
          color: #16112a !important;
        }

        .figma-become-pro-typo .btn-outline-pro {
          color: #ffffff !important;
        }

        /* Bottom Perks Row */
        .figma-become-pro-typo .pro-perk-item span {
          font-family: 'Inter', sans-serif !important;
          font-size: 14px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #ffffff !important;
        }

        @media (max-width: 640px) {
          .figma-become-pro-typo .become-pro-content h2 {
            font-size: 30px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-become-pro-typo .become-pro-desc {
            font-size: 14.5px !important;
          }
          .figma-become-pro-typo .pro-perk-item span {
            font-size: 13px !important;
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
              <button className="btn-white-pro">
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

              <button className="btn-outline-pro">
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

          {/* Right Column Visual (Added image 21.jpg) */}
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