import React from 'react'

const ThemeContext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  likedVideos: [],
  dislikedVideos: [],
  addToSavedVideos: () => {},
  removeFromSavedVideos: () => {},
  addToLikedVideos: () => {},
  removeFromLikedVideos: () => {},
  addToDislikedVideos: () => {},
  removeFromDislikedVideos: () => {},
  activeTab: 'HOME',
  activeTabItem: () => {},
  onChangeTheme: () => {},
})

export default ThemeContext
