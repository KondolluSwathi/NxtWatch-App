import styled from 'styled-components'

export const LogoAndProfileContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  border-bottom: 1px solid
    ${props => (props.isDarkTheme ? '#333333' : '#d7dfe9')};
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  padding: 15px 20px;
`

export const WebsiteLogo = styled.img`
  width: 150px;
  cursor: pointer;
`

export const LogoutProfileContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

export const Profile = styled.img`
  width: 35px;
  height: 35px;
  border-radius: 50%;
`

export const ThemeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#181818')};
  font-size: 20px;

  &:hover {
    opacity: 0.7;
  }
`

/* ---------- Navbar Items ----------- */

export const NavbarItemsContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 25px;
  width: 20%;
  display: flex;
  flex-direction: column;
  gap: 25px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: 15px;
  }
`

export const NavbarItem = styled.li`
  font-size: 16px;
  font-weight: 500;

  a {
    color: inherit;
    text-decoration: none;

    &:hover {
      color: #3b82f6;
    }
  }
`

/* ---------- CONTACT US SECTION ---------- */

export const ContactUsContainer = styled.div`
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid ${props => (props.isDarkTheme ? '#333333' : '#d7dfe9')};
  text-align: left;
`

export const ContactUsHeading = styled.p`
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const IconsContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
`

export const IconImage = styled.img`
  width: 28px;
  height: 28px;
`

export const ContactUsText = styled.p`
  font-size: 14px;
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#475569')};
  line-height: 1.4;
`
