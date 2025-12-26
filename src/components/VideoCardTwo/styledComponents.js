import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const TrendingVideoCardLink = styled(Link)`
  text-decoration: none;
  margin-bottom: 10px;
`
export const TrendingVideoCardContainer = styled.li`
  display: flex;
  flex-direction: column;
  width: 100%;
  list-style-type: none;
  padding-left: 0px;
  cursor: pointer;
  margin: 10px 0px;
  background-color: transparent;
  @media screen and (min-width: 576px) {
    flex-direction: row;
    margin: 10px;
  }
`
export const ThumbNailImage = styled.img`
  width: 100%;
  min-width: 300px;
`
export const VideoCardBottomContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  margin-top: 10px;
  @media screen and (min-width: 576px) {
    align-items: flex-start;
  }
`
export const ProfileImage = styled.img`
  height: 40px;
  width: 40px;
  margin: 10px;
  @media screen and (min-width: 576px) {
    display: none;
    margin: 0px;
  }
`
export const VideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 15px;
  width: 90%;
`
export const VideoTitle = styled.p`
  color: ${props => props.color};
  font-size: 22px;
  font-weight: 500;
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 5px;
  @media screen and (max-width: 575px) {
    font-size: 18px;
  }
`
export const VideoChannelDetails = styled.div`
  display: flex;
  flex-direction: row;
  @media screen and (min-width: 576px) {
    flex-direction: column;
  }
`
export const VideoDownText = styled.p`
  color: #475569;
  font-size: 16px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
  margin-right: 10px;
  @media screen and (min-width: 576px) {
    margin-top: 5px;
    font-size: 16px;
  }
`
export const NameTimeCountContainer = styled.div`
  display: flex;
  align-items: center;
  @media screen and (min-width: 576px) {
    margin-top: 10px;
  }
`
export const VideoCountText = styled.p`
  color: #475569;
  font-size: 16px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px 10px 0px 0px;
  position: relative;

  /* dot before view count (extra-small only) */
  &::before {
    content: '•';
    margin-right: 8px;
  }

  @media screen and (min-width: 576px) {
    font-size: 16px;

    /* remove dot on small devices and above */
    &::before {
      content: '';
      margin: 0;
    }
  }
`
export const VideoTimeText = styled.p`
  color: #475569;
  font-size: 16px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
  position: relative;

  /* middle dot (always visible) */
  &::before {
    content: '•';
    margin-right: 8px;
  }

  @media screen and (min-width: 576px) {
    font-size: 16px;
  }
`
