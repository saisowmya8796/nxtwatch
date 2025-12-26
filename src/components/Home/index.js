import {Component} from 'react'

import {IoMdClose} from 'react-icons/io'

import Header from '../Header'
import SideBar from '../SideBar'
import SearchVideos from '../SearchVideos'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeContainer,
  StickyContainer,
  BannerImageContainer,
  ModalContainer,
  NxtWatchLogoImage,
  PremiumText,
  GetItNowButton,
  CloseButton,
  HomeSideContainer,
} from './styledComponents'

class Home extends Component {
  state = {showBanner: true}

  onCloseBanner = () => {
    this.setState({showBanner: false})
  }

  renderHomeVideos = () => {
    const {showBanner} = this.state

    return (
      <>
        {showBanner && (
          <BannerImageContainer data-testid="banner">
            <ModalContainer>
              <NxtWatchLogoImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                alt="nxt watch logo"
              />
              <PremiumText>Buy Nxt Watch Premium plans with UPI</PremiumText>
              <GetItNowButton>GET IT NOW</GetItNowButton>
            </ModalContainer>
            <CloseButton
              type="button"
              data-testid="close"
              onClick={this.onCloseBanner}
              aria-label="close banner"
            >
              <IoMdClose size={20} color="#231f20" />
            </CloseButton>
          </BannerImageContainer>
        )}
        <SearchVideos />
      </>
    )
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const bgColor = isDarkTheme ? '#181818' : '#f9f9f9'

          return (
            <div>
              <Header />
              <HomeContainer>
                <StickyContainer>
                  <SideBar />
                </StickyContainer>
                <HomeSideContainer bgColor={bgColor} data-testid="home">
                  {this.renderHomeVideos()}
                </HomeSideContainer>
              </HomeContainer>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
