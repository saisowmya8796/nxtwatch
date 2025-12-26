import styled from 'styled-components'

export const LoginFormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 90%;
  max-width: 1140px;
  margin: auto;
  background-color: ${props => (props.isDarkTheme ? '#313131' : '#ffffff')};
`
export const Box = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  width: 50%;
  min-width: 300px;
  max-width: 400px;
  border-radius: 12px;
  background-color: ${props => (props.isDarkTheme ? '#000000' : '#ffffff')};
  box-shadow: ${props =>
    props.isDarkTheme ? 'none' : '0px 8px 40px rgba(7, 7, 7, 0.08)'};
`
export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  width: 100%;
  background-color: transparent;
`

export const LoginWebsiteLogo = styled.img`
  width: 185px;
`
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  width: 100%;
`
export const InputLabel = styled.label`
  margin-bottom: 0px;
  font-family: 'Roboto';
  font-weight: 800;
  font-size: 12px;
  line-height: 16px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#7e858e')};
`
export const UsernameInputField = styled.input`
  background-color: transparent;
  border-radius: 2px;
  border: 1px solid ${props => (props.isDarkTheme ? '#606060' : '#909090')};
  color: ${props => (props.isDarkTheme ? '#cccccc' : ' #212121')};
  padding: 8px 16px;
  margin-top: 5px;
  font-size: 14px;
  font-family: 'Roboto';
  height: 40px;
  width: 100%;
`
export const PasswordInputField = styled.input`
  background-color: transparent;
  border-radius: 2px;
  border: 1px solid ${props => (props.isDarkTheme ? '#606060' : '#909090')};
  color: ${props => (props.isDarkTheme ? '#cccccc' : ' #212121')};
  padding: 8px 16px;
  margin-top: 5px;
  font-size: 14px;
  font-family: 'Roboto';
  height: 40px;
  width: 100%;
`
export const ShowHideContainer = styled.div`
  display: flex;
  margin-top: 10px;
`
export const CheckboxInput = styled.input`
  margin: 0px;
  border: 1px solid ${props => (props.isDarkTheme ? 'none' : '#181818')};
`
export const ShowPasswordLabel = styled.label`
  margin: 0px;
  font-family: 'Roboto';
  font-weight: 400;
  font-size: 10px;
  line-height: 16px;
  margin-left: 4px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#0f0f0f')};
`
export const LoginButton = styled.button`
  width: 100%;
  font-family: 'Roboto';
  font-weight: bold;
  font-size: 14px;
  color: #ffffff;
  background-color: #4f46e5;
  height: 40px;
  width: 100%;
  cursor: pointer;
  outline: none;
  border: none;
  border-radius: 8px;
  margin-top: 20px;
  margin-bottom: 2px;
`
export const ErrorMessage = styled.p`
  align-self: flex-start;
  color: #ff0b37;
  font-size: 12px;
  margin-top: 3px;
  margin-bottom: 0px;
  font-family: 'Roboto';
  font-size: 12px;
  line-height: 16px;
`
