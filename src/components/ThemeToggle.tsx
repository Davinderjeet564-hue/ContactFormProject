import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeContext'

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <button 
      className={`mr-5 w-14 h-8 ${isDark ? 'bg-indigo-600' : 'bg-gray-400'} rounded-full p-1 transition-colors duration-300 focus:outline-none cursor-pointer flex items-center shadow-inner`}
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      <div 
        className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isDark ? 'translate-x-6' : 'translate-x-0'}`}
      />
    </button>
  )
}

export default ThemeToggle