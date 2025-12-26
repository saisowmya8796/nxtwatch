import {Component} from 'react'

import {MdPlaylistAdd} from 'react-icons/md'

import Header from '../Header'
import SideBar from '../SideBar'

import VideoCardTwo from '../VideoCardTwo'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  SavedVideosSideContainer,
  LogoHeader,
  HeaderIconCircle,
  HeaderText,
  SavedVideosContainer,
  NoSavedContainer,
  NoSavedImage,
  NoSavedHeading,
  NoSavedDesc,
} from './styledComponents'

class SavedVideos extends Component {
  renderSavedVideos = () => (
    <ThemeContext.Consumer>
      {value => {
        const {savedVideos, isDarkTheme} = value

        const isVideosAvailable = savedVideos.length !== 0

        const logoHeaderBg = isDarkTheme ? ' #231f20' : '#e2e8f0'
        const iconBg = isDarkTheme ? '#0f0f0f' : '#94a3b8'
        const headerTextColor = isDarkTheme ? '#f9f9f9' : '#181818'
        const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'

        const noSavedDescColor = isDarkTheme ? '#f1f1f1' : '#909090'

        return isVideosAvailable ? (
          <>
            <LogoHeader logoHeaderBg={logoHeaderBg}>
              <HeaderIconCircle iconBg={iconBg}>
                <MdPlaylistAdd size={20} color="#ff0000" />
              </HeaderIconCircle>
              <HeaderText headerTextColor={headerTextColor}>
                Saved Videos
              </HeaderText>
            </LogoHeader>
            <SavedVideosContainer bgColor={bgColor}>
              {savedVideos.map(each => (
                <VideoCardTwo key={each.id} details={each} />
              ))}
            </SavedVideosContainer>
          </>
        ) : (
          <NoSavedContainer bgColor={bgColor}>
            <NoSavedImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
              alt="no saved videos"
            />
            <NoSavedHeading noSavedHeadColor={headerTextColor}>
              No saved videos found
            </NoSavedHeading>
            <NoSavedDesc noSavedDescColor={noSavedDescColor}>
              You can save your videos while watching them.
            </NoSavedDesc>
          </NoSavedContainer>
        )
      }}
    </ThemeContext.Consumer>
  )

  render() {
    return (
      <div>
        <Header />
        <HomeContainer>
          <StickyContainer>
            <SideBar />
          </StickyContainer>
          <SavedVideosSideContainer data-testid="savedVideos">
            {this.renderSavedVideos()}
          </SavedVideosSideContainer>
        </HomeContainer>
      </div>
    )
  }
}

export default SavedVideos
