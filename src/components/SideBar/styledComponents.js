import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SideBarContainer = styled.div`
  background-color: ${props => props.bgColor};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
  width: 250px;
  padding: 16px;
  position: relative;
  z-index: 100;
  transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;

  @media screen and (max-width: 767px) {
    position: fixed;
    top: 0;
    left: 0;
    width: 70%;
    max-width: 300px;
    height: 100vh;
    overflow-y: auto;
    background-color: ${props => props.bgColor};
    z-index: 120;
    transform: ${props =>
      props.isVisible ? 'translateX(0)' : 'translateX(-100%)'};
    opacity: ${props => (props.isVisible ? '1' : '0')};
    pointer-events: ${props => (props.isVisible ? 'auto' : 'none')};
  }
`
export const SideItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 10px;
`

export const IconTextContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: ${props => (props.isActive ? props.itemBg : 'transparent')};
  width: 100%;
  cursor: pointer;
`
export const ItemLink = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
`
export const ItemText = styled.p`
  font-size: 15px;
  font-weight: ${props => props.fontWeight};
  font-family: 'Roboto';
  margin-left: 20px;
  color: ${props => props.color};
  width: 150px;
`
export const SideBarBottomContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5px 20px;
`
export const BottomHeadText = styled.p`
  color: ${props => props.color};
  width: 140px;
  font-size: 16px;
  font-weight: bold;
  font-family: 'Roboto';
  text-align: flex-start;
`
export const SocialMediaIconsContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 280px;
`
export const IconImage = styled.img`
  height: 40px;
  width: 40px;
  margin-right: 20px;
  cursor: pointer;
`
export const BottomText = styled.p`
  font-size: 16px;
  font-weight: 600;
  font-family: 'Roboto';
  color: ${props => props.color};
  width: 200px;
  text-align: flex-start;
`
