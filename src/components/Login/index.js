import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import ThemeContext from '../../context/ThemeContext'

import {
  LoginForm,
  Label,
  Input,
  LoginButton,
  WebsiteLogo,
  ErrorMsg,
  Container,
} from './styledComponents'

const darkThemeUrl =
  'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
const lightThemeUrl =
  'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showErrorMsg: false,
    errorMsg: '',
    showPassword: false,
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showErrorMsg: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiLoginUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiLoginUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  changeUsername = event => {
    this.setState({username: event.target.value})
  }

  changePassword = event => {
    this.setState({password: event.target.value})
  }

  onTogglePassword = () => {
    this.setState(prev => ({showPassword: !prev.showPassword}))
  }

  render() {
    const {
      showPassword,
      showErrorMsg,
      errorMsg,
      username,
      password,
    } = this.state

    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const websiteLogoUrl = isDarkTheme ? darkThemeUrl : lightThemeUrl

          return (
            <Container>
              <LoginForm onSubmit={this.submitForm} isDarkTheme={isDarkTheme}>
                <WebsiteLogo
                  src={websiteLogoUrl}
                  alt="website logo"
                  className="website-logo"
                />
                <Label htmlFor="username">Username</Label>
                <Input
                  type="text"
                  id="username"
                  placeholder="Enter Username"
                  value={username}
                  onChange={this.changeUsername}
                />
                <Label htmlFor="password">Password</Label>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={this.changePassword}
                />
                <Input
                  type="checkbox"
                  id="checkbox"
                  onChange={this.onTogglePassword}
                />
                <Label htmlFor="checkbox">Show Password</Label>
                <LoginButton type="submit">Login</LoginButton>
                {showErrorMsg && <ErrorMsg>*{errorMsg}</ErrorMsg>}
              </LoginForm>
            </Container>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Login
