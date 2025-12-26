import {Component} from 'react'

import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'

import {RiPlayListAddFill} from 'react-icons/ri'

import Header from '../Header'
import SideBar from '../SideBar'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  VideoDetailsSideContainer,
  PlayerContainer,
  VideoItemDetailsTextContainer,
  VideoItemDetailsTitle,
  VideoItemDetailsContainer,
  CountTimeContainer,
  VideoCountText,
  VideoTimeText,
  LikeDislikeSaveIconsContainer,
  IconContainer,
  IconText,
  HorizontalLine,
  ChannelContainer,
  ProfileLogoContainer,
  ProfileLogo,
  ChannelDetailsContainer,
  ChannelName,
  ChannelSubscribers,
  ChannelDesc,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.initial,
    isVideoSaved: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = {
        id: fetchedData.video_details.id,
        title: fetchedData.video_details.title,
        videoUrl: fetchedData.video_details.video_url,
        thumbnailUrl: fetchedData.video_details.thumbnail_url,
        viewCount: fetchedData.video_details.view_count,
        publishedAt: fetchedData.video_details.published_at,
        description: fetchedData.video_details.description,
        channel: {
          name: fetchedData.video_details.channel.name,
          profileImageUrl: fetchedData.video_details.channel.profile_image_url,
          subscriberCount: fetchedData.video_details.channel.subscriber_count,
        },
      }

      this.setState(
        {
          videoDetails: updatedData,
          apiStatus: apiStatusConstants.success,
        },
        this.checkIfVideoAlreadySaved,
      )
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  checkIfVideoAlreadySaved = () => {
    this.setState(prev => ({...prev})) // trigger rerender to access context below
  }

  renderSpecificVideoDetails = () => {
    const {videoDetails} = this.state
    const {
      title,
      channel,
      description,
      viewCount,
      publishedAt,
      videoUrl,
    } = videoDetails
    const {name, profileImageUrl, subscriberCount} = channel

    return (
      <ThemeContext.Consumer>
        {value => {
          const {
            isDarkTheme,
            savedVideos,
            addToSavedVideos,
            removeFromSavedVideos,
            likedVideos,
            dislikedVideos,
            addToLikedVideos,
            removeFromLikedVideos,
            addToDislikedVideos,
            removeFromDislikedVideos,
          } = value

          const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'

          const isLiked = likedVideos.some(each => each.id === videoDetails.id)

          const isDisliked = dislikedVideos.some(
            each => each.id === videoDetails.id,
          )

          const isAlreadySaved = savedVideos.some(
            each => each.id === videoDetails.id,
          )

          const actualSavedState = isAlreadySaved

          const onClickLikeButton = () => {
            if (isLiked) {
              removeFromLikedVideos(videoDetails.id)
            } else {
              addToLikedVideos(videoDetails)
            }
          }

          const onClickDislikeButton = () => {
            if (isDisliked) {
              removeFromDislikedVideos(videoDetails.id)
            } else {
              addToDislikedVideos(videoDetails)
            }
          }

          const onClickSaveButton = () => {
            if (isAlreadySaved) {
              removeFromSavedVideos(videoDetails.id)
              this.setState({isVideoSaved: false})
            } else {
              addToSavedVideos(videoDetails)
              this.setState({isVideoSaved: true})
            }
          }

          const textColor = isDarkTheme ? '#f9f9f9' : '#181818'

          const likeColor = isLiked ? '#2563eb' : '#64748b'
          const dislikeColor = isDisliked ? '#2563eb' : '#64748b'
          const saveColor = isAlreadySaved ? '#4f46e5' : '#64748b'

          const descColor = isDarkTheme ? '#f9f9f9' : ' #424242'

          return (
            <div>
              <Header />
              <HomeContainer>
                <StickyContainer>
                  <SideBar />
                </StickyContainer>
                <VideoDetailsSideContainer
                  data-testid="videoItemDetails"
                  bgColor={bgColor}
                >
                  <PlayerContainer>
                    <ReactPlayer url={videoUrl} controls width="100%" />
                  </PlayerContainer>
                  <VideoItemDetailsTextContainer>
                    <VideoItemDetailsTitle textColor={textColor}>
                      {title}
                    </VideoItemDetailsTitle>
                    <VideoItemDetailsContainer>
                      <CountTimeContainer>
                        <VideoCountText>{viewCount} views</VideoCountText>
                        <VideoTimeText>
                          {formatDistanceToNow(new Date(publishedAt), {
                            addSuffix: true,
                          })}
                        </VideoTimeText>
                      </CountTimeContainer>

                      <LikeDislikeSaveIconsContainer>
                        <IconContainer
                          type="button"
                          onClick={onClickLikeButton}
                        >
                          <AiOutlineLike size={20} color={likeColor} />
                          <IconText color={likeColor}>Like</IconText>
                        </IconContainer>

                        <IconContainer
                          type="button"
                          onClick={onClickDislikeButton}
                        >
                          <AiOutlineDislike size={20} color={dislikeColor} />
                          <IconText color={dislikeColor}>Dislike</IconText>
                        </IconContainer>

                        <IconContainer
                          type="button"
                          aria-label={actualSavedState ? 'Saved' : 'Save'}
                          onClick={onClickSaveButton}
                        >
                          <RiPlayListAddFill size={20} color={saveColor} />
                          <IconText color={saveColor}>
                            {actualSavedState ? 'Saved' : 'Save'}
                          </IconText>
                        </IconContainer>
                      </LikeDislikeSaveIconsContainer>
                    </VideoItemDetailsContainer>

                    <HorizontalLine />

                    <ChannelContainer>
                      <ProfileLogoContainer>
                        <ProfileLogo src={profileImageUrl} alt="channel logo" />
                      </ProfileLogoContainer>
                      <ChannelDetailsContainer>
                        <ChannelName textColor={textColor}>{name}</ChannelName>
                        <ChannelSubscribers>
                          {subscriberCount} subscribers
                        </ChannelSubscribers>
                        <ChannelDesc descColor={descColor}>
                          {description}
                        </ChannelDesc>
                      </ChannelDetailsContainer>
                    </ChannelContainer>
                  </VideoItemDetailsTextContainer>
                </VideoDetailsSideContainer>
              </HomeContainer>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  renderLoadingView = () => <LoaderView />

  renderFailureView = () => <FailureView onRetry={this.getVideoDetails} />

  renderAllVideos = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSpecificVideoDetails()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return <>{this.renderAllVideos()}</>
  }
}
export default VideoItemDetails
