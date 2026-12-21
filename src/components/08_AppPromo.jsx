import React, { useMemo } from 'react';

// Uploaded Assets for App Promo Section
import phoneMockup from '../assets/HandyMan app phone.png';
import purpleEllipse from '../assets/Ellipse 1.png';
import accentUnderline from '../assets/Accent underline (2).png';
import bgPattern from '../assets/c823d261515077e05ae11481766a2bd34d2943eb.png';
import bellIconTile from '../assets/Get instant job updates icon tile.png';
import chatIconTile from '../assets/Chat and share photos with the pro icon tile.png';
import starIconTile from '../assets/Free for clients icon tile.png';

const appFeatures = [
  {
    icon: bellIconTile,
    text: 'Get instant job updates',
  },
  {
    icon: chatIconTile,
    text: 'Chat and share photos with the pro',
  },
  {
    icon: starIconTile,
    text: 'Free for clients',
  },
];

// Generates a dense, realistic 29x29 QR matrix matching the Figma style
function RealisticQR({ seed = 1, children }) {
  const size = 29;

  const rects = useMemo(() => {
    const out = [];
    const inFinder = (r, c) =>
      (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
    const inAlign = (r, c) =>
      r >= size - 9 && r <= size - 5 && c >= size - 9 && c <= size - 5;
    const inCenter = (r, c) => r >= 10 && r <= 18 && c >= 10 && c <= 18;

    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (inFinder(r, c) || inAlign(r, c) || inCenter(r, c)) continue;

        // Timing patterns
        if (r === 6 || c === 6) {
          if ((r + c) % 2 === 0) out.push({ r, c });
          continue;
        }

        if (rand() > 0.45) {
          out.push({ r, c });
        }
      }
    }
    return out;
  }, [seed]);

  const drawFinder = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#120a2a" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#ffffff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#120a2a" />
    </g>
  );

  return (
    <div className="qr-code-wrap-dense">
      <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="qr-svg-dense" shapeRendering="crispEdges">
        <rect x="-1" y="-1" width={size + 2} height={size + 2} fill="#ffffff" />
        {drawFinder(0, 0)}
        {drawFinder(size - 7, 0)}
        {drawFinder(0, size - 7)}
        {/* Bottom-right alignment pattern */}
        <rect x={size - 9} y={size - 9} width="5" height="5" fill="#120a2a" />
        <rect x={size - 8} y={size - 8} width="3" height="3" fill="#ffffff" />
        <rect x={size - 7} y={size - 7} width="1" height="1" fill="#120a2a" />
        {/* Data modules */}
        {rects.map(({ r, c }) => (
          <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#120a2a" />
        ))}
      </svg>
      <div className="qr-center-logo-badge">{children}</div>
    </div>
  );
}

