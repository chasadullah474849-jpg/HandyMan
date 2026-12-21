import React, { useEffect, useState } from 'react';
import logoIcon from '../assets/image 12.png';

export default function Preloader({ duration = 1200 }) {
  const [isFading, setIsFading] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // 1200ms ke baad smooth fade-out start hoga
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, duration);

    // Fade animation (450ms) complete hone ke baad DOM se remove ho jayega
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, duration + 450);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [duration]);

  if (isRemoved) return null;

  return (
    <div
      className={`hm-preloader ${isFading ? 'hm-preloader-hide' : ''}`}
      role="status"
      aria-label="Loading HandyMan"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .hm-preloader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 50% 45%, #ffffff 0%, #f4f0ff 55%, #ebe3ff 100%);
          opacity: 1;
          visibility: visible;
          transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      visibility 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .hm-preloader.hm-preloader-hide {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .hm-preloader-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          animation: hmPreloaderPop 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes hmPreloaderPop {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* Animated Ring + Logo Container */
        .hm-loader-logo-ring {
          position: relative;
          width: 96px;
          height: 96px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hm-loader-spinner {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 3px solid rgba(107, 70, 246, 0.14);
          border-top-color: #6b46f6;
          border-right-color: #8b6eff;
          animation: hmSpin 1s linear infinite;
        }

        .hm-loader-glow {
          position: absolute;
          inset: 10px;
          border-radius: 50%;
          background: rgba(107, 70, 246, 0.18);
          filter: blur(12px);
          animation: hmPulse 1.2s ease-in-out infinite;
        }

        .hm-loader-logo-box {
          position: relative;
          z-index: 2;
          width: 66px;
          height: 66px;
          border-radius: 20px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 28px rgba(107, 70, 246, 0.2);
          animation: hmLogoFloat 1.2s ease-in-out infinite;
        }

        .hm-loader-logo-img {
          width: 44px;
          height: 44px;
          object-fit: contain;
        }

        /* Brand Name */
        .hm-loader-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-weight: 800;
          font-size: 24px;
          letter-spacing: -0.03em;
          color: #16112a;
          margin: 0;
        }

        .hm-loader-title span {
          color: #6b46f6;
        }

        /* Sleek Progress Bar (matches 1200ms duration) */
        .hm-loader-bar-track {
          width: 170px;
          height: 4px;
          border-radius: 999px;
          background: rgba(107, 70, 246, 0.14);
          overflow: hidden;
        }

        .hm-loader-bar-fill {
          height: 100%;
          width: 0%;
          border-radius: 999px;
          background: linear-gradient(90deg, #6b46f6 0%, #9b7bff 100%);
          animation: hmBarProgress ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes hmSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes hmPulse {
          0%, 100% { transform: scale(0.92); opacity: 0.55; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        @keyframes hmLogoFloat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }

        @keyframes hmBarProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>

      <div className="hm-preloader-inner">
        <div className="hm-loader-logo-ring">
          <div className="hm-loader-spinner" />
          <div className="hm-loader-glow" />
          <div className="hm-loader-logo-box">
            <img src={logoIcon} alt="HandyMan" className="hm-loader-logo-img" />
          </div>
        </div>

        <p className="hm-loader-title">
          Handy<span>Man</span>
        </p>

        <div className="hm-loader-bar-track">
          <div className="hm-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}