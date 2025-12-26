import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import VideoItemDetails from './components/VideoItemDetails'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'

import ThemeContext from './context/ThemeContext'

import './App.css'

// Replace your code here
class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isDarkTheme: false,
      savedVideos: [],
      likedVideos: [],
      dislikedVideos: [],
      activeTab: this.getActiveTabFromPath(),
    }
  }

  getActiveTabFromPath = () => {
    const {pathname} = window.location

    if (pathname === '/trending') {
      return 'TRENDING'
    }
    if (pathname === '/gaming') {
      return 'GAMING'
    }
    if (pathname === '/saved-videos') {
      return 'SAVED VIDEOS'
    }
    return 'HOME'
  }

  onChangeTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  addToSavedVideos = videoDetails => {
    const {savedVideos} = this.state

    const existingSavedVideoObject = savedVideos.find(
      item => item.id === videoDetails.id,
    )

    if (existingSavedVideoObject) {
      // Video already exist in saved videos  → keep the same savedVideos list as it is
      this.setState(prevState => ({
        savedVideos: [...prevState.savedVideos],
      }))
    } else {
      // Video doesn't exist in saved videos → add new saved video to savedVideos list
      this.setState({savedVideos: [...savedVideos, videoDetails]})
    }
  }

  removeFromSavedVideos = id => {
    this.setState(prevState => ({
      savedVideos: prevState.savedVideos.filter(item => item.id !== id),
    }))
  }

  addToLikedVideos = video => {
    this.setState(prevState => ({
      likedVideos: [...prevState.likedVideos, video],
      dislikedVideos: prevState.dislikedVideos.filter(
        each => each.id !== video.id,
      ),
    }))
  }

  removeFromLikedVideos = id => {
    this.setState(prevState => ({
      likedVideos: prevState.likedVideos.filter(each => each.id !== id),
    }))
  }

  addToDislikedVideos = video => {
    this.setState(prevState => ({
      dislikedVideos: [...prevState.dislikedVideos, video],
      likedVideos: prevState.likedVideos.filter(each => each.id !== video.id),
    }))
  }

  removeFromDislikedVideos = id => {
    this.setState(prevState => ({
      dislikedVideos: prevState.dislikedVideos.filter(each => each.id !== id),
    }))
  }

  activeTabItem = item => {
    this.setState({activeTab: item})
  }

  render() {
    const {
      isDarkTheme,
      savedVideos,
      likedVideos,
      dislikedVideos,
      activeTab,
    } = this.state

    return (
      <ThemeContext.Provider
        value={{
          isDarkTheme,
          savedVideos,
          likedVideos,
          dislikedVideos,
          addToSavedVideos: this.addToSavedVideos,
          removeFromSavedVideos: this.removeFromSavedVideos,
          addToLikedVideos: this.addToLikedVideos,
          removeFromLikedVideos: this.removeFromLikedVideos,
          addToDislikedVideos: this.addToDislikedVideos,
          removeFromDislikedVideos: this.removeFromDislikedVideos,
          activeTabItem: this.activeTabItem,
          activeTab,
          onChangeTheme: this.onChangeTheme,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </ThemeContext.Provider>
    )
  }
}

export default App
