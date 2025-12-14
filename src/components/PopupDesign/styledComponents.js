import styled from 'styled-components'

/* ---------------- Logout Trigger Button ---------------- */

export const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid ${props => (props.isDarkTheme ? '#f9f9f9' : '#3b82f6')};
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#3b82f6')};
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    opacity: 0.7;
  }
`

/* ---------------- Popup Box ---------------- */

export const PopupContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ffffff')};
  padding: 20px 25px;
  border-radius: 10px;
  width: 320px;
  text-align: center;
  box-shadow: ${props =>
    props.isDarkTheme
      ? '0 0 10px rgba(0, 0, 0, 0.6)'
      : '0 0 10px rgba(0, 0, 0, 0.15)'};
`

export const PopupText = styled.p`
  font-size: 16px;
  color: ${props => (props.isDarkTheme ? '#f1f5f9' : '#1e293b')};
  margin-bottom: 25px;
  font-weight: 500;
`

/* ---------------- Buttons Container ---------------- */

export const TriggersButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 15px;
`

export const CancelButton = styled.button`
  background: transparent;
  border: 1px solid #94a3b8;
  color: #64748b;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: #e2e8f0;
  }
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: #2563eb;
  }
`
