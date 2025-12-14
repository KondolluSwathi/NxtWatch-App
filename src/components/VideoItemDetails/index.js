import {Component} from 'react'
import ReactPlayer from 'react-player'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import SideBar from '../SideBar'

import {
  MainContainer,
  Container,
  FailureViewContainer,
  FailureImage,
  FailureViewHeading,
  RetryButton,
  FailureViewDescription,
  LoaderViewContainer,
  VideoDetailsContainer,
  Title,
  ButtonContainer,
  UnlikeButton,
  LikeButton,
  SaveButton,
  ViewsAndButtonsCard,
  Heading,
  Line,
  Description,
  ChannelDetails,
  ChannelName,
  ChannelProfile,
} from './styledComponents'

const apiStatusConstants = {
  success: 'SUCCESS',
  initial: 'INITIAL',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoData: {},
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const videoDetails = data.video_details
      const fetchedData = {
        id: videoDetails.id,
        title: videoDetails.title,
        videoUrl: videoDetails.video_url,
        thumbnailUrl: videoDetails.thumbnail_url,
        viewCount: videoDetails.view_count,
        publishedAt: videoDetails.published_at,
        channel: {
          name: videoDetails.channel.name,
          profileImageUrl: videoDetails.channel.profile_image_url,
          subscriberCount: videoDetails.channel.subscriber_count,
        },
        description: videoDetails.description,
      }

      this.setState({
        videoData: fetchedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onLikeBtn = () => {
    this.setState(prev => ({
      isLiked: !prev.isLiked,
      isDisliked: false,
    }))
  }

  onDislikeBtn = () => {
    this.setState(prev => ({
      isDisliked: !prev.isDisliked,
      isLiked: false,
    }))
  }

  renderSuccessView = () => {
    const {videoData, isDisliked, isLiked} = this.state
    const {
      title,
      videoUrl,
      description,
      viewCount,
      publishedAt,
      channel,
      id,
    } = videoData

    const {name, profileImageUrl, subscriberCount} = channel

    return (
      <ThemeContext.Consumer>
        {value => {
          const {savedVideosList, removeVideo, addVideo} = value

          const isSaved = savedVideosList.some(each => each.id === id)

          return (
            <VideoDetailsContainer>
              <ReactPlayer url={videoUrl} controls width="100%" />
              <Title>{title}</Title>
              <ViewsAndButtonsCard>
                <Heading>
                  {viewCount} Views • {publishedAt}
                </Heading>
                <ButtonContainer>
                  <LikeButton
                    type="button"
                    onClick={this.onLikeBtn}
                    isActive={isLiked}
                  >
                    Like
                  </LikeButton>
                  <UnlikeButton
                    type="button"
                    isActive={isDisliked}
                    onClick={this.onDislikeBtn}
                  >
                    Dislike
                  </UnlikeButton>
                  <SaveButton
                    type="button"
                    isActive={isSaved}
                    onClick={() =>
                      isSaved ? removeVideo(id) : addVideo(videoData)
                    }
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </SaveButton>
                </ButtonContainer>
              </ViewsAndButtonsCard>
              <Line />
              <ChannelDetails>
                <ChannelProfile src={profileImageUrl} alt="channel logo" />
                <ChannelName>
                  {name} <br /> {subscriberCount} Subscribers
                </ChannelName>
              </ChannelDetails>
              <Description>{description}</Description>
            </VideoDetailsContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  renderLoaderView = () => (
    <LoaderViewContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </LoaderViewContainer>
  )

  onRetryBtn = () => {
    this.getVideoDetails()
  }

  renderFailureView = () => (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const failureImage = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <FailureViewContainer>
            <FailureImage src={failureImage} alt="failure view" />
            <FailureViewHeading>Oops! Something Went Wrong</FailureViewHeading>
            <FailureViewDescription>
              We are having some trouble completing your request. <br /> Play
              try again.
            </FailureViewDescription>
            <RetryButton type="button" onClick={this.onRetryBtn}>
              Retry
            </RetryButton>
          </FailureViewContainer>
        )
      }}
    </ThemeContext.Consumer>
  )

  renderVideoDetailsView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <MainContainer isDark={isDarkTheme} data-testid="videoItemDetails">
              <Header />
              <Container>
                <SideBar />
                {this.renderVideoDetailsView()}
              </Container>
            </MainContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
