function Navbar({ onLogin, onGetStarted, onLogout, onVerifyCertificate, currentUser }) {
  return (
    <header className="navbar">
      <div className="container nav-content">

        <a href="#home" className="brand">
          <img
            src="/learnhub-logo.png"
            alt="LearnHub"
            className="brand-icon"
          />
          <span>
            Learn<span className="brand-highlight">Hub</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button type="button" className="nav-link-button" onClick={onVerifyCertificate}>Verify Certificate</button>

          {currentUser && (
            <a href="#dashboard">Dashboard</a>
          )}
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <button className="btn btn-outline" onClick={onLogout}>
              Log out
            </button>
          ) : (
            <>
              <button className="btn btn-outline" onClick={onLogin}>
                Log in
              </button>

              <button className="btn btn-primary" onClick={onGetStarted}>
                Get Started
              </button>
            </>
          )}
        </div>

      </div>
    </header>
  )
}

export default Navbar
