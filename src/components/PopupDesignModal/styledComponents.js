import styled from 'styled-components'

export const PopupContainer = styled.div`
  background-color: ${props => props.bgColor};
  min-width: 320px;
  max-width: 10vw;
  padding: 24px;
  border-radius: 8px;
  margin: 0 auto;
  text-align: center;
  @media screen and (max-width: 767px) {
    min-width: 180px;
  }
`
export const PopupContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0px;
  padding: 0px;
`
export const SureLogoutText = styled.p`
  text-align: center;
  color: ${props => props.sureTextColor};
  font-size: 16px;
  margin-bottom: 24px;
`
export const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
`
export const CancelButton = styled.button`
  background-color: transparent;
  color: #7e858e;
  text-align: center;
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid ${props => props.cancelBtnBorderColor};
  cursor: pointer;
  font-weight: 500;
`
export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  text-align: center;
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  outline: none;
  cursor: pointer;
  font-weight: 500;
`
