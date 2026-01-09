import React, { useEffect } from 'react'

const ThemeToggleBtn = ({theme, setTheme}) => {

   useEffect(() => {

    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
   },[])


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])
      
  return (
    <button 
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="focus:outline-none"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        <img 
          src='/img/sun.png' 
          className='size-8 p-1.5 border border-gray-500 rounded-full transition-all cursor-pointer bg-white' 
          alt='Sun Icon' 
        />
      ) : (
        <img 
          src='/img/dark.png'
          className='size-8 p-1.5 border border-gray-500 rounded-full transition-all cursor-pointer' 
          alt='Moon Icon' 
        />
      )}
    </button>
  )
}

export default ThemeToggleBtn