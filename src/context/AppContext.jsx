import React, { createContext, useContext, useState, useEffect } from 'react'
import API from '../api/api'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [screen, setScreen] = useState('landing')
  const [user, setUser]     = useState(null)
  const [loading, setLoading] = useState(true)

  // On app load — restore session from localStorage
  useEffect(() => {
    const token = localStorage.getItem('ss_token')
    const saved = localStorage.getItem('ss_user')
    if (token && saved) {
      try {
        const parsed = JSON.parse(saved)
        setUser(parsed)
        setScreen(parsed.profileComplete ? 'app' : 'setup')
      } catch {
        localStorage.removeItem('ss_token')
        localStorage.removeItem('ss_user')
      }
    }
    setLoading(false)
  }, [])

  const login = (userData, token) => {
    if (token) {
      localStorage.setItem('ss_token', token)
      localStorage.setItem('ss_user', JSON.stringify(userData))
    }
    setUser(userData)
    setScreen(userData.profileComplete ? 'app' : 'setup')
  }

  const completeSetup = (profileData) => {
    const updated = { ...user, ...profileData, profileComplete: true }
    localStorage.setItem('ss_user', JSON.stringify(updated))
    setUser(updated)
    setScreen('app')
  }

  const logout = async () => {
    try {
      await API.post('/auth/logout')
    } catch {}
    localStorage.removeItem('ss_token')
    localStorage.removeItem('ss_user')
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    window.scrollTo(0, 0)
    setUser(null)
    setScreen('landing')
  }

  if (loading) return null

  return (
    <AppContext.Provider value={{ screen, setScreen, user, setUser, login, completeSetup, logout }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
