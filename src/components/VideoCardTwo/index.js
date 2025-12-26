import {formatDistanceToNow} from 'date-fns'

import ThemeContext from '../../context/ThemeContext'

import {
  TrendingVideoCardLink,
  TrendingVideoCardContainer,
  ThumbNailImage,
  VideoCardBottomContainer,
  ProfileImage,
  VideoDetailsContainer,
  VideoTitle,
  VideoChannelDetails,
  VideoDownText,
  NameTimeCountContainer,
  VideoCountText,
  VideoTimeText,
} from './styledComponents'

const VideoCardTwo = props => {
  const {details} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = details
  const {name, profileImageUrl} = channel

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const textColor = isDarkTheme ? '#f9f9f9' : '#181818'

        return (
          <TrendingVideoCardLink to={`/videos/${id}`}>
            <TrendingVideoCardContainer>
              <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoCardBottomContainer>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <VideoDetailsContainer>
                  <VideoTitle color={textColor}>{title}</VideoTitle>
                  <VideoChannelDetails>
                    <VideoDownText>{name}</VideoDownText>
                    <NameTimeCountContainer>
                      <VideoCountText>{viewCount}</VideoCountText>
                      <VideoTimeText>
                        {formatDistanceToNow(new Date(publishedAt), {
                          addSuffix: true,
                        })}
                      </VideoTimeText>
                    </NameTimeCountContainer>
                  </VideoChannelDetails>
                </VideoDetailsContainer>
              </VideoCardBottomContainer>
            </TrendingVideoCardContainer>
          </TrendingVideoCardLink>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default VideoCardTwo
