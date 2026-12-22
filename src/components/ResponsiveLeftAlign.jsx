import React from 'react';

export default function ResponsiveLeftAlign() {
  return (
    <style>{`
      /* Tablet & Mobile only (<= 1024px) — Desktop remains completely untouched */
      @media (max-width: 1024px) {
        /* 1. Force all sections, headers, and content wrappers to left-align */
        section,
        section > .container,
        .section-header,
        .hero-content,
        .hero-grid,
        .services-section,
        .how-section,
        .pros-section,
        .gallery-section,
        .locations-section,
        .location-content,
        .trust-section,
        .app-promo-section,
        .app-promo-content,
        .app-promo-left,
        .app-promo-text,
        .faq-section,
        .faq-header,
        .faq-left,
        .become-pro-section,
        .become-pro-content,
        .become-pro-card,
        .cta-content {
          text-align: left !important;
          align-items: flex-start !important;
        }

        /* 2. All headings, subtitles, paragraphs & descriptions strictly left-aligned */
        section h1,
        section h2,
        section h3,
        section h4,
        section p,
        .section-header h1,
        .section-header h2,
        .section-header h3,
        .section-header h4,
        .section-header p,
        .section-subtitle,
        .hero-content h1,
        .hero-desc,
        .trust-text,
        .trust-avatars p,
        .app-promo-content h2,
        .app-promo-content p,
        .faq-header h2,
        .faq-header p,
        .become-pro-content h2,
        .become-pro-content p,
        .location-content h2,
        .location-content p {
          text-align: left !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        /* 3. All top badge pills ("Get the HandyMan App", "FAQ", "Join Our Pro Community", "Where We Work", etc.) */
        .badge-pill,
        .section-header .badge-pill,
        .section-header .pros-top-badge,
        .section-header .gallery-top-badge,
        .hero-content .badge-pill,
        [class*="badge"],
        [class*="-pill"] {
          align-self: flex-start !important;
          margin-left: 0 !important;
          margin-right: auto !important;
        }

        /* Keep inline status badges inside cards neat */
        .pro-badge,
        .gallery-tag,
        .gallery-count {
          margin-right: 0 !important;
        }

        /* 4. Trust Avatars (3 circles + "Trusted by thousands...") left-aligned */
        .trust-avatars {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          justify-content: flex-start !important;
          text-align: left !important;
          width: 100% !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          padding-left: 0 !important;
        }

        .avatar-stack {
          display: flex !important;
          justify-content: flex-start !important;
          align-items: center !important;
          margin-left: 0 !important;
          margin-right: auto !important;
          padding-left: 0 !important;
        }

        /* 5. App Promo features list & Store Buttons left-aligned */
        .app-features,
        .app-buttons,
        .store-buttons,
        .become-pro-buttons,
        .cta-buttons,
        .pro-benefits {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          justify-content: flex-start !important;
          text-align: left !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        /* 6. Popular tags, Search bar, and Filter tabs left-aligned */
        .popular-tags,
        .filter-tabs {
          justify-content: flex-start !important;
          align-items: flex-start !important;
          width: 100% !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        .search-bar {
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        /* 7. Center-aligned helper classes overridden on tablet/mobile only */
        .center-btn,
        .text-center {
          text-align: left !important;
        }
      }
    `}</style>
  );
}