import {Component} from 'react'

import Cookies from 'js-cookie'

import {HiFire} from 'react-icons/hi'

import Header from '../Header'
import SideBar from '../SideBar'
import VideoCardTwo from '../VideoCardTwo'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  TrendingSideContainer,
  LogoHeader,
  HeaderIconCircle,
  HeaderText,
  VerticalVideosContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    searchedVideos: [],
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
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
        viewCount: each.view_count,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        channel: {
          name: each.channel.name,
          profileImageUrl: each.channel.profile_image_url,
        },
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

  renderFailureView = () => <FailureView onRetry={this.getTrendingVideos} />

  renderTrendingVideos = () => {
    const {searchedVideos} = this.state

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const logoHeaderBg = isDarkTheme ? '#181818' : '#e2e8f0'
          const iconBg = isDarkTheme ? '#0f0f0f' : '#94a3b8'
          const headerTextColor = isDarkTheme ? '#f9f9f9' : '#181818'
          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'

          return (
            <>
              <LogoHeader logoHeaderBg={logoHeaderBg}>
                <HeaderIconCircle iconBg={iconBg}>
                  <HiFire size={20} color="#ff0000" />
                </HeaderIconCircle>
                <HeaderText headerTextColor={headerTextColor}>
                  Trending
                </HeaderText>
              </LogoHeader>
              <VerticalVideosContainer bgColor={bgColor}>
                {searchedVideos.map(each => (
                  <VideoCardTwo key={each.id} details={each} />
                ))}
              </VerticalVideosContainer>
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
        return this.renderTrendingVideos()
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
          <TrendingSideContainer data-testid="trending">
            {this.renderAllVideos()}
          </TrendingSideContainer>
        </HomeContainer>
      </div>
    )
  }
}

export default Trending
