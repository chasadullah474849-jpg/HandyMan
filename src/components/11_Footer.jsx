import React, { useEffect, useState } from 'react';

// Uploaded Assets for Footer Section
import logoIcon from '../assets/image 12.png';
import instagramIcon from '../assets/Instagram link.png';
import xIcon from '../assets/X link.png';
import facebookIcon from '../assets/Facebook link.png';
import youtubeIcon from '../assets/YouTube link.png';
import tiktokIcon from '../assets/TikTok link.png';
import codesincLogo from '../assets/image 13 (2).png';

const servicesLinks = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Furniture',
  'By the hour',
  'Repair',
  'Moving & Loading',
  'Mobile Car Detailing',
  'AC Service',
  'Painting',
  'Appliance Repair',
];

const companyLinks = [
  'About Us',
  'Work With Us',
  'Guides',
  'Prices',
  'Service Guides',
  'Trust',
  'Feedback',
  'Contacts',
];

const socialLinks = [
  { name: 'Instagram', icon: instagramIcon, href: '#instagram' },
  { name: 'X', icon: xIcon, href: '#x' },
  { name: 'Facebook', icon: facebookIcon, href: '#facebook' },
  { name: 'YouTube', icon: youtubeIcon, href: '#youtube' },
  { name: 'TikTok', icon: tiktokIcon, href: '#tiktok' },
];

