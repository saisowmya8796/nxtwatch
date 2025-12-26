import styled from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100vw;
`
export const StickyContainer = styled.div`
  position: sticky;
  position: -webkit-sticky;
  top: 0;
  height: 100vh;
`
export const BannerImageContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  max-width: 1240px;
  height: 250px;
  padding: 50px;
`
export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`
export const NxtWatchLogoImage = styled.img`
  width: 250px;
`
export const PremiumText = styled.p`
  color: #181818;
  font-size: 20px;
  font-weight: 400;
  font-family: 'Roboto';
  width: 320px;
  @media screen and (max-width: 575px) {
    width: 250px;
  }
`
export const GetItNowButton = styled.button`
  background-color: transparent;
  border: 1px solid #181818;
  padding: 5px;
  color: #181818;
  font-size: 14px;
  font-weight: 500;
  font-family: 'Roboto';
  width: 130px;
  outline: none;
  cursor: pointer;
`
export const CloseButton = styled.button`
  align-self: flex-start;
  background-color: transparent;
  border: none;
  margin-left: 10px;
  outline: none;
  cursor: pointer;
`
export const HomeSideContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${props => props.bgColor};
`
