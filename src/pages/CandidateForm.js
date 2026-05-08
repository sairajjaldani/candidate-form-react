import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { submitCandidate, uploadResume } from '../services/api';
import './CandidateForm.css';

const initialForm = {
  firstName: '', lastName: '', dob: '', panCard: '',
  currentCompany: '', onNoticePeriod: null,
  noticePeriodDays: '', lastWorkingDay: '',
  currentSalary: '', expectedSalary: '',
  portfolioLink: '', linkedinLink: '',
};

export default function CandidateForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1 = personal, 2 = employment, 3 = salary+links

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  // Dropzone
  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length > 0) {
      toast.error('File rejected. Max size 5MB.');
      return;
    }
    if (accepted.length > 0) {
      setResume(accepted[0]);
      toast.success(`Resume attached: ${accepted[0].name}`);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: 5 * 1024 * 1024,
    multiple: false,
    accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
  });

  // Validation
  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!form.dob) e.dob = 'Date of birth is required';
    if (!form.panCard.trim()) e.panCard = 'PAN card is required';
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.panCard.toUpperCase())) e.panCard = 'Invalid PAN format (e.g. ABCDE1234F)';
    if (!form.currentCompany.trim()) e.currentCompany = 'Company name is required';
    if (form.onNoticePeriod === null) e.onNoticePeriod = 'Please select notice period status';
    if (form.onNoticePeriod === true) {
      if (!form.noticePeriodDays) e.noticePeriodDays = 'Notice days required';
      if (!form.lastWorkingDay) e.lastWorkingDay = 'Last working day required';
    }
    if (!form.currentSalary) e.currentSalary = 'Current salary is required';
    if (!form.expectedSalary) e.expectedSalary = 'Expected salary is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toast.error('Please fix the errors before submitting.');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('Submitting your details...');

    try {
      const payload = {
        ...form,
        panCard: form.panCard.toUpperCase(),
        noticePeriodDays: form.onNoticePeriod ? parseInt(form.noticePeriodDays) : null,
        lastWorkingDay: form.onNoticePeriod ? form.lastWorkingDay : null,
        currentSalary: parseFloat(form.currentSalary),
        expectedSalary: parseFloat(form.expectedSalary),
        portfolioLink: form.portfolioLink || null,
        linkedinLink: form.linkedinLink || null,
      };

      const result = await submitCandidate(payload);

      if (!result.success) {
        throw new Error(result.message);
      }

      const candidateId = result.data.id;
      toast.loading('Uploading resume...', { id: toastId });

      // Upload resume if attached
      if (resume && candidateId) {
        try {
          await uploadResume(candidateId, resume);
        } catch {
          toast.error('Details saved but resume upload failed. You can resubmit.');
        }
      }

      toast.success('Details submitted successfully!', { id: toastId });

      // Pass summary to success page
      navigate('/success', {
        state: {
          name: `${form.firstName} ${form.lastName}`,
          company: form.currentCompany,
          noticePeriod: form.onNoticePeriod ? `${form.noticePeriodDays} days` : 'Not on notice',
          expectedSalary: `₹${parseInt(form.expectedSalary).toLocaleString('en-IN')}`,
          resumeUploaded: !!resume,
        }
      });

    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Something went wrong.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const ErrorMsg = ({ field }) => errors[field]
    ? <span className="cf-error"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>{errors[field]}</span>
    : null;

  return (
    <div className="cf-page">
      {/* NAV */}
      <nav className="cf-nav">
        <div className="cf-logo" onClick={() => navigate('/')}>
          <div className="cf-logo-ring">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
          </div>
          Opp Hire
        </div>
        <span className="cf-nav-info">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Your data is secure
        </span>
      </nav>

      <div className="cf-container">
        <div className="cf-header">
          <p className="cf-section-tag">Candidate application</p>
          <h1 className="cf-title">Tell us about yourself</h1>
          <p className="cf-subtitle">All information is confidential and used only for recruitment purposes.</p>
        </div>

        <form className="cf-form" onSubmit={handleSubmit} noValidate>

          {/* SECTION 1 — PERSONAL */}
          <div className="cf-card">
            <div className="cf-card-head">
              <span className="cf-card-num">01</span>
              <div>
                <h2 className="cf-card-title">Personal information</h2>
                <p className="cf-card-sub">Your basic details</p>
              </div>
            </div>

            <div className="cf-row">
              <div className={`cf-group ${errors.firstName ? 'has-error' : ''}`}>
                <label className="cf-label">First name *</label>
                <input className="cf-input" placeholder="e.g. Ravi" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
                <ErrorMsg field="firstName" />
              </div>
              <div className={`cf-group ${errors.lastName ? 'has-error' : ''}`}>
                <label className="cf-label">Last name *</label>
                <input className="cf-input" placeholder="e.g. Kumar" value={form.lastName} onChange={e => set('lastName', e.target.value)} />
                <ErrorMsg field="lastName" />
              </div>
            </div>

            <div className="cf-row">
              <div className={`cf-group ${errors.dob ? 'has-error' : ''}`}>
                <label className="cf-label">Date of birth *</label>
                <input className="cf-input" type="date" value={form.dob} onChange={e => set('dob', e.target.value)} />
                <ErrorMsg field="dob" />
              </div>
              <div className={`cf-group ${errors.panCard ? 'has-error' : ''}`}>
                <label className="cf-label">PAN card number *</label>
                <input className="cf-input" placeholder="ABCDE1234F" value={form.panCard} onChange={e => set('panCard', e.target.value.toUpperCase())} maxLength={10} />
                <ErrorMsg field="panCard" />
              </div>
            </div>
          </div>

          {/* SECTION 2 — EMPLOYMENT */}
          <div className="cf-card">
            <div className="cf-card-head">
              <span className="cf-card-num">02</span>
              <div>
                <h2 className="cf-card-title">Employment details</h2>
                <p className="cf-card-sub">Your current work situation</p>
              </div>
            </div>

            <div className={`cf-group ${errors.currentCompany ? 'has-error' : ''}`}>
              <label className="cf-label">Current company *</label>
              <input className="cf-input" placeholder="e.g. Infosys Pvt Ltd" value={form.currentCompany} onChange={e => set('currentCompany', e.target.value)} />
              <ErrorMsg field="currentCompany" />
            </div>

            <div className={`cf-group ${errors.onNoticePeriod ? 'has-error' : ''}`}>
              <label className="cf-label">Are you currently on a notice period? *</label>
              <div className="cf-toggle">
                <button type="button" className={`cf-toggle-btn ${form.onNoticePeriod === true ? 'active' : ''}`} onClick={() => set('onNoticePeriod', true)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Yes, I'm on notice
                </button>
                <button type="button" className={`cf-toggle-btn ${form.onNoticePeriod === false ? 'active-no' : ''}`} onClick={() => { set('onNoticePeriod', false); set('noticePeriodDays', ''); set('lastWorkingDay', ''); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  No, currently working
                </button>
              </div>
              <ErrorMsg field="onNoticePeriod" />
            </div>

            {form.onNoticePeriod === true && (
              <div className="cf-notice-fields">
                <div className="cf-row">
                  <div className={`cf-group ${errors.noticePeriodDays ? 'has-error' : ''}`}>
                    <label className="cf-label">Notice period (days) *</label>
                    <input className="cf-input" type="number" placeholder="e.g. 60" value={form.noticePeriodDays} onChange={e => set('noticePeriodDays', e.target.value)} min="1" max="180" />
                    <ErrorMsg field="noticePeriodDays" />
                  </div>
                  <div className={`cf-group ${errors.lastWorkingDay ? 'has-error' : ''}`}>
                    <label className="cf-label">Last working day *</label>
                    <input className="cf-input" type="date" value={form.lastWorkingDay} onChange={e => set('lastWorkingDay', e.target.value)} />
                    <ErrorMsg field="lastWorkingDay" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 3 — SALARY */}
          <div className="cf-card">
            <div className="cf-card-head">
              <span className="cf-card-num">03</span>
              <div>
                <h2 className="cf-card-title">Salary & links</h2>
                <p className="cf-card-sub">Compensation expectations and profiles</p>
              </div>
            </div>

            <div className="cf-row">
              <div className={`cf-group ${errors.currentSalary ? 'has-error' : ''}`}>
                <label className="cf-label">Current salary (₹ per annum) *</label>
                <div className="cf-input-prefix">
                  <span className="cf-prefix">₹</span>
                  <input className="cf-input with-prefix" type="number" placeholder="800000" value={form.currentSalary} onChange={e => set('currentSalary', e.target.value)} />
                </div>
                <ErrorMsg field="currentSalary" />
              </div>
              <div className={`cf-group ${errors.expectedSalary ? 'has-error' : ''}`}>
                <label className="cf-label">Expected salary (₹ per annum) *</label>
                <div className="cf-input-prefix">
                  <span className="cf-prefix">₹</span>
                  <input className="cf-input with-prefix" type="number" placeholder="1200000" value={form.expectedSalary} onChange={e => set('expectedSalary', e.target.value)} />
                </div>
                <ErrorMsg field="expectedSalary" />
              </div>
            </div>

            <div className="cf-row">
              <div className="cf-group">
                <label className="cf-label">LinkedIn profile <span className="cf-optional">(optional)</span></label>
                <div className="cf-input-prefix">
                  <span className="cf-prefix">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </span>
                  <input className="cf-input with-prefix" placeholder="https://linkedin.com/in/yourname" value={form.linkedinLink} onChange={e => set('linkedinLink', e.target.value)} />
                </div>
              </div>
              <div className="cf-group">
                <label className="cf-label">Portfolio / website <span className="cf-optional">(optional)</span></label>
                <div className="cf-input-prefix">
                  <span className="cf-prefix">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  </span>
                  <input className="cf-input with-prefix" placeholder="https://yourportfolio.com" value={form.portfolioLink} onChange={e => set('portfolioLink', e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4 — RESUME */}
          <div className="cf-card">
            <div className="cf-card-head">
              <span className="cf-card-num">04</span>
              <div>
                <h2 className="cf-card-title">Resume</h2>
                <p className="cf-card-sub">Upload your latest resume (optional)</p>
              </div>
            </div>

            <div {...getRootProps()} className={`cf-dropzone ${isDragActive ? 'dragging' : ''} ${resume ? 'has-file' : ''}`}>
              <input {...getInputProps()} />
              {resume ? (
                <div className="cf-file-preview">
                  <div className="cf-file-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  </div>
                  <div>
                    <div className="cf-file-name">{resume.name}</div>
                    <div className="cf-file-size">{(resume.size / 1024).toFixed(0)} KB — click to change</div>
                  </div>
                  <button type="button" className="cf-file-remove" onClick={e => { e.stopPropagation(); setResume(null); }}>✕</button>
                </div>
              ) : (
                <div className="cf-dropzone-inner">
                  <div className="cf-drop-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  </div>
                  <p className="cf-drop-text">{isDragActive ? 'Drop your file here...' : 'Drag & drop your resume here'}</p>
                  <p className="cf-drop-sub">or <span className="cf-drop-link">browse files</span> · PDF, DOC, DOCX · Max 5MB</p>
                </div>
              )}
            </div>
          </div>

          {/* SUBMIT */}
          <button type="submit" className="cf-submit" disabled={loading}>
            {loading ? (
              <>
                <span className="cf-spinner"></span>
                Submitting...
              </>
            ) : (
              <>
                Submit my application
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </>
            )}
          </button>
          <p className="cf-submit-note">By submitting, you agree that your data will be used for recruitment purposes only.</p>

        </form>
      </div>
    </div>
  );
}
