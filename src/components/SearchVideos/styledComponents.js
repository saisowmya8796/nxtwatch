import styled from 'styled-components'

export const SearchVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 30px;
  @media screen and (max-width: 767px) {
    padding: 10px;
  }
`
export const SearchInputContainer = styled.div`
  display: flex;
  position: relative;
  width: 50%;
  margin-bottom: 10px;
  @media screen and (max-width: 767px) {
    width: 100%;
  }
`
export const SearchInput = styled.input`
  width: 90%;
  padding: 10px;
  margin: 0px;
  background-color: transparent;
  border: 1px solid #909090;
  outline: none;
  cursor: pointer;
`
export const SearchIconButton = styled.button`
  width: 10%;
  padding: 0px;
  margin: 0px;
  background-color: ${props => props.iconBg};
  border: 1px solid #909090;
  outline: none;
  cursor: pointer;
`
export const VideosContainer = styled.ul`
  display: flex;
  flex-direction: row;
  list-style-type: none;
  flex-wrap: wrap;
  padding-left: 0px;
`
export const NoSearchResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90vh;
  background-color: transparent;
`
export const NoSearchResultImage = styled.img`
  width: 300px;
  margin: 20px;
  @media screen and (max-width: 767px) {
    width: 250px;
    margin: 10px;
  }
`
export const NoSearchResultHeading = styled.h1`
  text-align: center;
  font-size: 22px;
  font-weight: 800;
  font-family: 'Roboto';
  color: ${props => props.headColor};
  @media screen and (min-width: 768px) {
    font-size: 30px;
  }
`
export const NoSearchResultDesc = styled.p`
  text-align: center;
  color: ${props => props.descColor};
  font-size: 18px;
  font-weight: 400;
  font-family: 'Roboto';
  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`
export const Retry = styled.button`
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
