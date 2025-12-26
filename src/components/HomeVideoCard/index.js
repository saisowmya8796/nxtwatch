import {formatDistanceToNow} from 'date-fns'

import ThemeContext from '../../context/ThemeContext'

import {
  VideoCardLink,
  VideoCardContainer,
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

const HomeVideoCard = props => {
  const {details} = props
  const {id, title, channel, thumbnailUrl, publishedAt, viewCount} = details
  const {name, profileImageUrl} = channel

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const textColor = isDarkTheme ? '#f9f9f9' : '#181818'
        const downText = isDarkTheme ? '#475569' : '#606060'

        return (
          <VideoCardLink to={`/videos/${id}`}>
            <VideoCardContainer>
              <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoCardBottomContainer>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <VideoDetailsContainer>
                  <VideoTitle color={textColor}>{title}</VideoTitle>
                  <VideoChannelDetails>
                    <VideoDownText color={downText}>{name}</VideoDownText>
                    <NameTimeCountContainer>
                      <VideoCountText color={downText}>
                        {viewCount}
                      </VideoCountText>
                      <VideoTimeText color={downText}>
                        {formatDistanceToNow(new Date(publishedAt), {
                          addSuffix: true,
                        })}
                      </VideoTimeText>
                    </NameTimeCountContainer>
                  </VideoChannelDetails>
                </VideoDetailsContainer>
              </VideoCardBottomContainer>
            </VideoCardContainer>
          </VideoCardLink>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default HomeVideoCard

/* <VideoTimeText>• {formatDistanceToNow(new Date(publishedAt), { addSuffix: true })}</VideoTimeText> */
/* alt + 0149 (use number keypad) for dot */
