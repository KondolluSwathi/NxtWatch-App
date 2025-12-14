import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const LoginForm = styled.form`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#1e293b')};
  width: 350px;
  display: flex;
  flex-direction: column;
  padding: 30px;
  border-radius: 8px;
  box-shadow: ${props =>
    props.isDarkTheme
      ? '0 0 0 transparent'
      : '0px 4px 16px rgba(0, 0, 0, 0.1)'};

  @media (max-width: 768px) {
    width: 90%;
  }
`

export const WebsiteLogo = styled.img`
  width: 180px;
  margin: 0 auto 25px auto;
  display: block;
`

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  margin-top: 15px;
  margin-bottom: 8px;
  color: ${props => (props.isDarkTheme ? '#ebebeb' : '#475569')};
`

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #94a3b8;
  border-radius: 5px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &[type='checkbox'] {
    width: auto;
    margin-top: 15px;
    margin-right: 8px;
  }
`

export const LoginButton = styled.button`
  margin-top: 25px;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 0px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background-color: #2563eb;
  }
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 13px;
  margin-top: 10px;
`
