import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const features = [
  { title: 'Role-specific interviews', text: 'Pick a role and difficulty, and get questions that match it.' },
  { title: 'Adaptive follow-ups', text: 'The next question depends on how you answered the last one.' },
  { title: 'AI answer evaluation', text: 'Answers are scored for technical knowledge, communication and relevance.' },
  { title: 'Feedback report', text: 'See your strengths, areas to improve and question-wise feedback.' },
  { title: 'Progress dashboard', text: 'Track your scores and skill breakdown across interviews.' },
  { title: 'Voice answers', text: 'Speak your answer instead of typing it, like a real interview.' },
]

const stack = ['React', 'FastAPI', 'PostgreSQL', 'LLM API']

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [hash])

  return (
    <div className="home">
      <section className="hero">
        <div>
          <div className="eyebrow">AI-powered mock interviews</div>
          <h1 className="hero-title">Practice interviews with an <span className="lav">AI interviewer</span></h1>
          <p className="muted hero-text">
            Choose a role, answer questions in your own words and get instant feedback
            to improve your skills before the real interview.
          </p>
          <div className="hero-btns">
            <Link to="/interview" className="btn">Start Interview →</Link>
            <Link to="/#features" className="btn btn-outline">Explore Features</Link>
          </div>
        </div>
        <div className="card">
          <div className="session-top"><span>● Sample question</span><span className="live">PREVIEW</span></div>
          <div className="ai-badge">AI</div>
          <h2 className="question small-q">Explain the difference between SQL and NoSQL databases.</h2>
          <div className="track"><div className="fill" style={{ width: '40%' }} /></div>
        </div>
      </section>

      <section id="features" className="home-section">
        <div className="eyebrow center">Features</div>
        <h2 className="section-heading">Everything you need to prepare</h2>
        <div className="feature-grid">
          {features.map(f => (
            <div className="card" key={f.title}>
              <h3 className="feature-title">{f.title}</h3>
              <p className="muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="home-section">
        <div className="eyebrow center">About</div>
        <h2 className="section-heading">About the project</h2>
        <p className="muted about-text">
          AI Interview Simulator is a Mini Project built at GLA University, Mathura. Many students
          do not have anyone to practice interviews with, and watching videos is not real practice.
          This platform acts as an interviewer, asks questions based on your role, evaluates your answers
          and shows where you can improve.
        </p>
        <div className="stack">{stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>
      </section>
    </div>
  )
}