import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'

import {BsMoon} from 'react-icons/bs'
import {FiSun, FiLogOut} from 'react-icons/fi'
import {GiHamburgerMenu} from 'react-icons/gi'

import PopupMenu from '../PopupMenu'
import PopupDesignModal from '../PopupDesignModal'

import ThemeContext from '../../context/ThemeContext'

import {
  NavHeader,
  WebsiteLogoImg,
  ContentMobileView,
  ContentDesktopView,
  ContentListItem,
  IconButton,
  ProfileImage,
  LogoutButton,
} from './styledComponents'

class Header extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {onChangeTheme, isDarkTheme} = value

          const headerBgColor = isDarkTheme ? '#231f20' : '#ffffff'
          const iconColor = isDarkTheme ? '#ffffff' : '#000000'
          const buttonColor = isDarkTheme ? '#ffffff' : '#3b82f6'

          const websiteLogo = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <>
              <NavHeader headerBgColor={headerBgColor}>
                <Link to="/">
                  <WebsiteLogoImg src={websiteLogo} alt="website logo" />
                </Link>

                <ContentMobileView>
                  <ContentListItem>
                    <IconButton
                      type="button"
                      onClick={onChangeTheme}
                      data-testid="theme"
                      color={iconColor}
                    >
                      {isDarkTheme ? <FiSun size={20} /> : <BsMoon size={20} />}
                    </IconButton>
                  </ContentListItem>

                  <ContentListItem>
                    <PopupMenu
                      modal
                      trigger={
                        <IconButton type="button" color={iconColor}>
                          <GiHamburgerMenu size={20} color={iconColor} />
                        </IconButton>
                      }
                    />
                  </ContentListItem>

                  <ContentListItem>
                    <IconButton type="button" color={iconColor}>
                      <PopupDesignModal trigger={<FiLogOut size={18} />} />
                    </IconButton>
                  </ContentListItem>
                </ContentMobileView>

                <ContentDesktopView>
                  <ContentListItem>
                    <IconButton
                      type="button"
                      onClick={onChangeTheme}
                      data-testid="theme"
                      color={iconColor}
                    >
                      {isDarkTheme ? <FiSun size={20} /> : <BsMoon size={20} />}
                    </IconButton>
                  </ContentListItem>

                  <ContentListItem>
                    <ProfileImage
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                      alt="profile"
                    />
                  </ContentListItem>

                  <ContentListItem>
                    <PopupDesignModal
                      trigger={
                        <LogoutButton
                          type="button"
                          data-testid="iconButton"
                          buttonColor={buttonColor}
                        >
                          Logout
                        </LogoutButton>
                      }
                    />
                  </ContentListItem>
                </ContentDesktopView>
              </NavHeader>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Header)
