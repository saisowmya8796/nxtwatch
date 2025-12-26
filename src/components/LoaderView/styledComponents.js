import styled from 'styled-components'

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
  background-color: transparent;

  @media screen and (min-width: 768px) {
    width: 70%;
    height: 100vh;
  }
`
