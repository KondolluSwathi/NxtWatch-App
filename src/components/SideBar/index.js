import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'

import {
  SideBarContainer,
  NavbarItemsContainer,
  NavbarItem,
  ContactUsContainer,
  ContactUsHeading,
  ContactUsText,
  IconsContainer,
  IconImage,
} from './styledComponents'

const SideBar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      return (
        <SideBarContainer isDarkTheme={isDarkTheme}>
          <NavbarItemsContainer>
            <NavbarItem>
              <Link to="/">Home</Link>
            </NavbarItem>
            <NavbarItem>
              <Link to="/trending">Trending</Link>
            </NavbarItem>
            <NavbarItem>
              <Link to="/gaming">Gaming</Link>
            </NavbarItem>
            <NavbarItem>
              <Link to="/saved-videos">Saved Videos</Link>
            </NavbarItem>
          </NavbarItemsContainer>
          <ContactUsContainer>
            <ContactUsHeading>CONTACT US</ContactUsHeading>
            <IconsContainer>
              <IconImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <IconImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <IconImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </IconsContainer>
            <ContactUsText>
              Enjoy! Now to see your channels and recommendations!
            </ContactUsText>
          </ContactUsContainer>
        </SideBarContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default SideBar
