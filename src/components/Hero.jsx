import {useEffect,useState} from 'react'
import courses from '../data/courses'
import {api} from '../services/api'
function Hero({currentUser}){
 const selectedCourse=currentUser?courses.find(c=>c.title===currentUser.course):null;const[completedCount,setCompletedCount]=useState(0)
 useEffect(()=>{
  let active=true
  async function load(){
    if(!currentUser||!selectedCourse){if(active)setCompletedCount(0);return}
    try{
      const {modules}=await api(`/learning/progress/${selectedCourse.id}`)
      if(active)setCompletedCount(modules.filter(m=>m.completed_at).length)
    }catch{if(active)setCompletedCount(0)}
  }
  const refresh=()=>load()
  load()
  window.addEventListener('learnhub:progress-updated',refresh)
  return()=>{active=false;window.removeEventListener('learnhub:progress-updated',refresh)}
},[currentUser,selectedCourse])
 const totalModules=selectedCourse?.modules?.length||0;const remainingCount=Math.max(totalModules-completedCount,0);const progress=totalModules?Math.round(completedCount/totalModules*100):0
 return <section className="hero-section" id="home"><div className="container hero-content"><div className="hero-text"><span className="eyebrow">LEARN. GROW. SUCCEED.</span><h1>Build Skills.<br/>Shape Your <span>Future.</span></h1><p>Discover practical training programs designed to help you develop industry-relevant skills and achieve your career goals.</p><div className="hero-actions"><a href="#courses" className="btn btn-primary">Explore Courses →</a><a href="#about" className="btn btn-outline">Learn More</a></div><div className="hero-note">Practical learning · Skill development · Career growth</div></div><div className="hero-visual"><div className="visual-card"><div className="visual-top"><span>Learning Dashboard</span><span className="status-dot">● {currentUser?'Active':'Preview'}</span></div><div className="visual-icon"><img src="/images/learning-progress.png" alt="Learning growth and achievement"/></div><h3>{currentUser?'Your learning journey':'Start your learning journey'}</h3><p>{currentUser?currentUser.course:'Sign in to track your course progress.'}</p><div className="progress-label"><span>Course progress</span><strong>{progress}%</strong></div><div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" aria-label="Course progress"><div className="progress-fill" style={{width:`${progress}%`}}/></div><div className="visual-bottom"><div><strong>{totalModules}</strong><span>Lessons</span></div><div><strong>{completedCount}</strong><span>Completed</span></div><div><strong>{remainingCount}</strong><span>Remaining</span></div></div></div><div className="floating-card">✓ {currentUser?'Progress saved to your account':'Learn at your own pace'}</div></div></div></section>
}
export default Hero
