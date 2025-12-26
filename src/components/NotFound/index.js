import Header from '../Header'
import SideBar from '../SideBar'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  NotFoundContainer,
  NotFoundImg,
  NotFoundHeading,
  NotFoundDesc,
} from './styledComponents'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const notFoundImg = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      const headColor = isDarkTheme ? '#ffffff' : '#000000'
      const descColor = isDarkTheme ? '#94a3b8' : '#616e7c'
      const bgColor = isDarkTheme ? '#000000' : '#ffffff'

      return (
        <div>
          <Header />
          <HomeContainer>
            <StickyContainer>
              <SideBar />
            </StickyContainer>
            <NotFoundContainer bgColor={bgColor}>
              <NotFoundImg src={notFoundImg} alt="not found" />
              <NotFoundHeading headColor={headColor}>
                Page Not Found
              </NotFoundHeading>
              <NotFoundDesc descColor={descColor}>
                We are sorry, the page you requested could not be found.
              </NotFoundDesc>
            </NotFoundContainer>
          </HomeContainer>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default NotFound
