import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import ThemeContext from '../../context/ThemeContext'

import {
  LoginFormContainer,
  Box,
  FormContainer,
  LoginWebsiteLogo,
  InputContainer,
  InputLabel,
  UsernameInputField,
  PasswordInputField,
  ShowHideContainer,
  CheckboxInput,
  ShowPasswordLabel,
  LoginButton,
  ErrorMessage,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    isPasswordChecked: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onShowHidePassword = () => {
    this.setState(prevSate => ({
      isPasswordChecked: !prevSate.isPasswordChecked,
    }))
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {
      username,
      password,
      isPasswordChecked,
      showSubmitError,
      errorMsg,
    } = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const logoImgUrl = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <LoginFormContainer isDarkTheme={isDarkTheme}>
              <Box isDarkTheme={isDarkTheme}>
                <FormContainer onSubmit={this.submitForm}>
                  <LoginWebsiteLogo src={logoImgUrl} alt="website logo" />
                  <InputContainer>
                    <InputLabel htmlFor="username" isDarkTheme={isDarkTheme}>
                      USERNAME
                    </InputLabel>
                    <UsernameInputField
                      type="text"
                      id="username"
                      value={username}
                      onChange={this.onChangeUsername}
                      placeholder="Username"
                      isDarkTheme={isDarkTheme}
                    />
                  </InputContainer>

                  <InputContainer>
                    <InputLabel htmlFor="password" isDarkTheme={isDarkTheme}>
                      PASSWORD
                    </InputLabel>
                    <PasswordInputField
                      type={isPasswordChecked ? 'text' : 'password'}
                      id="password"
                      value={password}
                      onChange={this.onChangePassword}
                      placeholder="Password"
                      isDarkTheme={isDarkTheme}
                    />
                    <ShowHideContainer>
                      <CheckboxInput
                        type="checkbox"
                        id="show-password"
                        checked={isPasswordChecked}
                        onChange={this.onShowHidePassword}
                      />
                      <ShowPasswordLabel
                        htmlFor="show-password"
                        isDarkTheme={isDarkTheme}
                      >
                        Show Password
                      </ShowPasswordLabel>
                    </ShowHideContainer>
                  </InputContainer>
                  <LoginButton type="submit">Login</LoginButton>
                  {showSubmitError && <ErrorMessage>*{errorMsg}</ErrorMessage>}
                </FormContainer>
              </Box>
            </LoginFormContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default LoginForm
