import ThemeContext from '../../context/ThemeContext'

import {
  NotFoundContainer,
  NotFoundImage,
  NotFoundHeading,
  NotFoundDesc,
  RetryButton,
} from './styledComponents'

const FailureView = props => {
  const {onRetry} = props

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
        const headColor = isDarkTheme ? '#ffffff' : '#000000'
        const descColor = isDarkTheme ? '#94a3b8' : '#616e7c'

        const notFoundImage = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <NotFoundContainer bgColor={bgColor}>
            <NotFoundImage src={notFoundImage} alt="failure view" />
            <NotFoundHeading headColor={headColor}>
              Oops! Something Went Wrong
            </NotFoundHeading>
            <NotFoundDesc descColor={descColor}>
              We are having some trouble to complete your request.Please try
              again.
            </NotFoundDesc>
            <RetryButton onClick={onRetry}>Retry</RetryButton>
          </NotFoundContainer>
        )
      }}
    </ThemeContext.Consumer>
  )
}
export default FailureView
