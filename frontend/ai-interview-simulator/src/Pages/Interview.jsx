import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { roles, questions } from '../data/mock'

export default function Interview() {
  const navigate = useNavigate()
  const [role, setRole] = useState(roles[0])
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState('')
  const [answers, setAnswers] = useState([])
  const [listening, setListening] = useState(false)
  const recRef = useRef(null)
  const total = questions.length

  const toggleSpeaking = () => {
    if (listening) { recRef.current?.stop(); return }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { alert('Voice input Chrome ya Edge browser me chalta hai.'); return }
    const rec = new SR()
    rec.lang = 'en-US'
    rec.continuous = true
    rec.interimResults = true
    const base = answer ? answer + ' ' : ''
    rec.onresult = e => {
      let text = ''
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript
      setAnswer(base + text)
    }
    rec.onend = () => setListening(false)
    rec.start()
    recRef.current = rec
    setListening(true)
  }

  const next = () => {
    recRef.current?.stop()
    setAnswers([...answers, { question: questions[idx], answer }])
    setAnswer('')
    if (idx + 1 < total) setIdx(idx + 1)
    else navigate('/reports')
  }

  if (!started) {
    return (
      <div className="session-wrap">
        <div className="eyebrow">Mock Interview</div>
        <h1 className="page-title">Choose your role</h1>
        <div className="card session">
          <label className="field" style={{ textAlign: 'left' }}>Role
            <select value={role} onChange={e => setRole(e.target.value)}>
              {roles.map(r => <option key={r}>{r}</option>)}
            </select>
          </label>
          <button className="btn full" style={{ marginTop: 20 }} onClick={() => setStarted(true)}>Start Interview →</button>
        </div>
      </div>
    )
  }

  return (
    <div className="session-wrap">
      <div className="eyebrow">Mock Interview</div>
      <h1 className="page-title">{role} Interview</h1>
      <div className="card session">
        <div className="session-top">
          <span>● AI Interview Session</span>
          <span className="live">LIVE</span>
        </div>
        <div className="ai-badge">AI</div>
        <h2 className="question">{questions[idx]}</h2>
        <p className="muted">Answer in your own words. Take your time.</p>
        <textarea className="answer" value={answer} onChange={e => setAnswer(e.target.value)}
          placeholder="Your answer will appear here..." />
        <div className="btn-row">
          <button className="btn" onClick={toggleSpeaking}>🎙 {listening ? 'Stop Speaking' : 'Start Speaking'}</button>
          <button className="btn btn-outline" onClick={next}>{idx + 1 < total ? 'Next Question →' : 'Finish Interview →'}</button>
        </div>
        <div className="progress-info"><span>Interview Progress</span><span>{idx + 1} of {total}</span></div>
        <div className="track"><div className="fill" style={{ width: ((idx + 1) / total) * 100 + '%' }} /></div>
      </div>
    </div>
  )
}