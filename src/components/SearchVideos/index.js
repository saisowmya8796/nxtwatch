import {Component} from 'react'

import Cookies from 'js-cookie'

import {AiOutlineSearch} from 'react-icons/ai'

import HomeVideoCard from '../HomeVideoCard'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import ThemeContext from '../../context/ThemeContext'

import {
  SearchVideosContainer,
  SearchInputContainer,
  SearchInput,
  SearchIconButton,
  VideosContainer,
  NoSearchResultsContainer,
  NoSearchResultImage,
  NoSearchResultHeading,
  NoSearchResultDesc,
  Retry,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class SearchVideos extends Component {
  state = {
    searchInput: '',
    searchValue: '',
    apiStatus: apiStatusConstants.initial,
    searchedVideos: [],
  }

  componentDidMount() {
    this.getSearchedVideos()
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnterSearch = event => {
    if (event.key === 'Enter') {
      const {searchInput} = this.state
      this.setState({searchValue: searchInput}, this.getSearchedVideos)
    }
  }

  onClickSearchButton = () => {
    const {searchInput} = this.state
    this.setState({searchValue: searchInput}, this.getSearchedVideos)
  }

  getSearchedVideos = async () => {
    const {searchValue} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchValue}`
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

  renderFailureView = () => <FailureView onRetry={this.getSearchedVideos} />

  renderHomeVideos = () => {
    const {searchInput, searchedVideos} = this.state

    const isVideosAvailable = searchedVideos.length !== 0

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const iconBg = isDarkTheme ? ' #606060' : '#cccccc'

          const headColor = isDarkTheme ? '#ffffff' : '#000000'
          const descColor = isDarkTheme ? '#94a3b8' : '#616e7c'

          return (
            <SearchVideosContainer>
              <SearchInputContainer>
                <SearchInput
                  type="search"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.onChangeSearchInput}
                  onKeyDown={this.onEnterSearch}
                />
                <SearchIconButton
                  type="button"
                  data-testid="searchButton"
                  iconBg={iconBg}
                  onClick={this.onClickSearchButton}
                >
                  <AiOutlineSearch size={20} color="#383838" />
                </SearchIconButton>
              </SearchInputContainer>

              {isVideosAvailable ? (
                <VideosContainer>
                  {searchedVideos.map(each => (
                    <HomeVideoCard key={each.id} details={each} />
                  ))}
                </VideosContainer>
              ) : (
                <NoSearchResultsContainer>
                  <NoSearchResultImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                    className="no-products-img"
                    alt="no videos"
                  />
                  <NoSearchResultHeading headColor={headColor}>
                    No Search results found
                  </NoSearchResultHeading>
                  <NoSearchResultDesc descColor={descColor}>
                    Try different key words or remove search filter
                  </NoSearchResultDesc>
                  <Retry onClick={this.getSearchedVideos}>Retry</Retry>
                </NoSearchResultsContainer>
              )}
            </SearchVideosContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  renderAllVideos = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderHomeVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return <>{this.renderAllVideos()}</>
  }
}

export default SearchVideos
