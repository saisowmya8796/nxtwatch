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
export const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
  background-color: ${props => props.bgColor};
`
export const NotFoundImg = styled.img`
  width: 90%;
  max-width: 280px;
  margin: 10px;
`
export const NotFoundHeading = styled.h1`
  text-align: center;
  font-size: 22px;
  font-weight: 800;
  font-family: 'Roboto';
  color: ${props => props.headColor};
  @media screen and (min-width: 768px) {
    font-size: 30px;
  }
`
export const NotFoundDesc = styled.p`
  text-align: center;
  color: ${props => props.descColor};
  font-size: 18px;
  font-weight: 400;
  font-family: 'Roboto';
  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`
