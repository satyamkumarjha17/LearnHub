import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import courses from '../data/courses'
import lessons from '../data/lessons'
import { api } from '../services/api'
import { persistSelectedCourse, resolveSelectedCourse } from '../utils/courseSelection'

const LessonViewer = lazy(() => import('./LessonViewer'))
const Quiz = lazy(() => import('./Quiz'))
const Certificate = lazy(() => import('./Certificate'))

function Dashboard({ user, onCourseChange }) {
  const enrolledCourseTitles = useMemo(() => {
    const titles = Array.isArray(user.courses) && user.courses.length ? user.courses : user.course ? [user.course] : []
    return [...new Set(titles)]
  }, [user.courses, user.course])
  const [activeCourse, setActiveCourse] = useState(() => resolveSelectedCourse(user.id, enrolledCourseTitles, user.course))
  const [courseId, setCourseId] = useState(null)
  const [moduleRows, setModuleRows] = useState([])
  const [completedModules, setCompletedModules] = useState([])
  const [quizQuestions, setQuizQuestions] = useState([])
  const [quizHistory, setQuizHistory] = useState([])
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(null)
  const [showQuiz, setShowQuiz] = useState(false)
  const [showCertificate, setShowCertificate] = useState(false)

  const selectedCourse = useMemo(() => courses.find(course => course.title === activeCourse), [activeCourse])
  const modules = selectedCourse?.modules || []
  const courseLessons = lessons[activeCourse] || []

  useEffect(() => {
    if (activeCourse && activeCourse !== user.course) onCourseChange?.(activeCourse)
  }, [activeCourse, user.course, onCourseChange])

  useEffect(() => {
    const handleCourseSelected = event => {
      const title = event.detail
      if (!title) return
      persistSelectedCourse(user.id, title)
      setActiveCourse(title)
    }
    window.addEventListener('learnhub:course-selected', handleCourseSelected)
    return () => window.removeEventListener('learnhub:course-selected', handleCourseSelected)
  }, [user.id])

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      setError('')
      setCourseId(null)
      setModuleRows([])
      setCompletedModules([])
      setQuizHistory([])
      setCertificates([])
      if (!activeCourse) {
        setLoading(false)
        return
      }
      try {
        const courseResult = await api('/courses')
        const found = courseResult.courses.find(course => course.title === activeCourse)
        if (!found) throw new Error('Your enrolled course could not be found.')
        const [progress, history, certs] = await Promise.all([
          api(`/learning/progress/${found.id}`),
          api(`/quizzes/${found.id}/history`),
          api('/certificates/me')
        ])
        if (!active) return
        setCourseId(found.id)
        setModuleRows(progress.modules)
        setCompletedModules(progress.modules.filter(module => module.completed_at).map(module => module.module_order - 1))
        setQuizHistory(history.attempts)
        setCertificates(certs.certificates.filter(certificate => certificate.courseName === activeCourse))
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [activeCourse])

  function selectCourse(title) {
    if (!enrolledCourseTitles.includes(title)) return
    persistSelectedCourse(user.id, title)
    setActiveCourse(title)
    onCourseChange?.(title)
  }

  const latestQuizResult = quizHistory[0] || null
  const bestPercentage = Math.max(0, ...quizHistory.map(result => Number(result.percentage) || 0))
  const hasPassedQuiz = quizHistory.some(result => result.passed || Number(result.percentage) >= 70)
  const allLessonsCompleted = modules.length > 0 && completedModules.length === modules.length
  const existingCertificate = certificates[0] || null
  const canReceiveCertificate = allLessonsCompleted && hasPassedQuiz
  const progress = modules.length ? Math.round(completedModules.length / modules.length * 100) : 0

  async function toggleModule(index) {
    const module = moduleRows.find(row => row.module_order === index + 1)
    if (!module) return
    const wasCompleted = completedModules.includes(index)
    try {
      await api(`/learning/progress/modules/${module.id}/complete`, {
        method: 'POST',
        body: JSON.stringify({ completed: !wasCompleted })
      })
      setCompletedModules(previous => wasCompleted ? previous.filter(item => item !== index) : [...previous, index])
      window.dispatchEvent(new Event('learnhub:progress-updated'))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function saveQuizResult(answers) {
    const { result } = await api(`/quizzes/${courseId}/submit`, { method: 'POST', body: JSON.stringify({ answers }) })
    setQuizHistory(previous => [result, ...previous])
    return result
  }

  async function openQuiz() {
    try {
      const { questions } = await api(`/quizzes/${courseId}`)
      setQuizQuestions(questions)
      setShowQuiz(true)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function generateCertificate() {
    try {
      const { certificate } = await api(`/certificates/${courseId}/issue`, { method: 'POST', body: JSON.stringify({}) })
      setCertificates([certificate])
      setShowCertificate(true)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  function completeLesson() {
    if (selectedLessonIndex !== null && !completedModules.includes(selectedLessonIndex)) toggleModule(selectedLessonIndex)
    setSelectedLessonIndex(null)
  }

  const selectedLesson = selectedLessonIndex !== null ? courseLessons[selectedLessonIndex] : null
  const registrationDate = user.registeredAt
    ? new Date(user.registeredAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—'

  if (!enrolledCourseTitles.length) {
    return <section className="dashboard-section" id="dashboard"><div className="container"><div className="dashboard-card"><h2>Your learning dashboard</h2><p>Choose a course and enroll to start tracking progress.</p></div></div></section>
  }

  return <>
    <section className="dashboard-section" id="dashboard">
      <div className="container">
        <div className="dashboard-heading">
          <div><span className="eyebrow">STUDENT PORTAL</span><h1>My Dashboard</h1><p>Welcome back, {user.name}.</p></div>
          <div className="dashboard-heading-actions">
            <span className="dashboard-status">Registered Student</span>
            {enrolledCourseTitles.length > 1 && <label className="dashboard-course-picker">
              <span>Selected course</span>
              <select aria-label="Select enrolled course" value={activeCourse || ''} onChange={event => selectCourse(event.target.value)}>
                {enrolledCourseTitles.map(title => <option key={title} value={title}>{title}</option>)}
              </select>
            </label>}
          </div>
        </div>
        {error && <p className="register-error" role="alert">{error}</p>}
        {loading && <p className="dashboard-muted" role="status">Loading your learning data…</p>}
        {!loading && !error && <div className="dashboard-grid">
          <div className="dashboard-card profile-card">
            <div className="dashboard-card-heading"><h2>My Profile</h2><span>Student</span></div>
            <div className="profile-avatar">{user.name?.charAt(0).toUpperCase()}</div><h3>{user.name}</h3><p>{user.email}</p>
            <div className="profile-details"><div><span>Phone Number</span><strong>{user.phone || '—'}</strong></div><div><span>Registered On</span><strong>{registrationDate}</strong></div></div>
          </div>
          <div className="dashboard-card course-progress-card">
            <div className="dashboard-card-heading"><h2>My Learning</h2><span>Course</span></div>
            <div className="dashboard-course-image-wrap"><img className="dashboard-course-image" src={selectedCourse?.image || '/images/learning-progress.png'} alt={`${activeCourse} course`} /></div>
            <h3>{activeCourse}</h3><p className="dashboard-muted">Your selected learning program</p>
            <div className="progress-information"><div><span>Learning Progress</span><strong>{progress}%</strong></div><div className="dashboard-progress-track"><div className="dashboard-progress-fill" style={{ width: `${progress}%` }} /></div><p>{completedModules.length} of {modules.length} modules completed</p></div>
          </div>
          <div className="dashboard-card curriculum-card">
            <div className="dashboard-card-heading"><div><h2>Course Modules</h2><p className="dashboard-muted">Open a module to study its lesson and practice task.</p></div><span>{completedModules.length}/{modules.length} Completed</span></div>
            <div className="dashboard-module-list">{modules.map((module, index) => {
              const done = completedModules.includes(index)
              const hasLesson = Boolean(courseLessons[index])
              return <div className="dashboard-module" key={module}>
                <button className="module-open" onClick={() => setSelectedLessonIndex(index)} disabled={!hasLesson}><div className="module-information"><span>Module {index + 1}</span><strong>{module}</strong><small>{hasLesson ? 'Open lesson →' : 'Lesson content coming soon'}</small></div></button>
                <input type="checkbox" checked={done} onChange={() => toggleModule(index)} aria-label={`Mark ${module} as completed`} />
              </div>
            })}</div>
          </div>
          <div className="dashboard-card quiz-dashboard-card">
            <div className="dashboard-card-heading"><div><h2>Course Assessment</h2><p className="dashboard-muted">Test your understanding with a course quiz.</p></div><span>{quizQuestions.length || 'Quiz'} Questions</span></div>
            <div className="quiz-dashboard-content"><div className="quiz-dashboard-icon">✓</div><div className="quiz-dashboard-copy"><h3>{activeCourse} Assessment</h3><p>Answer the multiple-choice questions. A score of 70% is required to pass.</p>{latestQuizResult && <div className="quiz-history"><span>Last score: <strong>{latestQuizResult.percentage}%</strong></span><span>Best score: <strong>{bestPercentage}%</strong></span><span>Attempts: <strong>{quizHistory.length}</strong></span></div>}</div><button className="btn btn-primary" onClick={openQuiz} disabled={loading || !courseId}>{latestQuizResult ? 'Retake Quiz' : 'Start Quiz'} →</button></div>
          </div>
          <div className="dashboard-card certificate-dashboard-card">
            <div className="dashboard-card-heading"><div><h2>Course Certificate</h2><p className="dashboard-muted">Complete every lesson and pass the assessment with at least 70% to earn your certificate.</p></div><span>{existingCertificate ? 'Issued' : 'Eligibility'}</span></div>
            <div className="certificate-status"><p>{allLessonsCompleted ? '✓ All course lessons completed' : `${completedModules.length} of ${modules.length} lessons completed`}</p><p>{hasPassedQuiz ? `✓ Assessment passed (${bestPercentage}%)` : 'Assessment pass required (70%)'}</p></div>
            {existingCertificate ? <button className="btn btn-primary" onClick={() => setShowCertificate(true)}>View / Download Certificate →</button> : <button className="btn btn-primary" onClick={generateCertificate} disabled={!canReceiveCertificate || loading}>Generate Certificate →</button>}
            {!canReceiveCertificate && !existingCertificate && <p className="certificate-hint">Finish all lessons and pass the quiz to unlock your certificate.</p>}
          </div>
        </div>}
      </div>
    </section>
    <Suspense fallback={<div className="modal-loading" role="status">Loading…</div>}>
      {showCertificate && existingCertificate && <Certificate certificate={existingCertificate} onClose={() => setShowCertificate(false)} />}
      {selectedLesson && <LessonViewer lesson={selectedLesson} courseName={activeCourse} onClose={() => setSelectedLessonIndex(null)} onComplete={completeLesson} isCompleted={completedModules.includes(selectedLessonIndex)} />}
      {showQuiz && <Quiz course={activeCourse} questions={quizQuestions} previousResult={latestQuizResult} onSave={saveQuizResult} onClose={() => setShowQuiz(false)} />}
    </Suspense>
  </>
}

export default Dashboard
