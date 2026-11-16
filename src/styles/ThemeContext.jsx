// src/styles/ThemeContext.jsx
import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import { lightTheme, darkTheme } from './theme'

const THEME_STORAGE_KEY = 'themeMode'

const ThemeModeContext = createContext({
  mode: 'dark',
  theme: 'dark',
  toggleTheme: () => {},
  setMode: () => {},
})

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    // 1. Check saved mode in localStorage (checking both 'themeMode' and legacy 'portfolio_theme')
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem('portfolio_theme')
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
    // 2. Default to 'dark' for portfolio look & feel
    return 'dark'
  })

  // Sync to localStorage and html attribute whenever mode changes
  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, mode)
    localStorage.setItem('portfolio_theme', mode)
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])

  const toggleTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  const styledTheme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode])

  return (
    <ThemeModeContext.Provider value={{ mode, theme: mode, toggleTheme, setMode }}>
      <ThemeProvider theme={styledTheme}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  )
}

// Hook for components to access mode & toggle
export const useThemeMode = () => useContext(ThemeModeContext)

// Export a wrapper that can be used in root instead of ThemeProvider directly
export const AppThemeProvider = ({ children }) => {
  return <ThemeModeProvider>{children}</ThemeModeProvider>
}

