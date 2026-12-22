import React, { useState, useEffect, useRef } from "react";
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

const servicesDropdownItems = [
  { name: "Plumbing", desc: "Leaks, sinks & pipes", icon: tapIcon },
  { name: "Electrical", desc: "Lighting, outlets & wiring", icon: chandelierIcon },
  { name: "Cleaning", desc: "Deep & apartment cleaning", icon: broomIcon },
  { name: "Furniture", desc: "Assembly & installation", icon: wardrobeIcon },
];

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  // Close mobile menu when resizing back to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close Services dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
          overflow-x: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .figma-hero-typo *,
        .figma-hero-typo *::before,
        .figma-hero-typo *::after {
          box-sizing: border-box;
        }

        .figma-hero-typo .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* Navbar Container */
        .figma-hero-typo .navbar {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          background: rgba(245, 240, 255, 1) !important;
          border: 1px solid rgba(107, 70, 246, 0.12) !important;
          box-shadow: 0 8px 24px rgba(107, 70, 246, 0.06) !important;
          border-radius: 18px;
          padding: 12px 20px;
          z-index: 100;
        }

        /* Navbar Logo — Handy (dark) + Man (purple) */
        .figma-hero-typo .logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .figma-hero-typo .logo-icon-img {
          width: 36px;
          height: 36px;
          object-fit: contain;
          display: block;
        }

        .figma-hero-typo .logo span {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 20px;
          letter-spacing: -0.03em;
          color: #1d1636;
          line-height: 1;
        }

        .figma-hero-typo .logo .logo-man {
          color: #6b46f6;
        }

        /* Desktop Nav Links */
        .figma-hero-typo .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .figma-hero-typo .nav-links a {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14.5px;
          letter-spacing: -0.01em;
          color: #423b5c !important;
          text-decoration: none;
          transition: color 0.2s ease;
          white-space: nowrap;
        }

        .figma-hero-typo .nav-links a:hover {
          color: #6b46f6 !important;
        }

        /* Services Dropdown */
        .figma-hero-typo .nav-dropdown {
          position: relative;
        }

        .figma-hero-typo .nav-dropdown-trigger {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
        }

        .figma-hero-typo .nav-dropdown .chevron {
          display: inline-block;
          transition: transform 0.2s ease;
          font-size: 12px;
        }

        .figma-hero-typo .nav-dropdown.open .chevron {
          transform: rotate(180deg);
        }

        .figma-hero-typo .services-dropdown-menu {
          display: none;
          position: absolute;
          top: calc(100% + 14px);
          left: 50%;
          transform: translateX(-50%);
          min-width: 260px;
          background: #ffffff;
          border: 1px solid rgba(107, 70, 246, 0.14);
          border-radius: 16px;
          padding: 8px;
          box-shadow: 0 18px 40px rgba(22, 17, 42, 0.12);
          z-index: 1000;
        }

        /* Hover bridge so menu doesn't flicker when moving cursor down */
        .figma-hero-typo .services-dropdown-menu::before {
          content: "";
          position: absolute;
          top: -16px;
          left: 0;
          right: 0;
          height: 16px;
        }

        .figma-hero-typo .nav-dropdown.open .services-dropdown-menu {
          display: flex;
          flex-direction: column;
          gap: 2px;
          animation: heroMenuDrop 0.18s ease;
        }

        .figma-hero-typo .services-dropdown-item {
          display: flex !important;
          align-items: center;
          gap: 12px;
          padding: 10px 12px !important;
          border-radius: 12px;
          text-decoration: none;
          transition: background 0.18s ease;
        }

        .figma-hero-typo .services-dropdown-item:hover {
          background: #f5f0ff;
        }

        .figma-hero-typo .dropdown-item-icon-wrap {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #f5f0ff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .figma-hero-typo .dropdown-item-icon {
          width: 18px;
          height: 18px;
          object-fit: contain;
        }

        .figma-hero-typo .dropdown-item-text {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .figma-hero-typo .dropdown-item-text strong {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          color: #16112a;
          line-height: 1.2;
        }

        .figma-hero-typo .dropdown-item-text small {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 400;
          color: #6b6485;
          line-height: 1.2;
        }

        /* Desktop Actions */
        .figma-hero-typo .nav-actions {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-shrink: 0;
        }

        .figma-hero-typo .login-link {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14.5px;
          color: #423b5c !important;
          text-decoration: none;
          transition: color 0.2s ease;
          white-space: nowrap;
        }

        .figma-hero-typo .login-link:hover {
          color: #6b46f6 !important;
        }

        /* Mobile actions inside dropdown (hidden on desktop) */
        .figma-hero-typo .mobile-nav-actions {
          display: none;
        }

        /* Mobile Hamburger Toggle Button */
        .figma-hero-typo .mobile-menu-btn {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid rgba(107, 70, 246, 0.16);
          background: #ffffff;
          color: #1d1636;
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .figma-hero-typo .mobile-menu-btn:hover {
          background: #f3efff;
          border-color: #6b46f6;
          color: #6b46f6;
        }

        /* Hero Grid */
        .figma-hero-typo .hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          align-items: center;
          gap: 40px;
          padding-top: 44px;
          padding-bottom: 48px;
        }

        .figma-hero-typo .hero-content {
          min-width: 0;
        }

        /* Top badge pill */
        .figma-hero-typo .badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 999px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #5b3df5;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
          max-width: 100%;
        }

        .figma-hero-typo .badge-pill .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #6b46f6;
          flex-shrink: 0;
        }

        /* Main Hero Heading */
        .figma-hero-typo .hero-content h1 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(30px, 4.4vw, 56px) !important;
          line-height: 1.14 !important;
          letter-spacing: -0.035em !important;
          color: #16112a !important;
          margin-top: 20px;
          margin-bottom: 20px;
          word-wrap: break-word;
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
          left: -2%;
          bottom: -10px;
          width: 112%;
          max-width: none;
          height: auto;
          pointer-events: none;
        }

        /* Hero Description */
        .figma-hero-typo .hero-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14px, 1.15vw, 16.5px) !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 510px;
          margin: 0 0 28px 0;
        }

        /* Search Bar */
        .figma-hero-typo .search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid #e6ddff;
          border-radius: 16px;
          padding: 8px 8px 8px 16px;
          box-shadow: 0 12px 30px rgba(107, 70, 246, 0.08);
          width: 100%;
          max-width: 580px;
          margin-bottom: 20px;
        }

        .figma-hero-typo .search-input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 0;
        }

        .figma-hero-typo .search-input-group .input-icon {
          flex-shrink: 0;
        }

        .figma-hero-typo .search-input-group input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          color: #16112a;
        }

        .figma-hero-typo .search-input-group input::placeholder {
          color: #7c7594;
          font-weight: 400;
        }

        .figma-hero-typo .search-divider {
          width: 1px;
          height: 26px;
          background: #e6ddff;
          flex-shrink: 0;
        }

        .figma-hero-typo .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-weight: 700;
          font-size: 14.5px;
          letter-spacing: -0.01em;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* Popular Tags */
        .figma-hero-typo .popular-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 26px;
        }

        .figma-hero-typo .popular-label {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #5e5678;
          margin-right: 4px;
        }

        .figma-hero-typo .tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #261e42;
          letter-spacing: -0.01em;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #e6ddff;
          border-radius: 999px;
          padding: 6px 12px;
        }

        .figma-hero-typo .tag-icon {
          width: 15px;
          height: 15px;
          object-fit: contain;
          flex-shrink: 0;
        }

        /* 3 Separate Trust Avatars */
        .figma-hero-typo .trust-avatars {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .figma-hero-typo .avatar-stack {
          display: flex;
          align-items: center;
          flex-shrink: 0;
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

        .figma-hero-typo .avatar-circle:hover {
          transform: translateY(-3px) scale(1.12);
          z-index: 10;
          border-color: #6b46f6;
          box-shadow: 0 8px 20px rgba(107, 70, 246, 0.32);
        }

        .figma-hero-typo .avatar-1 { background-position: 11% 50%; }
        .figma-hero-typo .avatar-2 { background-position: 50% 50%; }
        .figma-hero-typo .avatar-3 { background-position: 89% 50%; }

        .figma-hero-typo .trust-text {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          line-height: 1.4;
          color: #2d2547;
          letter-spacing: -0.01em;
          margin: 0;
        }

        /* Hero Visual */
        .figma-hero-typo .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 0;
        }

        .figma-hero-typo .hero-img-container {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
        }

        .figma-hero-typo .main-person {
          width: 100%;
          height: auto;
          display: block;
        }

        .figma-hero-typo .float-tile {
          position: absolute;
          height: auto;
          pointer-events: none;
        }

        /* Tablet (<= 1024px) */
        @media (max-width: 1024px) {
          .figma-hero-typo .hero-grid {
            gap: 28px;
          }
          .figma-hero-typo .hero-content h1 {
            font-size: clamp(32px, 4.6vw, 44px) !important;
          }
        }

        /* Mobile & Small Tablet Navbar Toggle (<= 900px) */
        @media (max-width: 900px) {
          .figma-hero-typo .navbar {
            flex-wrap: wrap;
            padding: 12px 16px;
          }

          .figma-hero-typo .nav-actions {
            display: none !important;
          }

          .figma-hero-typo .mobile-menu-btn {
            display: inline-flex;
          }

          .figma-hero-typo .nav-links {
            display: none;
            position: absolute;
            top: calc(100% + 10px);
            left: 0;
            right: 0;
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 4px;
            background: #ffffff;
            border: 1px solid rgba(107, 70, 246, 0.14);
            border-radius: 16px;
            padding: 14px;
            box-shadow: 0 18px 40px rgba(22, 17, 42, 0.12);
            z-index: 999;
          }

          .figma-hero-typo .nav-links.active {
            display: flex;
            animation: heroMenuDrop 0.22s ease;
          }

          .figma-hero-typo .nav-links li {
            width: 100%;
          }

          .figma-hero-typo .nav-links a {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            padding: 11px 12px;
            border-radius: 10px;
            font-size: 15px;
          }

          .figma-hero-typo .nav-links a:hover {
            background: #f5f0ff;
          }

          /* Mobile inline Services submenu */
          .figma-hero-typo .services-dropdown-menu {
            position: static;
            transform: none;
            min-width: 100%;
            box-shadow: none;
            border: none;
            border-left: 2px solid #e6ddff;
            border-radius: 0;
            padding: 4px 0 6px 10px;
            margin: 2px 0 6px 10px;
            background: transparent;
          }

          .figma-hero-typo .services-dropdown-menu::before {
            display: none;
          }

          .figma-hero-typo .services-dropdown-item {
            justify-content: flex-start !important;
            padding: 8px 10px !important;
          }

          .figma-hero-typo .mobile-nav-actions {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 8px;
            padding-top: 12px;
            border-top: 1px solid #ede6ff;
          }

          .figma-hero-typo .mobile-nav-actions .login-link {
            text-align: center;
            padding: 10px;
            border-radius: 10px;
            border: 1px solid #e6ddff;
            background: #faf8ff;
          }

          .figma-hero-typo .mobile-nav-actions .btn-primary {
            width: 100%;
            padding: 12px 16px;
          }

          .figma-hero-typo .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 32px;
            padding-bottom: 40px;
          }

          .figma-hero-typo .hero-desc {
            margin-left: auto;
            margin-right: auto;
          }

          .figma-hero-typo .search-bar {
            margin-left: auto;
            margin-right: auto;
          }

          .figma-hero-typo .popular-tags,
          .figma-hero-typo .trust-avatars {
            justify-content: center;
          }

          .figma-hero-typo .hero-img-container {
            max-width: 360px;
          }
        }

        /* Phones (<= 640px, including 320px) */
        @media (max-width: 640px) {
          .figma-hero-typo .container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .figma-hero-typo .logo-icon-img {
            width: 32px;
            height: 32px;
          }

          .figma-hero-typo .logo span {
            font-size: 18px;
          }

          .figma-hero-typo .badge-pill {
            font-size: 11.5px;
            padding: 6px 12px;
            line-height: 1.3;
          }

          .figma-hero-typo .hero-content h1 {
            font-size: clamp(26px, 8.2vw, 32px) !important;
            line-height: 1.18 !important;
            letter-spacing: -0.025em !important;
            margin-top: 16px;
            margin-bottom: 14px;
          }

          .figma-hero-typo .accent-underline-img {
            bottom: -7px;
          }

          .figma-hero-typo .hero-desc {
            font-size: 14px !important;
            line-height: 1.6 !important;
            margin-bottom: 22px;
          }

          /* Stack search bar vertically on small phones */
          .figma-hero-typo .search-bar {
            flex-direction: column;
            align-items: stretch;
            padding: 12px;
            gap: 10px;
          }

          .figma-hero-typo .search-input-group {
            padding: 6px 4px;
          }

          .figma-hero-typo .search-divider {
            width: 100%;
            height: 1px;
          }

          .figma-hero-typo .search-btn {
            width: 100%;
            padding: 12px 16px;
          }

          .figma-hero-typo .tag {
            font-size: 12px;
            padding: 5px 10px;
          }

          .figma-hero-typo .trust-avatars {
            flex-direction: column;
            gap: 10px;
          }

          .figma-hero-typo .avatar-circle {
            width: 36px;
            height: 36px;
          }

          .figma-hero-typo .trust-text {
            font-size: 12.5px;
          }

          .figma-hero-typo .hero-img-container {
            max-width: 280px;
          }

          .figma-hero-typo .float-tile {
            max-width: 52px;
          }
        }

        @keyframes heroMenuDrop {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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
            <li
              ref={dropdownRef}
              className={`nav-dropdown ${servicesOpen ? "open" : ""}`}
              onMouseEnter={() => {
                if (window.innerWidth > 900) setServicesOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 900) setServicesOpen(false);
              }}
            >
              <a
                href="#services"
                className="nav-dropdown-trigger"
                aria-expanded={servicesOpen}
                onClick={(e) => {
                  e.preventDefault();
                  setServicesOpen((prev) => !prev);
                }}
              >
                Services <span className="chevron">▾</span>
              </a>

              <div className="services-dropdown-menu" role="menu">
                {servicesDropdownItems.map((item) => (
                  <a
                    key={item.name}
                    href="#services"
                    className="services-dropdown-item"
                    role="menuitem"
                    onClick={(e) =>
                      handleNavClick(e, ["#services", ".services-section"])
                    }
                  >
                    <span className="dropdown-item-icon-wrap">
                      <img src={item.icon} alt="" className="dropdown-item-icon" />
                    </span>
                    <span className="dropdown-item-text">
                      <strong>{item.name}</strong>
                      <small>{item.desc}</small>
                    </span>
                  </a>
                ))}
              </div>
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

            {/* Mobile Dropdown Actions */}
            <li className="mobile-nav-actions">
              <a href="#login" className="login-link" onClick={closeMenu}>
                Log in
              </a>
              <button
                type="button"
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
            </li>
          </ul>

          <div className="nav-actions">
            <a href="#login" className="login-link">
              Log in
            </a>
            <button
              type="button"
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
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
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

              <button type="button" className="btn-primary search-btn btn-anim">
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