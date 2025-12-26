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
export const SavedVideosSideContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow-y: scroll;
  background-color: ${props => props.bgColor};
`
export const LogoHeader = styled.div`
  display: flex;
  flex-direction: row;
  height: 80px;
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
export const SavedVideosContainer = styled.ul`
  display: flex;
  flex-direction: row;
  list-style-type: none;
  flex-wrap: wrap;
  background-color: ${props => props.bgColor};
`
export const NoSavedContainer = styled.div`
  background-color: transparent;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`
export const NoSavedImage = styled.img`
  width: 300px;
  margin: 20px;
  @media scren and (max-width: 768px) {
    width: 250px;
    margin: 10px;
  }
`
export const NoSavedHeading = styled.h1`
  text-align: center;
  font-size: 22px;
  font-weight: 800;
  font-family: 'Roboto';
  color: ${props => props.noSavedHeadColor};
  @media screen and (min-width: 768px) {
    font-size: 30px;
  }
`
export const NoSavedDesc = styled.p`
  text-align: center;
  color: ${props => props.noSavedDescColor};
  font-size: 18px;
  font-weight: 400;
  font-family: 'Roboto';
  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`
