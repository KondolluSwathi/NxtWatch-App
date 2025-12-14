import {Link} from 'react-router-dom'
import {FiMoon, FiSun} from 'react-icons/fi'
import ThemeContext from '../../context/ThemeContext'
import PopupDesign from '../PopupDesign'

import {
  WebsiteLogo,
  LogoutProfileContainer,
  Profile,
  LogoAndProfileContainer,
  ThemeButton,
} from './styledComponents'

const Header = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value
      const darkThemeLogo =
        'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
      const lightThemeLogo =
        'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      const websiteLogo = isDarkTheme ? darkThemeLogo : lightThemeLogo

      const onClickToggleTheme = () => {
        toggleTheme()
      }

      return (
        <LogoAndProfileContainer isDarkTheme={isDarkTheme}>
          <Link to="/">
            <WebsiteLogo src={websiteLogo} alt="website logo" />
          </Link>
          <LogoutProfileContainer>
            <ThemeButton
              type="button"
              isDarkTheme={isDarkTheme}
              onClick={onClickToggleTheme}
              data-testid="theme"
            >
              {isDarkTheme ? <FiSun size={22} /> : <FiMoon size={22} />}
            </ThemeButton>
            <Profile
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <PopupDesign />
          </LogoutProfileContainer>
        </LogoAndProfileContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default Header
