import Popup from 'reactjs-popup'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import {
  PopupContainer,
  PopupText,
  LogoutButton,
  TriggersButtons,
  CancelButton,
  ConfirmButton,
} from './styledComponents'

const PopupDesign = props => {
  const {history} = props
  const onClickConfirmLogOut = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <Popup
      modal
      trigger={<LogoutButton type="button">Logout</LogoutButton>}
      className="popup-content"
    >
      {close => (
        <PopupContainer>
          <PopupText>Are you sure, you want to logout</PopupText>
          <TriggersButtons>
            <CancelButton type="button" onClick={() => close()}>
              Cancel
            </CancelButton>
            <ConfirmButton type="button" onClick={onClickConfirmLogOut}>
              Confirm
            </ConfirmButton>
          </TriggersButtons>
        </PopupContainer>
      )}
    </Popup>
  )
}

export default withRouter(PopupDesign)