export default function Footer() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('site_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  // Load Google Translate script once (runs invisibly behind our custom dropdown)
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,ar',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Keep layout LTR locked so images, underlines & grids never shift on Arabic switch
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', 'ltr');
    try {
      localStorage.setItem('site_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Trigger full-page translation via Google Translate cookie + select element
  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);

    const cookieVal = newLang === 'en' ? '/en/en' : `/en/${newLang}`;
    document.cookie = `googtrans=${cookieVal}; path=/;`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname};`;

    const gtSelect = document.querySelector('.goog-te-combo');
    if (gtSelect) {
      gtSelect.value = newLang;
      gtSelect.dispatchEvent(new Event('change'));
    } else if (newLang !== 'en') {
      window.location.reload();
    }
  };

  return (
    <footer className="footer-section figma-footer-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        /* Hide Google Translate default top banner, floating logo & tooltips completely */
        .goog-te-banner-frame.skiptranslate,
        .goog-te-gadget-icon,
        .goog-te-gadget-simple,
        #goog-gt-tt,
        .goog-tooltip,
        .goog-tooltip:hover,
        .VIpgJd-ZVi9od-ORHb-OEVmcd,
        .VIpgJd-ZVi9od-aZ2wEe-wOHMyf,
        .VIpgJd-ZVi9od-aZ2wEe-OiiCO {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
        body {
          top: 0 !important;
          position: static !important;
        }
        #google_translate_element {
          display: none !important;
        }

        /* Original curved purple underline */
        .highlight-underline-wrap {
          position: relative !important;
          display: inline-block !important;
          z-index: 1 !important;
        }

        .accent-underline-img,
        .app-underline-img {
          position: absolute !important;
          left: -2% !important;
          right: auto !important;
          bottom: -14px !important;
          width: 112% !important;
          max-width: none !important;
          height: auto !important;
          object-fit: contain !important;
          margin: 0 !important;
          pointer-events: none !important;
          user-select: none !important;
          z-index: -1 !important;
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        html[lang="ar"] .accent-underline-img,
        html[lang="ar"] .app-underline-img,
        html.translated-rtl .accent-underline-img,
        html.translated-rtl .app-underline-img {
          bottom: -16px !important;
          width: 100% !important;
          left: 0 !important;
          height: auto !important;
          object-fit: contain !important;
        }

        html[lang="ar"] .hero-title,
        html[lang="ar"] h1 {
          line-height: 1.45 !important;
        }

        html[lang="ar"] h2,
        html.translated-rtl h2 {
          font-size: clamp(20px, 2vw, 26px) !important;
          line-height: 1.45 !important;
        }

        html[lang="ar"] h2 .highlight-underline-wrap,
        html.translated-rtl h2 .highlight-underline-wrap {
          display: inline-block !important;
          white-space: nowrap !important;
          font-size: clamp(19px, 1.9vw, 24px) !important;
          margin-top: 2px !important;
        }

        font {
          vertical-align: baseline !important;
          background: transparent !important;
          box-shadow: none !important;
        }

        img,
        .ba-split-container,
        .gallery-wave-top,
        .gallery-wave-bottom,
        .avatar-stack {
          direction: ltr !important;
        }

        .figma-footer-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #f5f2ff;
          width: 100%;
          overflow-x: hidden;
          box-sizing: border-box;
          padding: 56px 0 32px;
        }

        .figma-footer-typo *,
        .figma-footer-typo *::before,
        .figma-footer-typo *::after {
          box-sizing: border-box;
        }

        .figma-footer-typo .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* 4-Column Desktop Footer Grid */
        .figma-footer-typo .footer-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr) minmax(0, 0.8fr) minmax(0, 1.25fr);
          gap: 32px;
          align-items: start;
          padding-bottom: 40px;
          border-bottom: 1px solid #e4dcfa;
        }

        .figma-footer-typo .footer-brand {
          min-width: 0;
        }

        .figma-footer-typo .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .figma-footer-typo .footer-logo-img {
          width: 34px;
          height: 34px;
          object-fit: contain;
          border-radius: 10px;
          display: block;
        }

        .figma-footer-typo .footer-logo span {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: 21px !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
        }

        .figma-footer-typo .footer-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 14px !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0 0 20px;
          max-width: 320px;
        }

        /* Store Buttons: ALWAYS Straight Side-by-Side */
        .figma-footer-typo .footer-store-btns {
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: nowrap !important;
          align-items: stretch !important;
          gap: 10px;
        }

        .figma-footer-typo .footer-store-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #1d1438;
          color: #ffffff;
          border: none;
          border-radius: 12px;
          padding: 9px 14px;
          cursor: pointer;
          text-align: left;
          flex-shrink: 0;
          white-space: nowrap;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .figma-footer-typo .footer-store-btn:hover {
          transform: translateY(-1px);
          opacity: 0.94;
        }

        .figma-footer-typo .footer-store-text small {
          font-family: 'Inter', sans-serif !important;
          font-size: 10px !important;
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: 0.01em;
          color: rgba(255, 255, 255, 0.82);
          display: block;
          white-space: nowrap;
        }

        .figma-footer-typo .footer-store-text strong {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 700 !important;
          letter-spacing: -0.015em;
          line-height: 1.2;
          color: #ffffff;
          display: block;
          white-space: nowrap;
        }

        /* Columns */
        .figma-footer-typo .footer-col {
          min-width: 0;
        }

        .figma-footer-typo .footer-col-bordered {
          border-left: 1px solid #e4dcfa;
          padding-left: 28px;
        }

        .figma-footer-typo .footer-col h4 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.02em !important;
          color: #16112a !important;
          margin: 0 0 14px;
        }

        .figma-footer-typo .footer-col ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .figma-footer-typo .footer-col ul li a {
          font-family: 'Inter', sans-serif !important;
          font-weight: 500 !important;
          font-size: 14px !important;
          line-height: 1.45 !important;
          letter-spacing: -0.005em;
          color: #4f4868 !important;
          text-decoration: none;
          transition: color 0.2s ease;
          display: inline-block;
        }

        .figma-footer-typo .footer-col ul li a:hover {
          color: #6b46f6 !important;
        }

        /* Newsletter */
        .figma-footer-typo .newsletter-text {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 14px !important;
          line-height: 1.55 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0 0 16px;
        }

        .figma-footer-typo .newsletter-form {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #e4dcfa;
          border-radius: 999px;
          padding: 5px 6px 5px 14px;
          width: 100%;
          max-width: 340px;
        }

        .figma-footer-typo .mail-icon {
          flex-shrink: 0;
        }

        .figma-footer-typo .newsletter-form input {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 500;
          color: #16112a !important;
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          min-width: 0;
        }

        .figma-footer-typo .newsletter-form input::placeholder {
          color: #8f88a8 !important;
          font-weight: 400;
        }

        .figma-footer-typo .newsletter-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: #6b46f6;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .figma-footer-typo .newsletter-btn:hover {
          background: #5b34f1;
          transform: translateX(1px);
        }

        /* Social Icons */
        .figma-footer-typo .social-links {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
          flex-wrap: wrap;
        }

        .figma-footer-typo .social-icon-btn {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }

        .figma-footer-typo .social-icon-btn:hover {
          transform: translateY(-2px);
          opacity: 0.9;
        }

        .figma-footer-typo .social-icon-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          border-radius: 50%;
        }

        /* Middle Bar: Language & Legal */
        .figma-footer-typo .footer-middle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid #e4dcfa;
          flex-wrap: wrap;
        }

        .figma-footer-typo .lang-select {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #e4dcfa;
          border-radius: 999px;
          padding: 7px 14px;
        }

        .figma-footer-typo .lang-select select {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #16112a !important;
          border: none;
          outline: none;
          background: transparent;
          cursor: pointer;
        }

        .figma-footer-typo .legal-links {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .figma-footer-typo .legal-links a {
          font-family: 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 600 !important;
          letter-spacing: -0.005em;
          color: #4f4868 !important;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .figma-footer-typo .legal-links a:hover {
          color: #6b46f6 !important;
        }

        .figma-footer-typo .dot-sep {
          color: #c5bce0;
          font-size: 12px;
        }

        /* Bottom Bar */
        .figma-footer-typo .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding-top: 20px;
          flex-wrap: wrap;
        }

        .figma-footer-typo .copyright {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 13px !important;
          line-height: 1.6 !important;
          color: #6b6485 !important;
          margin: 0;
        }

        .figma-footer-typo .credit-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid #e4dcfa;
          border-radius: 14px;
          padding: 8px 14px;
        }

        .figma-footer-typo .credit-logo-img {
          width: 28px;
          height: 28px;
          object-fit: contain;
          border-radius: 6px;
          display: block;
        }

        .figma-footer-typo .credit-text small {
          font-family: 'Inter', sans-serif !important;
          font-size: 10.5px !important;
          font-weight: 500;
          color: #6b6485 !important;
          display: block;
          line-height: 1.2;
        }

        .figma-footer-typo .credit-text strong {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-size: 13.5px !important;
          font-weight: 800 !important;
          letter-spacing: -0.02em;
          color: #16112a !important;
          display: block;
          line-height: 1.25;
        }

        /* Tablet (641px - 1024px): Brand top, Services & Company side-by-side with center line, Stay in Touch bottom */
        @media (max-width: 1024px) {
          .figma-footer-typo .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 28px 0 !important;
            align-items: stretch !important;
          }

          .figma-footer-typo .footer-brand {
            grid-column: 1 / -1 !important;
            padding-bottom: 24px;
            border-bottom: 1px solid #e4dcfa;
          }

          .figma-footer-typo .footer-desc {
            max-width: 520px;
          }

          .figma-footer-typo .footer-col-services {
            grid-column: 1 / 2 !important;
            border-left: none !important;
            padding-left: 0 !important;
            padding-right: 24px !important;
          }

          .figma-footer-typo .footer-col-company {
            grid-column: 2 / 3 !important;
            border-left: 1px solid #e4dcfa !important;
            padding-left: 24px !important;
            height: 100% !important;
          }

          .figma-footer-typo .footer-col-touch {
            grid-column: 1 / -1 !important;
            border-left: none !important;
            padding-left: 0 !important;
            padding-top: 24px;
            border-top: 1px solid #e4dcfa;
          }

          .figma-footer-typo .newsletter-form {
            max-width: 420px;
          }
        }

        /* Mobile (<= 640px, down to 320px): Tightened spacing with straight side-by-side store buttons */
        @media (max-width: 640px) {
          .figma-footer-typo {
            padding: 36px 0 24px;
          }

          .figma-footer-typo .container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .figma-footer-typo .footer-grid {
            gap: 24px 0 !important;
            padding-bottom: 28px;
          }

          .figma-footer-typo .footer-brand {
            padding-bottom: 18px;
          }

          .figma-footer-typo .footer-desc {
            font-size: 13.5px !important;
            max-width: 100%;
            margin-bottom: 16px;
          }

          .figma-footer-typo .footer-store-btns {
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            gap: 8px;
            width: 100%;
          }

          .figma-footer-typo .footer-store-btn {
            flex: 1 1 0;
            min-width: 0;
            padding: 8px 8px;
            gap: 6px;
          }

          .figma-footer-typo .footer-store-btn svg {
            width: 16px;
            height: 18px;
            flex-shrink: 0;
          }

          .figma-footer-typo .footer-store-text small {
            font-size: 8.5px !important;
          }

          .figma-footer-typo .footer-store-text strong {
            font-size: 11.5px !important;
          }

          .figma-footer-typo .footer-col-services {
            padding-right: 12px !important;
          }

          .figma-footer-typo .footer-col-company {
            padding-left: 16px !important;
          }

          .figma-footer-typo .footer-col h4 {
            font-size: 15px !important;
            margin-bottom: 10px;
          }

          .figma-footer-typo .footer-col ul {
            gap: 7px;
          }

          .figma-footer-typo .footer-col ul li a {
            font-size: 13px !important;
            line-height: 1.35 !important;
            word-break: break-word;
          }

          .figma-footer-typo .footer-col-touch {
            padding-top: 16px;
          }

          .figma-footer-typo .newsletter-form {
            max-width: 100%;
          }

          .figma-footer-typo .footer-middle {
            padding: 16px 0;
          }

          .figma-footer-typo .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            padding-top: 16px;
          }

          .figma-footer-typo .copyright {
            font-size: 12px !important;
          }

          html[lang="ar"] h2 .highlight-underline-wrap,
          html.translated-rtl h2 .highlight-underline-wrap {
            white-space: normal !important;
            font-size: 19px !important;
          }
        }
      `}</style>

      {/* Hidden Google Translate Mount */}
      <div id="google_translate_element" aria-hidden="true" />

      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logoIcon} alt="HandyMan" className="footer-logo-img" />
              <span>HandyMan</span>
            </div>
            <p className="footer-desc">
              A marketplace of home service pros. Describe the job, compare offers with
              prices, and settle up with the pro.
            </p>
            <div className="footer-store-btns">
              <button type="button" className="footer-store-btn">
                <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M3.6 2.4C3.2 2.8 3 3.4 3 4.2v15.6c0 .8.2 1.4.6 1.8l.1.1 8.8-8.8v-.2L3.7 2.3l-.1.1z" fill="#32BBFF" />
                  <path d="M15.4 15.8l-2.9-2.9v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.6 1.8z" fill="#FFCE00" />
                  <path d="M15.5 15.7L12.5 12.7 3.6 21.6c.3.3.9.4 1.5 0l10.4-5.9z" fill="#F04336" />
                  <path d="M15.5 9.8L5.1 3.9c-.6-.4-1.2-.3-1.5 0l8.9 8.9 3-3z" fill="#00E676" />
                </svg>
                <div className="footer-store-text">
                  <small>Get it on</small>
                  <strong>Google Play</strong>
                </div>
              </button>

              <button type="button" className="footer-store-btn">
                <svg width="19" height="22" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
                <div className="footer-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </button>
            </div>
          </div>

          {/* Services Column */}
          <div className="footer-col footer-col-bordered footer-col-services">
            <h4>Services</h4>
            <ul>
              {servicesLinks.map((item, idx) => (
                <li key={idx}>
                  <a href="#services">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-col footer-col-company">
            <h4>Company</h4>
            <ul>
              {companyLinks.map((item, idx) => (
                <li key={idx}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay in Touch Column */}
          <div className="footer-col footer-col-bordered footer-col-touch">
            <h4>Stay in Touch</h4>
            <p className="newsletter-text">
              News, updates and handy tips — once a month, no spam.
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <svg
                className="mail-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8f88a8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <input type="email" placeholder="Your e-mail" required />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>

            <div className="social-links">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.name}
                  className="social-icon-btn"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="social-icon-img"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Bar: Language & Legal */}
        <div className="footer-middle">
          <div className="lang-select">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1d1438"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <select
              value={lang}
              onChange={handleLanguageChange}
              aria-label="Select Language"
              className="notranslate"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </div>

          <div className="legal-links">
            <a href="#privacy">Privacy</a>
            <span className="dot-sep">|</span>
            <a href="#terms">Terms</a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            © 2026 HandyMan. All rights reserved.
            <br />
            HandyMan is operated by Procode FZ-LLC (RAKEZ, Ras Al Khaimah, UAE).
          </p>

          <div className="credit-badge">
            <img
              src={codesincLogo}
              alt="Codesinc"
              className="credit-logo-img"
            />
            <div className="credit-text">
              <small>Designed and hosted by</small>
              <strong>Codesinc.</strong>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}