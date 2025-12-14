import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import SideBar from '../SideBar'
import ThemeContext from '../../context/ThemeContext'

import Header from '../Header'
import {
  MainContainer,
  TrendingContainer,
  FailureViewContainer,
  FailureImage,
  FailureViewHeading,
  RetryButton,
  FailureViewDescription,
  LoaderViewContainer,
  SuccessViewContainer,
  VideosListContainer,
  TrendingMainHeading,
  TrendingThumbnailImg,
  TrendingVideoItem,
  Title,
  Description,
  TitleAndProfileContainer,
} from './styledComponents'

const apiStatusConstants = {
  success: 'SUCCESS',
  initial: 'INITIAL',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {trendingVideos: [], apiStatus: apiStatusConstants.initial}

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const fetchedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        name: eachVideo.channel.name,
        profileImageUrl: eachVideo.channel.profile_image_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
      }))

      this.setState({
        trendingVideos: fetchedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickRetry = () => {
    this.getTrendingVideos()
  }

  renderTrendingSuccessView = () => {
    const {trendingVideos} = this.state

    return (
      <SuccessViewContainer>
        <TrendingMainHeading>Trending</TrendingMainHeading>
        <VideosListContainer>
          {trendingVideos.map(video => (
            <TrendingVideoItem key={video.id}>
              <Link to={`/videos/${video.id}`}>
                <TrendingThumbnailImg
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <TitleAndProfileContainer>
                  <Title>{video.title}</Title>
                  <Description>
                    {video.name} <br /> {video.viewCount} .{video.publishedAt}
                  </Description>
                </TitleAndProfileContainer>
              </Link>
            </TrendingVideoItem>
          ))}
        </VideosListContainer>
      </SuccessViewContainer>
    )
  }

  renderTrendingLoaderView = () => (
    <LoaderViewContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </LoaderViewContainer>
  )

  renderTrendingFailureView = () => (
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
              We are having some trouble compileting your request. <br /> Play
              try again.
            </FailureViewDescription>
            <RetryButton type="button" onClick={this.onClickRetry}>
              Retry
            </RetryButton>
          </FailureViewContainer>
        )
      }}
    </ThemeContext.Consumer>
  )

  renderTrendingVideosView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingSuccessView()
      case apiStatusConstants.failure:
        return this.renderTrendingFailureView()
      case apiStatusConstants.inProgress:
        return this.renderTrendingLoaderView()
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
            <MainContainer isDark={isDarkTheme} data-testid="trending">
              <Header />
              <TrendingContainer>
                <SideBar />
                {this.renderTrendingVideosView()}
              </TrendingContainer>
            </MainContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
