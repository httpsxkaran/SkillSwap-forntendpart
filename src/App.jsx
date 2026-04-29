import React from 'react'
import { AppProvider, useApp } from './context/AppContext'
import LandingWrapper from './components/LandingWrapper'
import LoginPage from './pages/LoginPage'
import ProfileSetupPage from './pages/ProfileSetupPage'
import MainApp from './pages/MainApp'

// No AnimatePresence, no motion wrappers — plain conditional render
// AnimatePresence was keeping the app screen alive during exit animation
// which meant overflow:hidden stayed on body while landing tried to mount
function Router() {
  const { screen } = useApp()

  if (screen === 'landing')                      return <LandingWrapper />
  if (screen === 'login' || screen === 'signup') return <LoginPage />
  if (screen === 'setup')                        return <ProfileSetupPage />
  if (screen === 'app')                          return <MainApp />
  return null
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
