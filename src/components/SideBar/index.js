import {Component} from 'react'

import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'

import ThemeContext from '../../context/ThemeContext'

import {
  SideBarContainer,
  SideItemsContainer,
  IconTextContainer,
  ItemLink,
  ItemText,
  SideBarBottomContainer,
  BottomHeadText,
  SocialMediaIconsContainer,
  IconImage,
  BottomText,
} from './styledComponents'

class SideBar extends Component {
  renderStatusItems = () => {
    const {close} = this.props

    return (
      <ThemeContext.Consumer>
        {value => {
          const {activeTabItem, activeTab, isDarkTheme} = value

          const onClickHomeTabItem = () => {
            activeTabItem('HOME')
          }

          const onClickTrendingTabItem = () => {
            activeTabItem('TRENDING')
          }

          const onClickGamingTabItem = () => {
            activeTabItem('GAMING')
          }

          const onClickSavedVideosTabItem = () => {
            activeTabItem('SAVED VIDEOS')
          }

          const bgColor = isDarkTheme ? '#212121' : '#ffffff'
          const itemBg = isDarkTheme ? '#606060' : '#e2e8f0'
          const textColor = isDarkTheme ? '#f9f9f9' : '#181818'
          const notActiveText = isDarkTheme ? '#909090' : '#64748b'
          const iconColor = '#64748b'

          return (
            <SideBarContainer bgColor={bgColor}>
              <SideItemsContainer>
                <IconTextContainer
                  isActive={activeTab === 'HOME'}
                  itemBg={itemBg}
                  onClick={onClickHomeTabItem}
                >
                  <ItemLink to="/" onClick={() => close && close()}>
                    <AiFillHome
                      size={12}
                      color={activeTab === 'HOME' ? '#ff0000' : iconColor}
                    />
                    <ItemText
                      isActive={activeTab === 'HOME'}
                      fontWeight={activeTab === 'HOME' ? 'bold' : '400'}
                      color={activeTab === 'HOME' ? textColor : notActiveText}
                    >
                      Home
                    </ItemText>
                  </ItemLink>
                </IconTextContainer>

                <IconTextContainer
                  isActive={activeTab === 'TRENDING'}
                  itemBg={itemBg}
                  onClick={onClickTrendingTabItem}
                >
                  <ItemLink to="/trending" onClick={() => close && close()}>
                    <HiFire
                      size={12}
                      color={activeTab === 'TRENDING' ? '#ff0000' : iconColor}
                    />
                    <ItemText
                      isActive={activeTab === 'TRENDING'}
                      fontWeight={activeTab === 'TRENDING' ? 'bold' : '400'}
                      color={
                        activeTab === 'TRENDING' ? textColor : notActiveText
                      }
                    >
                      Trending
                    </ItemText>
                  </ItemLink>
                </IconTextContainer>

                <IconTextContainer
                  isActive={activeTab === 'GAMING'}
                  itemBg={itemBg}
                  onClick={onClickGamingTabItem}
                >
                  <ItemLink to="/gaming" onClick={() => close && close()}>
                    <SiYoutubegaming
                      size={12}
                      color={activeTab === 'GAMING' ? '#ff0000' : iconColor}
                    />
                    <ItemText
                      isActive={activeTab === 'GAMING'}
                      fontWeight={activeTab === 'GAMING' ? 'bold' : '400'}
                      color={activeTab === 'GAMING' ? textColor : notActiveText}
                    >
                      Gaming
                    </ItemText>
                  </ItemLink>
                </IconTextContainer>

                <IconTextContainer
                  isActive={activeTab === 'SAVED VIDEOS'}
                  itemBg={itemBg}
                  onClick={onClickSavedVideosTabItem}
                >
                  <ItemLink to="/saved-videos" onClick={() => close && close()}>
                    <MdPlaylistAdd
                      size={12}
                      color={
                        activeTab === 'SAVED VIDEOS' ? '#ff0000' : iconColor
                      }
                    />
                    <ItemText
                      isActive={activeTab === 'SAVED VIDEOS'}
                      fontWeight={activeTab === 'SAVED VIDEOS' ? 'bold' : '400'}
                      color={
                        activeTab === 'SAVED VIDEOS' ? textColor : notActiveText
                      }
                    >
                      Saved videos
                    </ItemText>
                  </ItemLink>
                </IconTextContainer>
              </SideItemsContainer>

              <SideBarBottomContainer>
                <BottomHeadText color={textColor}>CONTACT US</BottomHeadText>
                <SocialMediaIconsContainer>
                  <IconImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <IconImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                  />
                  <IconImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </SocialMediaIconsContainer>
                <BottomText color={textColor}>
                  Enjoy! Now to see your channels and recommendations!
                </BottomText>
              </SideBarBottomContainer>
            </SideBarContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  render() {
    return <>{this.renderStatusItems()}</>
  }
}

export default SideBar
