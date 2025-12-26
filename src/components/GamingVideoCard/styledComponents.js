import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const GamingVideoCardLink = styled(Link)`
  text-decoration: none;
  margin-bottom: 10px;
`
export const GamingVideoCardContainer = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 200px;
  height: 280px;
  list-style-type: none;
  padding-left: 0px;
  cursor: pointer;
  outline: none;
  margin: 15px;
  background-color: transparent;
  @media screen and (min-width: 576px) {
    width: 190px;
    height: 260px;
  }
  @media screen and (min-width: 768px) {
    width: 250px;
    height: 370px;
  }
`
export const GamingThumbNailImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: fill;
  border-radius: 12px;
  margin-bottom: 10px;
  @media screen and (min-width: 576px) {
    height: 280px;
  }
  @media screen and (min-width: 768px) {
    height: 320px;
  }
`
export const VideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`
export const GamingVideoTitle = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
  margin-bottom: 8px;
`
export const VideoCountText = styled.p`
  color: #475569;
  font-size: 14px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
  width: 100%;
  @media screen and (max-width: 575px) {
    width: 50%;
    word-break: normal;
  }
`
