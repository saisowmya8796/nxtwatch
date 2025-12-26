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
export const TrendingSideContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow-y: scroll;
  background-color: ${props => props.bgColor};
`
export const LogoHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 90px;
  width: 100%;
  margin: 0px;
  background-color: ${props => props.logoHeaderBg};
  padding: 10px 10px;
  @media screen and (min-width: 768px) {
    height: 100px;
    padding: 10px 20px;
  }
`
export const HeaderIconCircle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60px;
  width: 60px;
  border: none;
  border-radius: 50%;
  margin: 10px;
  background-color: ${props => props.iconBg};
  @media screen and (min-width: 768px) {
    height: 80px;
    width: 80px;
  }
`
export const HeaderText = styled.h1`
  font-size: 24px;
  font-weight: bold;
  font-family: 'Roboto';
  margin-left: 10px;
  color: ${props => props.headerTextColor};
  @media screen and (min-width: 768px) {
    font-size: 32px;
  }
`
export const VerticalVideosContainer = styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: none;
  width: 100%;
  padding: 0px;
  margin: 0px;
  background-color: ${props => props.bgColor};
  @media screen and (min-width: 576px) {
    padding: 30px;
    width: 100%;
  }
`
