import React, { useState } from 'react';

// Uploaded Asset for FAQ Section
import faqBubblesImg from '../assets/FAQ conversation bubbles — editable vector.png';

const faqs = [
  {
    q: 'How much does HandyMan cost?',
    a: 'HandyMan is free for clients. You only pay the price agreed with the pro for your job. A small commission (7.7% in the UAE) is charged to the pro after the job is completed.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    q: 'How fast will I get an offer?',
    a: 'Most jobs receive offers from local verified professionals within 15 to 30 minutes of posting.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    q: 'How do you check the pros?',
    a: 'We verify identity, phone numbers, trade experience, and maintain real customer reviews for every profile.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    q: 'Who sets the price?',
    a: 'Pros send their own transparent price offers based on your task description. You choose the offer that fits your budget.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    q: 'What if something goes wrong?',
    a: 'Our dedicated support team is available to step in, resolve disputes, and ensure your satisfaction.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    q: 'Can I take jobs on the website only?',
    a: 'Yes, you can manage jobs on both the website and our mobile apps for iOS and Android.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    ),
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq-section figma-faq-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-faq-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* FAQ Badge */
        .figma-faq-typo .faq-top-badge {
          font-family: 'Inter', sans-serif !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em;
          color: #5b3df5 !important;
          background: #f3efff;
          border: 1px solid #e6ddff;
          display: inline-flex;
          align-items: center;
          padding: 7px 16px;
          border-radius: 999px;
        }

        /* Main Left Heading */
        .figma-faq-typo .faq-left h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
          line-height: 1.15 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 14px;
        }

        .figma-faq-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        /* Left Description */
        .figma-faq-typo .faq-desc {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 15px !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 340px;
        }

        /* Accordion Container */
        .figma-faq-typo .faq-list-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        /* Each FAQ Card — Always visible, never disappears */
        .figma-faq-typo .faq-item {
          display: block !important;
          opacity: 1 !important;
          visibility: visible !important;
          position: relative !important;
          background: #ffffff;
          border: 1px solid #ece7fb;
          border-radius: 16px;
          overflow: hidden;
          transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .figma-faq-typo .faq-item.is-open {
          display: block !important;
          opacity: 1 !important;
          visibility: visible !important;
          height: auto !important;
          background: #f5f2ff !important;
          border-color: #dcd2ff !important;
          box-shadow: 0 8px 24px rgba(107, 70, 246, 0.08);
        }

        /* Question Button Row */
        .figma-faq-typo .faq-question {
          width: 100%;
          display: flex !important;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 22px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
        }

        .figma-faq-typo .faq-q-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .figma-faq-typo .faq-icon-box {
          width: 38px;
          height: 38px;
          min-width: 38px;
          border-radius: 10px;
          background: #f3efff;
          color: #6b46f6;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .figma-faq-typo .faq-item.is-open .faq-icon-box {
          background: #ffffff;
        }

        /* Accordion Question Text */
        .figma-faq-typo .faq-q-text {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 15.5px !important;
          line-height: 1.35 !important;
          letter-spacing: -0.015em !important;
          color: #16112a !important;
        }

        /* Toggle +/- Button */
        .figma-faq-typo .faq-toggle-btn {
          width: 32px;
          height: 32px;
          min-width: 32px;
          border-radius: 999px;
          background: #f3efff;
          color: #6b46f6;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif !important;
          font-weight: 600 !important;
          font-size: 18px !important;
          line-height: 1;
        }

        .figma-faq-typo .faq-item.is-open .faq-toggle-btn {
          background: #ffffff;
        }

        /* Accordion Answer Panel — Slides Down Smoothly */
        .figma-faq-typo .faq-answer {
          display: block !important;
          opacity: 1 !important;
          visibility: visible !important;
          padding: 0 22px 20px 74px;
        }

        .figma-faq-typo .faq-answer p {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 14px !important;
          line-height: 1.65 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0;
        }

        @media (max-width: 640px) {
          .figma-faq-typo .faq-left h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-faq-typo .faq-desc {
            font-size: 14.5px !important;
          }
          .figma-faq-typo .faq-question {
            padding: 16px 18px;
          }
          .figma-faq-typo .faq-q-text {
            font-size: 14.5px !important;
          }
          .figma-faq-typo .faq-answer {
            padding: 0 18px 18px 18px;
          }
          .figma-faq-typo .faq-answer p {
            font-size: 13.5px !important;
          }
        }
      `}</style>

      <div className="container">
        <div className="faq-grid">
          {/* Left Column: Heading, Description & Uploaded Bubble Illustration */}
          <div className="faq-left">
            <span className="badge-pill faq-top-badge">FAQ</span>
            <h2>
              Frequently
              <br />
              <span className="highlight-purple">Asked Questions</span>
            </h2>
            <p className="faq-desc">
              The six things people ask before their first job on HandyMan.
            </p>
            <div className="faq-img-wrap">
              <img
                src={faqBubblesImg}
                alt="FAQ conversation bubbles"
                className="faq-bubbles-img anim-float"
              />
            </div>
          </div>

          {/* Right Column: Accordion List inside Soft Container */}
          <div className="faq-list-card">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <div className="faq-q-left">
                      <span className="faq-icon-box">{item.icon}</span>
                      <span className="faq-q-text">{item.q}</span>
                    </div>
                    <span className="faq-toggle-btn">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}