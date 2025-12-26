import {Component} from 'react'

import Cookies from 'js-cookie'

import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import SideBar from '../SideBar'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import GamingVideoCard from '../GamingVideoCard'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  GamingSideContainer,
  LogoHeader,
  HeaderIconCircle,
  HeaderText,
  VideosContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Gaming extends Component {
  state = {
    searchedVideos: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))

      this.setState({
        searchedVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoadingView = () => <LoaderView />

  renderFailureView = () => <FailureView onRetry={this.getGamingVideos} />

  renderGamingVideos = () => {
    const {searchedVideos} = this.state

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const logoHeaderBg = isDarkTheme ? ' #231f20' : '#e2e8f0'
          const iconBg = isDarkTheme ? '#0f0f0f' : '#94a3b8'
          const headerTextColor = isDarkTheme ? '#f9f9f9' : '#181818'
          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'

          return (
            <>
              <LogoHeader logoHeaderBg={logoHeaderBg}>
                <HeaderIconCircle iconBg={iconBg}>
                  <SiYoutubegaming size={20} color="#ff0000" />
                </HeaderIconCircle>
                <HeaderText headerTextColor={headerTextColor}>
                  Gaming
                </HeaderText>
              </LogoHeader>
              <VideosContainer bgColor={bgColor}>
                {searchedVideos.map(each => (
                  <GamingVideoCard key={each.id} details={each} />
                ))}
              </VideosContainer>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  renderAllVideos = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderGamingVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        <HomeContainer>
          <StickyContainer>
            <SideBar />
          </StickyContainer>
          <GamingSideContainer data-testid="gaming">
            {this.renderAllVideos()}
          </GamingSideContainer>
        </HomeContainer>
      </div>
    )
  }
}

export default Gaming
