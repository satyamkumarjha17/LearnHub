import { createPortal } from 'react-dom'

function GraduationCap() {
  return (
    <svg className="certificate-cap" viewBox="0 0 70 48" aria-hidden="true">
      <path d="M3 17 35 4 67 17 35 31Z" fill="#073b78" stroke="#d7a12d" strokeWidth="1.5" />
      <path d="M17 24v11q18 12 36 0V24L35 32Z" fill="#102b59" />
      <path d="M65 18v17" stroke="#d8a22e" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="65" cy="37" r="3" fill="#e2ad39" />
    </svg>
  )
}

function CertificateSeal() {
  return (
    <div className="certificate-seal" aria-label="LearnHub certificate seal">
      <div className="certificate-seal-inner">
        <img
          src="/learnhub-logo.png"
          alt="LearnHub"
          className="certificate-seal-logo"
        />
      </div>
      <div className="certificate-seal-ribbon left" />
      <div className="certificate-seal-ribbon right" />
    </div>
  )
}

function Certificate({ certificate, onClose }) {
  const issuedDate = new Date(certificate.issuedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return createPortal(
    <div className="certificate-overlay" role="dialog" aria-modal="true" aria-label="Course completion certificate">
      <div className="certificate-toolbar">
        <button className="btn btn-outline" onClick={onClose}>
          Close
        </button>
        <button className="btn btn-primary" onClick={() => window.print()} aria-label="Print or save this certificate as PDF">
          Print / Save as PDF
        </button>
      </div>

      <article className="certificate-paper">
        <div className="certificate-inner">
          <img
            className="certificate-corner certificate-corner-top"
            src="/certificate-corner-top.png"
            alt=""
          />
          <img
            className="certificate-corner certificate-corner-bottom"
            src="/certificate-corner-bottom.png"
            alt=""
          />
          <img
            className="certificate-wave certificate-wave-top-right"
            src="/certificate-wave-top-right.png"
            alt=""
          />
          <img
            className="certificate-wave certificate-wave-bottom-left"
            src="/certificate-wave-bottom-left.png"
            alt=""
          />
          <div className="certificate-frame" />

          <header className="certificate-header">
            <div className="certificate-brand-row">
              <img
                src="/learnhub-logo.png"
                alt="LearnHub logo"
                className="certificate-logo-icon"
              />
              <span className="certificate-logo-name">
                Learn<span>Hub</span>
              </span>
            </div>

            <div className="certificate-tagline">
              <span />
              LEARN. GROW. SUCCEED.
              <span />
            </div>
          </header>

          <section className="certificate-title-section">
            <div className="certificate-kicker">
              <span />
              CERTIFICATE OF COMPLETION
              <span />
            </div>
            <h1>Certificate</h1>
            <div className="certificate-title-underline" />
            <div className="certificate-completion-ribbon">
              OF COMPLETION
            </div>
          </section>

          <section className="certificate-recipient-section">
            <p className="certificate-intro">
              This certificate is presented to
            </p>

            <div className="certificate-recipient">
              <h2>{certificate.studentName}</h2>
            </div>

            <div className="certificate-graduation-divider">
              <span />
              <GraduationCap />
              <span />
            </div>
          </section>

          <section className="certificate-course-section">
            <p className="certificate-description">
              for successfully completing the learning course
            </p>

            <div className="certificate-course-ribbon">
              <span>{certificate.courseName}</span>
            </div>

            <p className="certificate-final-text">
              and meeting the course completion and assessment requirements.
            </p>
          </section>

          <section className="certificate-details">
            <div className="certificate-detail">
              <span className="certificate-detail-label">DATE OF ISSUE</span>
              <strong>{issuedDate}</strong>
              <span className="certificate-detail-underline" />
            </div>

            <CertificateSeal />

            <div className="certificate-detail certificate-detail-right">
              <span className="certificate-detail-label">CERTIFICATE ID</span>
              <strong>{certificate.id}</strong>
              <span className="certificate-detail-underline" />
            </div>
          </section>

          <footer className="certificate-note">
            <span />
            Issued by LearnHub Learning Portal
            <span />
          </footer>
        </div>
      </article>
    </div>,
    document.body
  )
}

export default Certificate
