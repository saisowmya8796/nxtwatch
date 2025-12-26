import {withRouter} from 'react-router-dom'

import Popup from 'reactjs-popup'

import Cookies from 'js-cookie'

import 'reactjs-popup/dist/index.css'

import ThemeContext from '../../context/ThemeContext'

import {
  PopupContainer,
  PopupContent,
  SureLogoutText,
  ButtonContainer,
  CancelButton,
  ConfirmButton,
} from './styledComponents'

const PopupDesignModal = props => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const {trigger, history} = props

      const bgColor = isDarkTheme ? '#424242' : ' #ffffff'
      const sureTextColor = isDarkTheme ? '#f1f1f1' : '#00306e'
      const cancelBtnBorderColor = isDarkTheme ? '#f8fafc' : '#94a3b8'

      const onConfirmLogout = close => {
        Cookies.remove('jwt_token')
        close()
        history.replace('/login')
      }

      return (
        <Popup
          modal
          trigger={trigger}
          overlayStyle={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
          }}
          contentStyle={{
            background: 'transparent',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          {close => (
            <PopupContainer bgColor={bgColor}>
              <PopupContent>
                <SureLogoutText sureTextColor={sureTextColor}>
                  Are you sure, you want to logout
                </SureLogoutText>
                <ButtonContainer>
                  <CancelButton
                    cancelBtnBorderColor={cancelBtnBorderColor}
                    onClick={() => close()}
                  >
                    Cancel
                  </CancelButton>
                  <ConfirmButton onClick={() => onConfirmLogout(close)}>
                    Confirm
                  </ConfirmButton>
                </ButtonContainer>
              </PopupContent>
            </PopupContainer>
          )}
        </Popup>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(PopupDesignModal)
