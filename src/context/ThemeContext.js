import React from 'react'

const ThemeContext = React.createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  savedVideosList: [],
  removeVideo: () => {},
  addVideo: () => {},
})

export default ThemeContext
