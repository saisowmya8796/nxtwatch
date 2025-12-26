import styled from 'styled-components'

export const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: ${props => props.bgColor};
`

export const NotFoundImage = styled.img`
  width: 300px;
  margin: 20px;
  @media scren and (max-width: 768px) {
    width: 250px;
    margin: 10px;
  }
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
export const RetryButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background-color: #4f46e5;
  color: #ffffff;
  font-family: 'Roboto';
  padding: 10px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  margin-bottom: 10px;
`
