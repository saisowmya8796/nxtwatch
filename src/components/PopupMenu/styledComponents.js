import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const PopupContainer = styled.div`
  width: 100%;
  max-width: 350px;
  height: 50vh;
  display: flex;
  flex-direction: column;
  outline: none;
  @media screen and (min-width: 768px) {
    display: none;
  }
`
export const SideBarContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${props => props.bgColor};
  position: fixed;
  top: 0px;
  right: 0px;
`
export const SideItemsContainer = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
`
export const IconTextContainer = styled.li`
  display: flex;
  align-items: center;
  background-color: ${props => (props.isActive ? props.itemBg : 'transparent')};
  border-radius: 4px;
  margin: 8px 0;
`
export const ItemLink = styled(Link)`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px 12px;
  text-decoration: none;
`
export const ItemText = styled.p`
  margin-left: 10px;
  color: ${props => props.color};
  font-weight: ${props => props.fontWeight};
  font-size: 16px;
  font-family: 'Roboto';
`
export const SideBarBottomContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px;
`
export const BottomHeadText = styled.p`
  color: ${props => props.color};
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: bold;
  font-family: 'Roboto';
`
export const SocialMediaIconsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`
export const IconImage = styled.img`
  width: 24px;
  height: 24px;
`
export const BottomText = styled.p`
  font-size: 12px;
  color: ${props => props.color};
  width: 80%;
  word-break: normal;
`
