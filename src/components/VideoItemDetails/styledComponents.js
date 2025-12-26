import styled from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100vw;
`
export const StickyContainer = styled.div`
  position: sticky;
  position: -webkit-sticky;
`
export const VideoDetailsSideContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow-y: scroll;
  background-color: ${props => props.bgColor};
`
export const PlayerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
`
export const VideoItemDetailsTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  width: 100%;
`
export const VideoItemDetailsTitle = styled.p`
  color: ${props => props.textColor};
  font-size: 18px;
  font-weight: 500;
  font-family: 'Roboto';
  margin: 0px;
`
export const VideoItemDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  @media screen and (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`
export const CountTimeContainer = styled.div`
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
  @media screen and (min-width: 576px) {
    font-size: 16px;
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
export const LikeDislikeSaveIconsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`
export const IconContainer = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 15px;
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  padding: 0px;
`
export const IconText = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-weight: 500;
  font-family: Roboto;
  margin-left: 10px;
`
export const HorizontalLine = styled.hr`
  background-color: #181818;
  color: #181818;
  width: 100%;
`
export const ChannelContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin-top: 20px;
`
export const ProfileLogoContainer = styled.div`
  background-color: transparent;
  width: 80px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`
export const ProfileLogo = styled.img`
  height: 50px;
  width: 50px;
`
export const ChannelDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-left: 20px;
`
export const ChannelName = styled.p`
  color: ${props => props.textColor};
  font-size: 18px;
  font-weight: 400;
  font-family: 'Roboto';
  margin: 0px;
`
export const ChannelSubscribers = styled.p`
  color: #475569;
  font-size: 14px;
  font-weight: 400;
  font-family: 'Roboto';
  margin: 0px;
`
export const ChannelDesc = styled.p`
  display: block;
  color: ${props => props.descColor};
  font-size: 18px;
  font-weight: 400;
  font-family: 'Roboto';
  margin-top: 10px 0px;
  @media screen and (max-width: 767px) {
    margin-left: -60px;
  }
`
