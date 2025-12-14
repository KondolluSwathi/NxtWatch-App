import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import SideBar from '../SideBar'
import VideoCard from '../VideoCard'

import {
  SavedVideosContainer,
  SavedVideoContentContainer,
  SideBarContainer,
  HeaderContainer,
  NoVideosContainer,
  NoVideosDescription,
  NoVideosHeading,
  NoVideosImage,
  SavedVideosList,
  Icon,
  MainHeading,
} from './styledComponents'

const SavedVideos = () => (
  <ThemeContext.Consumer>
    {value => {
      const {savedVideosList, isDarkTheme} = value

      return (
        <>
          <Header />
          <SavedVideosContainer
            data-testid="savedVideos"
            isDarkTheme={isDarkTheme}
          >
            <SideBarContainer>
              <SideBar />
            </SideBarContainer>
            <SavedVideoContentContainer>
              <HeaderContainer>
                <Icon />
                <MainHeading>Saved Videos</MainHeading>
              </HeaderContainer>
              {savedVideosList.length > 0 ? (
                <SavedVideosList>
                  {savedVideosList.map(eachVideo => (
                    <VideoCard key={eachVideo.id} videoDetails={eachVideo} />
                  ))}
                </SavedVideosList>
              ) : (
                <NoVideosContainer>
                  <NoVideosImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NoVideosHeading>No Saved Videos Found</NoVideosHeading>
                  <NoVideosDescription>
                    You can save your videos while watching them
                  </NoVideosDescription>
                </NoVideosContainer>
              )}
            </SavedVideoContentContainer>
          </SavedVideosContainer>
        </>
      )
    }}
  </ThemeContext.Consumer>
)

export default SavedVideos
