import React, { useState } from "react";
import handymanImg from "../assets/image 11.png";
import customerPortraits from "../assets/Customer portraits.png";
import accentUnderline from "../assets/Accent underline.png";
import tapTile from "../assets/tap floating tile.png";
import boltTile from "../assets/bolt floating tile.png";
import wrenchTile from "../assets/wrench floating tile.png";

// New Icons
import logoIcon from "../assets/image 12.png";
import tapIcon from "../assets/tap icon.png";
import chandelierIcon from "../assets/chandelier icon.png";
import broomIcon from "../assets/broom icon.png";
import wardrobeIcon from "../assets/wardrobe icon.png";

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e, selectors) => {
    e.preventDefault();
    closeMenu();

    for (const selector of selectors) {
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
  };

  return (
    <div id="hero" className="hero-wrapper figma-hero-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-hero-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Navbar Container — updated with rgba(245, 240, 255, 1) */
        .figma-hero-typo .navbar {
          background: rgba(245, 240, 255, 1) !important;
          border: 1px solid rgba(107, 70, 246, 0.12) !important;
          box-shadow: 0 8px 24px rgba(107, 70, 246, 0.06) !important;
        }

        /* Navbar Logo — Handy (dark) + Man (purple) */
        .figma-hero-typo .logo span {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 20px;
          letter-spacing: -0.03em;
          color: #1d1636;
        }

        .figma-hero-typo .logo .logo-man {
          color: #6b46f6;
        }

        /* Nav Links — soft slate-purple tone */
        .figma-hero-typo .nav-links a {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14.5px;
          letter-spacing: -0.01em;
          color: #423b5c !important;
          transition: color 0.2s ease;
        }

        .figma-hero-typo .nav-links a:hover {
          color: #6b46f6 !important;
        }

        /* Log in link */
        .figma-hero-typo .login-link {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14.5px;
          color: #423b5c !important;
          transition: color 0.2s ease;
        }

        .figma-hero-typo .login-link:hover {
          color: #6b46f6 !important;
        }

        /* Top badge pill */
        .figma-hero-typo .badge-pill {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #5b3df5;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
        }

        /* Main Hero Heading — exact bold geometric Figma look */
        .figma-hero-typo .hero-content h1 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(34px, 4.4vw, 56px) !important;
          line-height: 1.12 !important;
          letter-spacing: -0.035em !important;
          color: #16112a !important;
          margin-top: 20px;
          margin-bottom: 20px;
        }

        .figma-hero-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-hero-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-hero-typo .accent-underline-img {
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 100%;
          height: auto;
          pointer-events: none;
        }

        /* Hero Description */
        .figma-hero-typo .hero-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.15vw, 16.5px) !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 510px;
          margin-bottom: 30px;
        }

        /* Search Bar Inputs & Button */
        .figma-hero-typo .search-input-group input {
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          color: #16112a;
        }

        .figma-hero-typo .search-input-group input::placeholder {
          color: #7c7594;
          font-weight: 400;
        }

        .figma-hero-typo .btn-primary {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-weight: 700;
          font-size: 14.5px;
          letter-spacing: -0.01em;
        }

        /* Popular Tags */
        .figma-hero-typo .popular-label {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #5e5678;
        }

        .figma-hero-typo .tag {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #261e42;
          letter-spacing: -0.01em;
        }

        /* 3 Separate Trust Avatars — Clean Gap, Zero Side-Border Bleed & Smooth Hover */
        .figma-hero-typo .trust-avatars {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .figma-hero-typo .avatar-stack {
          display: flex;
          align-items: center;
        }

        .figma-hero-typo .avatar-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #ffffff;
          box-shadow: 0 3px 10px rgba(22, 17, 42, 0.12);
          background-repeat: no-repeat;
          background-size: 335% auto;
          background-color: #f3efff;
          image-rendering: -webkit-optimize-contrast;
          filter: contrast(1.06) saturate(1.05);
          flex-shrink: 0;
          cursor: pointer;
          position: relative;
          z-index: 1;
          transition:
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.28s ease,
            border-color 0.28s ease;
        }

        .figma-hero-typo .avatar-circle:not(:first-child) {
          margin-left: -14px;
        }

        /* Hover Effect: Pop forward, lift up & purple glow ring */
        .figma-hero-typo .avatar-circle:hover {
          transform: translateY(-3px) scale(1.12);
          z-index: 10;
          border-color: #6b46f6;
          box-shadow: 0 8px 20px rgba(107, 70, 246, 0.32);
        }

        /* Exact centered positions hiding adjacent circle borders */
        .figma-hero-typo .avatar-1 {
          background-position: 11% 50%;
        }

        .figma-hero-typo .avatar-2 {
          background-position: 50% 50%;
        }

        .figma-hero-typo .avatar-3 {
          background-position: 89% 50%;
        }

        /* Trust Avatars Text */
        .figma-hero-typo .trust-text {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          line-height: 1.4;
          color: #2d2547;
          letter-spacing: -0.01em;
          margin: 0;
        }

        /* Responsive Fine-Tuning */
        @media (max-width: 1024px) {
          .figma-hero-typo .hero-content h1 {
            font-size: clamp(32px, 5vw, 44px) !important;
          }
        }

        @media (max-width: 640px) {
          .figma-hero-typo .hero-content h1 {
            font-size: 32px !important;
            line-height: 1.16 !important;
            letter-spacing: -0.025em !important;
          }
          .figma-hero-typo .hero-desc {
            font-size: 14.5px !important;
            line-height: 1.6 !important;
          }
          .figma-hero-typo .avatar-circle {
            width: 36px;
            height: 36px;
          }
        }
      `}</style>

      <div className="container">
        {/* Navigation Bar */}
        <nav className="navbar">
          <a
            href="#hero"
            className="logo"
            style={{ textDecoration: "none" }}
            onClick={(e) => handleNavClick(e, ["#hero", ".hero-wrapper"])}
          >
            <img src={logoIcon} alt="HandyMan Logo" className="logo-icon-img" />
            <span>
              Handy<span className="logo-man">Man</span>
            </span>
          </a>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, ["#services", ".services-section"])}
              >
                Services <span className="chevron">▾</span>
              </a>
            </li>
            <li>
              <a
                href="#how-it-works"
                onClick={(e) => handleNavClick(e, ["#how", "#how-it-works", ".how-section"])}
              >
                How it works
              </a>
            </li>
            <li>
              <a
                href="#pros"
                onClick={(e) => handleNavClick(e, ["#pros", ".pros-section"])}
              >
                Pros
              </a>
            </li>
            <li>
              <a
                href="#trust"
                onClick={(e) => handleNavClick(e, ["#trust", ".trust-section"])}
              >
                Trust
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <a href="#login" className="login-link">
              Log in
            </a>
            <button
              className="btn-primary btn-anim"
              onClick={(e) => handleNavClick(e, ["#pros", ".pros-section"])}
            >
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              Find a pro
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {/* Hero Main Content */}
        <div className="hero-grid">
          <div className="hero-content anim-fade-up">
            <span className="badge-pill">
              <span className="dot"></span> Post a job — pros reply with their prices
            </span>

            <h1>
              Find a local handyman
              <br />
              in the <span className="highlight-purple">UAE</span> or{" "}
              <span className="highlight-underline-wrap">
                <span className="highlight-purple">USA</span>
                <img
                  src={accentUnderline}
                  alt=""
                  className="accent-underline-img"
                />
              </span>
            </h1>

            <p className="hero-desc">
              Plumbers, electricians, cleaners, furniture assembly and handymen by the hour.
              Describe the job once, compare offers with prices, and pay only for work you have confirmed.
            </p>

            {/* Search Bar */}
            <div className="search-bar">
              <div className="search-input-group">
                <svg
                  className="input-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6b46f6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
                <input type="text" placeholder="What service do you need?" />
              </div>

              <div className="search-divider" />

              <div className="search-input-group">
                <svg
                  className="input-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6b46f6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input type="text" placeholder="Your city" />
              </div>

              <button className="btn-primary search-btn btn-anim">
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
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                Search
              </button>
            </div>

            {/* Popular Tags with New Icons */}
            <div className="popular-tags">
              <span className="popular-label">Popular:</span>
              <span className="tag">
                <img src={tapIcon} alt="" className="tag-icon" /> Fix a leak
              </span>
              <span className="tag">
                <img src={chandelierIcon} alt="" className="tag-icon" /> Hang a chandelier
              </span>
              <span className="tag">
                <img src={broomIcon} alt="" className="tag-icon" /> Apartment cleaning
              </span>
              <span className="tag">
                <img src={wardrobeIcon} alt="" className="tag-icon" /> Assemble a wardrobe
              </span>
            </div>

            {/* Trust Avatars — 3 Separate Circular Portraits with Hover Effects */}
            <div className="trust-avatars">
              <div className="avatar-stack" aria-label="Trusted customers">
                <div
                  className="avatar-circle avatar-1"
                  style={{ backgroundImage: `url(${customerPortraits})` }}
                />
                <div
                  className="avatar-circle avatar-2"
                  style={{ backgroundImage: `url(${customerPortraits})` }}
                />
                <div
                  className="avatar-circle avatar-3"
                  style={{ backgroundImage: `url(${customerPortraits})` }}
                />
              </div>
              <p className="trust-text">
                Trusted by thousands across
                <br />
                the UAE & USA
              </p>
            </div>
          </div>

          {/* Right Side Handyman Visual */}
          <div className="hero-visual anim-fade-up">
            <div className="hero-img-container">
              <img
                src={handymanImg}
                alt="Local Handyman"
                className="main-person"
              />

              {/* Floating Tile Images */}
              <img
                src={tapTile}
                alt="Plumbing"
                className="float-tile tile-tap anim-float"
              />
              <img
                src={boltTile}
                alt="Electrical"
                className="float-tile tile-bolt anim-float-delayed"
              />
              <img
                src={wrenchTile}
                alt="Repairs"
                className="float-tile tile-wrench anim-float"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}