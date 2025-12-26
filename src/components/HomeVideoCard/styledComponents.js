import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const VideoCardLink = styled(Link)`
  text-decoration: none;
  margin-bottom: 10px;
`
export const VideoCardContainer = styled.li`
  display: flex;
  flex-direction: column;
  width: 100%;
  list-style-type: none;
  padding-left: 0px;
  cursor: pointer;
  margin-bottom: 15px;
  background-color: transparent;
  @media screen and (min-width: 576px) {
    max-width: 330px;
    margin-right: 15px;
    margin-bottom: 15px;
  }
  @media screen and (min-width: 992px) {
    max-width: 380px;
    margin-right: 15px;
    margin-bottom: 15px;
  }
`
export const ThumbNailImage = styled.img`
  width: 100%;
`
export const VideoCardBottomContainer = styled.div`
  display: flex;
  width: 100%;
  padding-top: 10px;
`
export const ProfileImage = styled.img`
  height: 40px;
  width: 40px;
  margin-right: 10px;
`
export const VideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 10px;
  gap: 10px;
`
export const VideoTitle = styled.p`
  color: ${props => props.color};
  font-size: 16px;
  font-weight: 600;
  font-family: 'Roboto';
  margin: 0px;
`
export const VideoChannelDetails = styled.div`
  display: flex;
  flex-direction: row;
  @media screen and (min-width: 576px) {
    flex-direction: column;
  }
`
export const VideoDownText = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
  margin-right: 10px;
  @media screen and (min-width: 576px) {
    font-size: 16px;
  }
`
export const NameTimeCountContainer = styled.div`
  display: flex;
  align-items: center;
`
export const VideoCountText = styled.p`
  color: ${props => props.color};
  font-size: 14px;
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
  color: ${props => props.color};
  font-size: 14px;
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
