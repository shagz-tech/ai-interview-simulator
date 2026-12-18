
import { Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import InterviewSetup from './pages/InterviewSetup.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/setup" element={<InterviewSetup />} />
    </Routes>
  )
}

export default AppRouter
