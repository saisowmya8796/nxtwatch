import ThemeContext from '../../context/ThemeContext'

import {
  GamingVideoCardLink,
  GamingVideoCardContainer,
  GamingThumbNailImage,
  VideoDetailsContainer,
  GamingVideoTitle,
  VideoCountText,
} from './styledComponents'

const GamingVideoCard = props => {
  const {details} = props
  const {id, title, thumbnailUrl, viewCount} = details

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const textColor = isDarkTheme ? '#f9f9f9' : '#181818'

        return (
          <GamingVideoCardLink to={`/videos/${id}`}>
            <GamingVideoCardContainer>
              <GamingThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetailsContainer>
                <GamingVideoTitle color={textColor}>{title}</GamingVideoTitle>
                <VideoCountText>
                  {`${viewCount} Watching Worldwide`}
                </VideoCountText>
              </VideoDetailsContainer>
            </GamingVideoCardContainer>
          </GamingVideoCardLink>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default GamingVideoCard
