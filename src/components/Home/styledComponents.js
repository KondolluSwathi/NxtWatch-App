import styled from 'styled-components'

/* ---------------- HOME MAIN CONTAINER ---------------- */

export const HomeContainer = styled.div`
  min-height: 100vh;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#181818')};
`
export const HomePage = styled.div`
  display: flex;
  flex-direction: column;
  width: 85%;
  padding-top: 10px;
`

export const Container = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  padding-top: 0px;
`
/* ---------------- PREMIUM BANNER ---------------- */

export const PremiumContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  padding: 25px;
  border-radius: 8px;
  margin-bottom: 25px;
  position: relative;
  width: 85%;
`

export const CloseButton = styled.button`
  background: none;
  border: none;
  position: absolute;
  top: 15px;
  right: 15px;
  cursor: pointer;
`

export const WebsiteLogo = styled.img`
  width: 180px;
  margin-bottom: 15px;
`

export const PremiumCardText = styled.p`
  font-size: 18px;
  margin-bottom: 18px;
  color: #212121;
`

export const GetItNowButton = styled.button`
  background-color: transparent;
  color: #212121;
  border: 1px solid #212121;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: #e2e8f0;
  }
`

/* ---------------- SEARCH BAR ---------------- */

export const SearchContainer = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  border: 1px solid #909090;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 25px;

  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ffffff')};
`

export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 10px;
  border: none;
  outline: none;

  background-color: transparent;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const SearchButton = styled.button`
  width: 50px;
  border: none;
  cursor: pointer;

  background-color: ${props => (props.isDarkTheme ? '#313131' : '#e2e8f0')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

/* ---------------- LOADER VIEW ---------------- */

export const LoaderViewContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
`

/* ---------------- FAILURE VIEW ---------------- */

export const FailureViewContainer = styled.div`
  text-align: center;
  padding: 30px;
`

export const FailureImage = styled.img`
  width: 300px;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    width: 200px;
  }
`

export const FailureViewHeading = styled.h1`
  font-size: 22px;
  margin-bottom: 10px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const FailureViewDescription = styled.p`
  font-size: 15px;
  color: #94a3b8;
  margin-bottom: 20px;
  line-height: 1.6;
`

export const RetryButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background-color: #4338ca;
  }
`

/* ---------------- SEARCH NO RESULTS ---------------- */

export const SearchResultsContainer = styled.div`
  text-align: center;
  padding: 40px;
`

/* ---------------- SUCCESS VIEW ---------------- */

export const SuccessViewContainer = styled.div`
  padding-top: 20px;
`

export const VideosListContainer = styled.ul`
  list-style: none;
  padding: 0;

  display: flex;
  flex-wrap: wrap;
  gap: 25px;
`

/* ---------------- EACH VIDEO ITEM ---------------- */

export const VideoItem = styled.li`
  width: 300px;
  display: flex;
  flex-direction: column;
  cursor: pointer;

  @media (max-width: 768px) {
    width: 100%;
  }
`

export const ThumbnailButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
`

export const ThumbnailImage = styled.img`
  width: 100%;
  border-radius: 8px;
`

/* ---------------- VIDEO DETAILS ---------------- */

export const VideoDetails = styled.div`
  display: flex;
  margin-top: 12px;
  gap: 12px;
`

export const ProfileImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
`

export const Title = styled.p`
  font-size: 15px;
  font-weight: 500;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const Description = styled.p`
  font-size: 13px;
  color: #64748b;
  margin-top: 5px;
`
