import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Courses from './components/Courses'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { api } from './services/api'
import './App.css'

const Register = lazy(() => import('./components/Register'))
const Login = lazy(() => import('./components/Login'))
const Dashboard = lazy(() => import('./components/Dashboard'))
const CertificateVerification = lazy(() => import('./components/CertificateVerification'))

function App() {
  const [showRegister, setShowRegister] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showCertificateVerification, setShowCertificateVerification] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    api('/auth/me').then(({ user }) => {
      if (active) setCurrentUser(user)
    }).catch(() => {}).finally(() => {
      if (active) setAuthLoading(false)
    })
    return () => { active = false }
  }, [])

  async function handleRegister(data) {
    const { user } = await api('/auth/register', { method: 'POST', body: JSON.stringify(data) })
    setCurrentUser(user)
    setShowRegister(false)
  }

  async function handleLogin(data) {
    const { user } = await api('/auth/login', { method: 'POST', body: JSON.stringify(data) })
    setCurrentUser(user)
    setShowLogin(false)
  }

  async function handleLogout() {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch (error) {
      setNotice(`Session cleared locally. ${error.message}`)
    } finally {
      setCurrentUser(null)
    }
  }

  async function handleEnroll(course) {
    try {
      await api('/courses/enrollments', { method: 'POST', body: JSON.stringify({ courseId: course.id }) })
      setCurrentUser(previous => ({
        ...previous,
        course: course.title,
        courses: [...new Set([...(previous?.courses || []), course.title])]
      }))
      window.dispatchEvent(new CustomEvent('learnhub:course-selected', { detail: course.title }))
      setNotice(`Enrolled in ${course.title}.`)
    } catch (error) {
      setNotice(error.message)
    }
  }

  function handleCourseChange(courseTitle) {
    setCurrentUser(previous => previous && previous.course !== courseTitle ? { ...previous, course: courseTitle } : previous)
  }

  return <div className="app">
    <Navbar currentUser={currentUser} onLogin={() => setShowLogin(true)} onGetStarted={() => setShowRegister(true)} onLogout={handleLogout} onVerifyCertificate={() => setShowCertificateVerification(true)} />
    {notice && <div role="status" className="app-notice">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div>}
    <main>
      <Suspense fallback={<div className="modal-loading" role="status">Loading…</div>}>
        {showCertificateVerification && <CertificateVerification onClose={() => setShowCertificateVerification(false)} />}
        {showRegister && <Register onClose={() => setShowRegister(false)} onRegister={handleRegister} onShowLogin={() => { setShowRegister(false); setShowLogin(true) }} />}
        {showLogin && <Login onClose={() => setShowLogin(false)} onLogin={handleLogin} onShowRegister={() => { setShowLogin(false); setShowRegister(true) }} />}
      </Suspense>
      <Hero currentUser={currentUser} />
      <Courses currentUser={currentUser} onEnroll={handleEnroll} onRequireLogin={() => setShowLogin(true)} />
      {authLoading && <div className="container"><p className="dashboard-muted">Checking your session…</p></div>}
      {currentUser && <Suspense fallback={<div className="container"><p className="dashboard-muted" role="status">Loading your dashboard…</p></div>}>
        <Dashboard key={currentUser.id} user={currentUser} onCourseChange={handleCourseChange} />
      </Suspense>}
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
}

export default App
