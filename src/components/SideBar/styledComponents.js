import styled from 'styled-components'

export const SideBarContainer = styled.div`
  width: 15%;
  height: 90vh;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const NavbarItemsContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 16px;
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

export const ContactUsContainer = styled.div`
  margin-top: 10px;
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
