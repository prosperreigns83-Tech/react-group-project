import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'

function App() {
  const [page, setPage] = useState('landing')

  if (page === 'login') {
    return <LoginPage onRegister={() => setPage('register')} onSignIn={() => setPage('dashboard')} />
  }

  if (page === 'register') {
    return <RegisterPage onBack={() => setPage('landing')} onComplete={() => setPage('login')} />
  }

  if (page === 'dashboard') {
    return <DashboardPage />
  }

  return (
    <LandingPage
      onLogin={() => setPage('login')}
      onRegister={() => setPage('register')}
    />
  )
}

export default App
