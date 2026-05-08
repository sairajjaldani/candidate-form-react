import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const stats = [
  { num: '1,200+', label: 'Candidates placed' },
  { num: '98%',    label: 'Response rate' },
  { num: '24h',    label: 'Avg callback time' },
  { num: '500+',   label: 'Active openings' },
];

const steps = [
  { icon: '📋', title: 'Fill your details', desc: 'Share your professional background in under 2 minutes.' },
  { icon: '🔍', title: 'We review your profile', desc: 'Our team personally matches you to the right roles.' },
  { icon: '📞', title: 'We call you back', desc: 'Expect a call from our recruiter within 24 hours.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className={`landing ${visible ? 'visible' : ''}`}>
      {/* NAV */}
      <nav className="land-nav">
        <div className="land-logo">
          <div className="land-logo-ring">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
          </div>
          Opp Hire
        </div>
        <span className="land-nav-tag">
          <span className="live-dot"></span> Actively hiring
        </span>
      </nav>

      {/* HERO */}
      <section className="land-hero">
        <div className="land-hero-inner">
          <span className="land-badge">✦ Now hiring across all roles</span>
          <h1 className="land-title">
            Your next career<br />
            move starts <em>here</em>
          </h1>
          <p className="land-sub">
            We connect top talent with the right opportunities. Share your details
            and our team will personally match you with roles that fit your
            experience, goals and salary expectations.
          </p>
          <div className="land-actions">
            <button className="land-btn-primary" onClick={() => navigate('/apply')}>
              Fill your details
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <span className="land-btn-ghost">⏱ Takes only 2 minutes</span>
          </div>

          {/* STATS */}
          <div className="land-stats">
            {stats.map((s, i) => (
              <div className="land-stat" key={i}>
                <div className="land-stat-num">{s.num}</div>
                <div className="land-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* BG decoration */}
        <div className="land-hero-deco" aria-hidden="true">
          <div className="deco-ring deco-ring-1"></div>
          <div className="deco-ring deco-ring-2"></div>
          <div className="deco-ring deco-ring-3"></div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="land-how">
        <div className="land-how-inner">
          <p className="land-section-tag">How it works</p>
          <h2 className="land-section-title">Three simple steps</h2>
          <div className="land-steps">
            {steps.map((s, i) => (
              <div className="land-step" key={i}>
                <div className="land-step-icon">{s.icon}</div>
                <div className="land-step-num">0{i + 1}</div>
                <h3 className="land-step-title">{s.title}</h3>
                <p className="land-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
          <button className="land-btn-primary land-cta" onClick={() => navigate('/apply')}>
            Get started now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="land-footer">
        <div className="land-logo" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
          <div className="land-logo-ring" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.3)' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
          </div>
          Opp Hire © 2026
        </div>
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px' }}>All submitted data is confidential and used only for recruitment purposes.</p>
      </footer>
    </div>
  );
}
