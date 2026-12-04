
import { useState } from 'react'
import './InterviewSetup.css'

function InterviewSetup() {
  const [role, setRole] = useState('Frontend Developer')
  const [difficulty, setDifficulty] = useState('Intermediate')
  const [interviewType, setInterviewType] = useState('Technical')
  const [duration, setDuration] = useState('15')

  function handleStartInterview() {
    alert(
      `Interview Setup Complete!\nRole: ${role}\nDifficulty: ${difficulty}\nType: ${interviewType}\nDuration: ${duration} minutes`
    )
  }

  return (
    <main className="setup-page">
      <div className="setup-container">
        <a className="setup-back" href="/">
          ← Back to Home
        </a>

        <header className="setup-header">
          <p className="setup-tagline">YOUR NEXT OPPORTUNITY STARTS HERE</p>
          <h1>Set Up Your <span>Interview</span></h1>
          <p>
            Customize your mock interview and get ready to perform
            at your best.
          </p>
        </header>

        <section className="setup-card">
          <div className="setup-card-heading">
            <div>
              <h2>Interview Preferences</h2>
              <p>Choose the settings that match your goals.</p>
            </div>
            <span className="setup-step">STEP 01</span>
          </div>

          <div className="setup-field">
            <label htmlFor="role">Job Role</label>
            <select
              id="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>Java Developer</option>
              <option>Python Developer</option>
              <option>Data Analyst</option>
              <option>Software Engineer</option>
              <option>HR Interview</option>
            </select>
            <small>Select the role you are preparing for.</small>
          </div>

          <div className="setup-field">
            <label>Difficulty Level</label>
            <div className="setup-options">
              {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                <button
                  key={level}
                  type="button"
                  className={`setup-option ${
                    difficulty === level ? 'selected' : ''
                  }`}
                  onClick={() => setDifficulty(level)}
                >
                  <span className="option-radio">
                    {difficulty === level ? '✓' : ''}
                  </span>
                  <span>{level}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="setup-field">
            <label>Interview Type</label>
            <div className="setup-options">
              {[
                { name: 'Technical', icon: '💻' },
                { name: 'Behavioral', icon: '🗣️' },
                { name: 'Mixed', icon: '🎯' },
              ].map((type) => (
                <button
                  key={type.name}
                  type="button"
                  className={`setup-option type-option ${
                    interviewType === type.name ? 'selected' : ''
                  }`}
                  onClick={() => setInterviewType(type.name)}
                >
                  <span className="type-icon">{type.icon}</span>
                  <span>{type.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="setup-field">
            <label htmlFor="duration">Interview Duration</label>
            <select
              id="duration"
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
            >
              <option value="5">5 minutes — Quick Practice</option>
              <option value="15">15 minutes — Standard</option>
              <option value="30">30 minutes — In Depth</option>
              <option value="45">45 minutes — Full Practice</option>
            </select>
          </div>

          <div className="setup-summary">
            <span className="summary-icon">✨</span>
            <div>
              <strong>Your personalized session</strong>
              <p>
                {role} · {difficulty} · {interviewType} · {duration} min
              </p>
            </div>
          </div>

          <button
            className="setup-start-btn"
            type="button"
            onClick={handleStartInterview}
          >
            Start Mock Interview <span>→</span>
          </button>

          <p className="setup-note">
            Your preferences can be changed before starting a new session.
          </p>
        </section>

        <p className="setup-footer">
          AI Interview Simulator · Practice. Improve. Succeed.
        </p>
      </div>
    </main>
  )
}

export default InterviewSetup
