import styled from 'styled-components'

export const NavHeader = styled.nav`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 5px 30px;
  width: 100%;
  min-width: 350px;
  height: 80px;
  background-color: ${props => props.headerBgColor};
`
export const WebsiteLogoImg = styled.img`
  width: 110px;
  @media screen and (min-width: 768px) {
    width: 165px;
  }
`
export const ContentMobileView = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 25%;
  @media screen and (min-width: 768px) {
    display: none;
  }
`
export const ContentDesktopView = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 20%;
  @media screen and (max-width: 767px) {
    display: none;
  }
`
export const ContentListItem = styled.li`
  display: flex;
`
export const IconButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  color: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
`
export const ProfileImage = styled.img`
  height: 30px;
  width: 30px;
`

export const LogoutButton = styled.button`
  font-family: 'Roboto';
  font-weight: 600;
  font-size: 14px;
  padding: 8px 16px;
  color: ${props => props.buttonColor};
  background-color: transparent;
  border: 1px solid ${props => props.buttonColor};
  border-radius: 4px;
  cursor: pointer;
  outline: none;
`
