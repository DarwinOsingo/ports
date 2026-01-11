import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export function Header() {
  const { isDark, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-dark-950 border-b border-dark-200 dark:border-dark-800 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div>
          <a 
            href="#landing" 
            className="text-xl font-bold text-dark-950 dark:text-dark-50 hover:text-dark-700 dark:hover:text-dark-200"
            onClick={() => setMobileMenuOpen(false)}
          >
            Darwin
          </a>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#projects" className="text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 transition-colors">
            Projects
          </a>
          <a href="#stack" className="text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 transition-colors">
            Stack
          </a>
          <a href="#about" className="text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 transition-colors">
            About
          </a>
          <a href="#contact" className="text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 transition-colors">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-900 dark:text-dark-100 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 6.464l.707-.707a1 1 0 001.414-1.414l-.707-.707zM3 11a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-900 dark:text-dark-100 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="hidden md:block p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-900 dark:text-dark-100 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 6.464l.707-.707a1 1 0 001.414-1.414l-.707-.707zM3 11a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-dark-200 dark:border-dark-800 px-4 py-4 space-y-3 bg-dark-50 dark:bg-dark-900">
          <a 
            href="#projects" 
            className="block text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Projects
          </a>
          <a 
            href="#stack" 
            className="block text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Stack
          </a>
          <a 
            href="#about" 
            className="block text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </a>
          <a 
            href="#contact" 
            className="block text-sm text-dark-600 dark:text-dark-400 hover:text-dark-950 dark:hover:text-dark-50 py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  )
}
