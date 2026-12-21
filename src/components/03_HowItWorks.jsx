import React from 'react';

// Exact file names from src/assets/
import describeTaskImg from '../assets/Describe the task — editable vector (1).png';
import chooseProImg from '../assets/Choose a pro — editable vector.png';
import donePaidImg from '../assets/Done & paid — editable vector.png';
import phoneMockupImg from '../assets/New job phone.png';
import vectorLeftBg from '../assets/Vector 3.png';
import vectorRightBg from '../assets/Vector 4 (1).png';
import accentUnderline2 from '../assets/Accent underline (2).png';

const steps = [
  {
    num: '1',
    img: describeTaskImg,
    title: 'Describe the task',
    desc: 'Pick a service and your city. Tell us what needs doing — it takes a minute.',
  },
  {
    num: '2',
    img: chooseProImg,
    title: 'Choose a pro',
    desc: 'Compare offers, prices and reviews. Every pro has an open profile — look at their work before you choose.',
  },
  {
    num: '3',
    img: donePaidImg,
    title: 'Done & paid',
    desc: 'The pro arrives and does the work. You confirm the work and leave a review.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="how-section figma-how-typo">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        .figma-how-typo {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .figma-how-typo .section-header {
          text-align: center;
          margin-bottom: 48px;
        }

        /* How It Works Badge */
        .figma-how-typo .how-badge {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #5b3df5;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid #e6ddff;
          box-shadow: 0 4px 14px rgba(107, 70, 246, 0.08);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 16px;
          border-radius: 999px;
        }

        /* Main Section Heading */
        .figma-how-typo .section-header h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: clamp(28px, 3.2vw, 42px) !important;
          line-height: 1.18 !important;
          letter-spacing: -0.03em !important;
          color: #16112a !important;
          margin-top: 18px;
          margin-bottom: 14px;
        }

        .figma-how-typo .highlight-purple {
          color: #6b46f6 !important;
        }

        .figma-how-typo .highlight-underline-wrap {
          position: relative;
          display: inline-block;
        }

        .figma-how-typo .how-underline-img {
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 100%;
          height: auto;
          pointer-events: none;
        }

        /* Subtitle */
        .figma-how-typo .section-subtitle {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: clamp(14.5px, 1.1vw, 16px) !important;
          line-height: 1.6 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          max-width: 560px;
          margin: 0 auto;
        }

        /* Step Number Badge */
        .figma-how-typo .step-number {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 800 !important;
          font-size: 14px !important;
          letter-spacing: -0.01em;
        }

        /* Step Card Titles */
        .figma-how-typo .step-card h3 {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: 17px !important;
          line-height: 1.3 !important;
          letter-spacing: -0.02em !important;
          color: #16112a !important;
          margin-top: 14px;
          margin-bottom: 8px;
        }

        /* Step Card Descriptions */
        .figma-how-typo .step-card p {
          font-family: 'Inter', sans-serif !important;
          font-weight: 400;
          font-size: 13.5px !important;
          line-height: 1.55 !important;
          letter-spacing: -0.005em;
          color: #5a5373 !important;
          margin: 0;
        }

        /* Arrow Between Cards */
        .figma-how-typo .step-arrow {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          color: #6b46f6;
        }

        @media (max-width: 640px) {
          .figma-how-typo .section-header h2 {
            font-size: 28px !important;
            letter-spacing: -0.025em !important;
          }
          .figma-how-typo .section-subtitle {
            font-size: 14.5px !important;
          }
          .figma-how-typo .step-card h3 {
            font-size: 16px !important;
          }
          .figma-how-typo .step-card p {
            font-size: 13.5px !important;
          }
        }
      `}</style>

      {/* Decorative Background Waves */}
      <img src={vectorLeftBg} alt="" className="how-wave wave-bottom-left" />
      <img src={vectorRightBg} alt="" className="how-wave wave-top-right" />

      <div className="container how-container">
        <div className="section-header">
          <span className="badge-pill how-badge">
            <span className="badge-play-icon">▷</span> How It Works
          </span>
          <h2>
            Get Things Done in{' '}
            <span className="highlight-underline-wrap">
              <span className="highlight-purple">3 Simple Steps</span>
              <img
                src={accentUnderline2}
                alt=""
                className="how-underline-img"
              />
            </span>
          </h2>
          <p className="section-subtitle">
            Post your job, choose the right pro, and get it done — it&apos;s that easy.
          </p>
        </div>

        <div className="steps-layout">
          <div className="steps-cards-group">
            {steps.map((step, index) => (
              <React.Fragment key={step.num}>
                <div className="step-card hover-lift">
                  <div className="step-number">{step.num}</div>
                  <div className="step-img-wrap">
                    <img
                      src={step.img}
                      alt={step.title}
                      className="step-illustration"
                    />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>

                {/* Arrow between cards */}
                {index < steps.length - 1 && (
                  <div className="step-arrow" aria-hidden="true">
                    →
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Right Side Phone Mockup Image */}
          <div className="phone-mockup-wrap anim-float">
            <img
              src={phoneMockupImg}
              alt="New Job App Preview"
              className="phone-mockup-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}