export default function AppPromo() {
  return (
    <section id="app-promo" className="app-promo-section figma-app-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-app-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Top Badge */
        .figma-app-typo .app-promo-badge {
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
          padding: 7px 16px;
          border-radius: 999px;
        }

        /* Main Heading */
        .figma-app-typo .app-promo-left h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.1vw, 40px) !important;
          line-height: 1.18 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 22px;
        }

        .figma-app-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-app-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
          z-index: 1;
        }

        /* Cleanly Aligned Underline strictly under "Pocket" */
        .figma-app-typo .app-underline-img {
          position: absolute;
          left: 0;
          bottom: -10px;
          width: 100%;
          height: auto;
          pointer-events: none;
          z-index: -1;
        }

        /* Description */
        .figma-app-typo .app-promo-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 15px !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin-bottom: 22px;
        }

        /* Features List */
        .figma-app-typo .app-features-list li span {
          font-family: 'Inter', sans-serif !important;
          font-size: 14px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #1f1938 !important;
        }

        /* Store Buttons */
        .figma-app-typo .store-btn-text small {
          font-family: 'Inter', sans-serif !important;
          font-size: 10.5px !important;
          font-weight: 500;
          line-height: 1.1;
          display: block;
        }

        .figma-app-typo .store-btn-text strong {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-size: 14px !important;
          font-weight: 700 !important;
          letter-spacing: -0.015em;
          line-height: 1.2;
          display: block;
        }

        /* Scan Badge */
        .figma-app-typo .scan-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #5b3df5 !important;
        }

        /* QR Card Styling — Matches Dense Figma Barcode */
        .figma-app-typo .qr-box {
          background: #ffffff;
          border-radius: 22px;
          padding: 16px 16px 14px;
          box-shadow: 0 12px 30px rgba(84, 52, 180, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .figma-app-typo .qr-code-wrap-dense {
          position: relative;
          width: 112px;
          height: 112px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .figma-app-typo .qr-svg-dense {
          width: 100%;
          height: 100%;
          display: block;
        }

        .figma-app-typo .qr-center-logo-badge {
          position: absolute;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(18, 10, 42, 0.08);
        }

        .figma-app-typo .qr-label {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 700 !important;
          letter-spacing: -0.015em;
          color: #16112a !important;
        }

        @media (max-width: 640px) {
          .figma-app-typo .app-promo-left h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-app-typo .app-underline-img {
            bottom: -8px;
          }
          .figma-app-typo .qr-code-wrap-dense {
            width: 98px;
            height: 98px;
          }
        }
      `}</style>

      <div className="container">
        <div
          className="app-promo-card"
          style={{ backgroundImage: `url(${bgPattern})` }}
        >
          {/* Left Column: Text, Features & Store Buttons */}
          <div className="app-promo-left">
            <span className="badge-pill app-promo-badge">Get the HandyMan App</span>

            <h2>
              HandyMan in
              <br />
              <span style={{ whiteSpace: 'nowrap' }}>
                <span className="highlight-purple">Your</span>{' '}
                <span className="highlight-underline-wrap highlight-purple">
                  Pocket
                  <img
                    src={accentUnderline}
                    alt=""
                    className="app-underline-img"
                  />
                </span>
              </span>
            </h2>

            <p className="app-promo-desc">
              Offer, chat and track the status of every job — with a push the
              moment a pro replies.
            </p>

            <ul className="app-features-list">
              {appFeatures.map((item, idx) => (
                <li key={idx}>
                  <img src={item.icon} alt="" className="app-feature-icon" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="store-btns">
              {/* Google Play Button */}
              <button className="store-btn store-btn-dark">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M3 2.5L13.5 12L3 21.5V2.5Z" fill="#00D2FF" />
                  <path d="M3 2.5L17.5 9.8L13.5 12L3 2.5Z" fill="#00F076" />
                  <path d="M3 21.5L13.5 12L17.5 14.2L3 21.5Z" fill="#FF3A44" />
                  <path d="M17.5 9.8L21.5 12L17.5 14.2L13.5 12L17.5 9.8Z" fill="#FFC900" />
                </svg>
                <div className="store-btn-text">
                  <small>Get it on</small>
                  <strong>Google Play</strong>
                </div>
              </button>

              {/* App Store Button */}
              <button className="store-btn store-btn-light">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
                </svg>
                <div className="store-btn-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </button>
            </div>
          </div>

          {/* Center Column: Tilted Phone Mockup with Purple Circle */}
          <div className="app-promo-center">
            <img src={purpleEllipse} alt="" className="app-phone-ellipse" />
            <img
              src={phoneMockup}
              alt="HandyMan mobile app"
              className="app-phone-img anim-float"
            />
          </div>

          {/* Right Column: Scan to Install QR Cards */}
          <div className="app-promo-right">
            <div className="scan-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                <line x1="7" y1="12" x2="17" y2="12" />
              </svg>
              <span>Scan to Install</span>
            </div>

            <div className="qr-grid">
              <div className="qr-box hover-lift">
                <RealisticQR seed={17}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M3 2.5L13.5 12L3 21.5V2.5Z" fill="#00D2FF" />
                    <path d="M3 2.5L17.5 9.8L13.5 12L3 2.5Z" fill="#00F076" />
                    <path d="M3 21.5L13.5 12L17.5 14.2L3 21.5Z" fill="#FF3A44" />
                    <path d="M17.5 9.8L21.5 12L17.5 14.2L13.5 12L17.5 9.8Z" fill="#FFC900" />
                  </svg>
                </RealisticQR>
                <span className="qr-label">Google Play</span>
              </div>

              <div className="qr-box hover-lift">
                <RealisticQR seed={43}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#120a2a">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
                  </svg>
                </RealisticQR>
                <span className="qr-label">App Store</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}