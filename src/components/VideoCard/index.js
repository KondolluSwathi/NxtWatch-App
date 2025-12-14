import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import ThemeContext from '../../context/ThemeContext'

import {
  VideoCardItem,
  ThumbnailVideoImage,
  ProfileImage,
  Title,
  ChannelName,
  ProfileViewsContainer,
  ViewsItem,
  ProfileDetailsContainer,
  ProfileSection,
} from './styledComponents'

const VideoCard = props => {
  const {videoDetails} = props
  const {
    thumbnailUrl,
    profileImageUrl,
    title,
    name,
    id,
    publishedAt,
    viewCount,
  } = videoDetails

  const parsedDate = new Date(publishedAt)
  const publishedTime = formatDistanceToNow(parsedDate)

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <VideoCardItem>
            <ThumbnailVideoImage src={thumbnailUrl} alt="video thumbnail" />
            <ProfileSection>
              <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <ProfileDetailsContainer>
                  <Title isDarkTheme={isDarkTheme}>{title}</Title>
                  <ChannelName isDarkTheme={isDarkTheme}>{name}</ChannelName>
                  <ProfileViewsContainer>
                    <ViewsItem views isDarkTheme={isDarkTheme}>
                      <p>{viewCount}</p>
                    </ViewsItem>
                    <ViewsItem isDarkTheme={isDarkTheme}>
                      <p>{publishedTime} ago</p>
                    </ViewsItem>
                  </ProfileViewsContainer>
                </ProfileDetailsContainer>
              </Link>
            </ProfileSection>
          </VideoCardItem>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default VideoCard
