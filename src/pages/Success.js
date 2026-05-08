import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Success.css';

export default function Success() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(10);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    // Countdown redirect
    const interval = setInterval(() => {
      setCount(c => {
        if (c <= 1) { clearInterval(interval); navigate('/'); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  const summary = state || {
    name: 'Candidate',
    company: '—',
    noticePeriod: '—',
    expectedSalary: '—',
    resumeUploaded: false,
  };

  return (
    <div className={`suc-page ${visible ? 'visible' : ''}`}>
      {/* NAV */}
      <nav className="suc-nav">
        <div className="suc-logo" onClick={() => navigate('/')}>
          <div className="suc-logo-ring">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
          </div>
          Opp Hire
        </div>
      </nav>

      <div className="suc-container">

        {/* ICON */}
        <div className="suc-icon-wrap">
          <div className="suc-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div className="suc-icon-ring suc-icon-ring-1"></div>
          <div className="suc-icon-ring suc-icon-ring-2"></div>
        </div>

        <h1 className="suc-title">You're all set, {summary.name.split(' ')[0]}!</h1>
        <p className="suc-sub">
          Your profile has been submitted successfully. Our recruitment team
          will review your details and reach out to you within 24 hours.
        </p>

        {/* SUMMARY CARD */}
        <div className="suc-card">
          <div className="suc-card-head">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Submission summary
          </div>
          <div className="suc-rows">
            <div className="suc-row">
              <span className="suc-row-key">Name</span>
              <span className="suc-row-val">{summary.name}</span>
            </div>
            <div className="suc-row">
              <span className="suc-row-key">Current company</span>
              <span className="suc-row-val">{summary.company}</span>
            </div>
            <div className="suc-row">
              <span className="suc-row-key">Notice period</span>
              <span className="suc-row-val">{summary.noticePeriod}</span>
            </div>
            <div className="suc-row">
              <span className="suc-row-key">Expected CTC</span>
              <span className="suc-row-val">{summary.expectedSalary}</span>
            </div>
            <div className="suc-row">
              <span className="suc-row-key">Resume</span>
              <span className={`suc-row-val ${summary.resumeUploaded ? 'status-ok' : 'status-na'}`}>
                {summary.resumeUploaded ? '✓ Uploaded' : 'Not uploaded'}
              </span>
            </div>
          </div>
        </div>

        {/* NEXT STEPS */}
        <div className="suc-steps">
          <div className="suc-step">
            <div className="suc-step-num">1</div>
            <div className="suc-step-text">
              <div className="suc-step-title">Profile reviewed</div>
              <div className="suc-step-sub">Our recruiter reviews your profile</div>
            </div>
          </div>
          <div className="suc-step-line"></div>
          <div className="suc-step">
            <div className="suc-step-num">2</div>
            <div className="suc-step-text">
              <div className="suc-step-title">Role matching</div>
              <div className="suc-step-sub">Matched to suitable openings</div>
            </div>
          </div>
          <div className="suc-step-line"></div>
          <div className="suc-step">
            <div className="suc-step-num">3</div>
            <div className="suc-step-text">
              <div className="suc-step-title">We call you</div>
              <div className="suc-step-sub">Expect a call within 24 hours</div>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="suc-actions">
          <button className="suc-btn-primary" onClick={() => navigate('/')}>
            Back to home
          </button>
          <button className="suc-btn-ghost" onClick={() => navigate('/apply')}>
            Submit another
          </button>
        </div>

        <p className="suc-countdown">
          Redirecting to home in <strong>{count}s</strong>
        </p>

      </div>
    </div>
  );
}
