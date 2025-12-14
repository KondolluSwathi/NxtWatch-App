import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineSearch, AiOutlineClose} from 'react-icons/ai'

import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import SideBar from '../SideBar'

import {
  HomeContainer,
  HomePage,
  Container,
  PremiumContainer,
  VideoItem,
  PremiumCardText,
  WebsiteLogo,
  GetItNowButton,
  SearchContainer,
  SearchButton,
  CloseButton,
  SearchInput,
  FailureViewContainer,
  FailureImage,
  FailureViewHeading,
  RetryButton,
  FailureViewDescription,
  LoaderViewContainer,
  SuccessViewContainer,
  VideosListContainer,
  VideoDetails,
  ThumbnailImage,
  Info,
  ProfileImage,
  Description,
  Title,
  SearchResultsContainer,
} from './styledComponents'

const apiStatusConstants = {
  success: 'SUCCESS',
  initial: 'INITIAL',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    searchInput: '',
    videosList: [],
    apiStatus: apiStatusConstants.initial,
    showPremiumBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
        videosList: fetchedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickRetry = () => {
    this.getVideos()
  }

  renderHomeSuccessView = () => {
    const {videosList} = this.state
    if (videosList.length === 0) {
      return (
        <SearchResultsContainer>
          <FailureImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <FailureViewHeading>No Search Results Found</FailureViewHeading>
          <FailureViewDescription>
            Try different key words or remove search filter.
          </FailureViewDescription>
          <RetryButton type="button" onClick={this.onClickRetry}>
            Retry
          </RetryButton>
        </SearchResultsContainer>
      )
    }
    return (
      <SuccessViewContainer>
        <VideosListContainer>
          {videosList.map(video => (
            <VideoItem key={video.id}>
              <Link to={`/videos/${video.id}`}>
                <ThumbnailImage
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <VideoDetails>
                  <ProfileImage
                    src={video.profileImageUrl}
                    alt="channel logo"
                  />
                  <Info>
                    <Title>{video.title}</Title>
                    <Description>
                      {video.name} <br /> {video.viewCount} views.
                      {video.publishedAt}
                    </Description>
                  </Info>
                </VideoDetails>
              </Link>
            </VideoItem>
          ))}
        </VideosListContainer>
      </SuccessViewContainer>
    )
  }

  renderHomeLoaderView = () => (
    <LoaderViewContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </LoaderViewContainer>
  )

  renderHomeFailureView = () => (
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
              We are having some trouble completing your request. <br /> Please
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

  renderHomeVideosView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderHomeSuccessView()
      case apiStatusConstants.failure:
        return this.renderHomeFailureView()
      case apiStatusConstants.inProgress:
        return this.renderHomeLoaderView()
      default:
        return null
    }
  }

  changeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickCloseBanner = () => {
    this.setState({showPremiumBanner: false})
  }

  onClickSearch = () => {
    const {searchInput} = this.state
    if (searchInput.trim() !== '') {
      this.getVideos()
      this.setState({searchInput: ''})
    }
  }

  renderSearchBar = () => {
    const {searchInput} = this.state
    return (
      <SearchContainer>
        <SearchInput
          type="search"
          onChange={this.changeSearchInput}
          value={searchInput}
          placeholder="Search"
        />
        <SearchButton
          type="button"
          data-testid="searchButton"
          onClick={this.onClickSearch}
          onKeyDown={e => e.key === 'Enter' && this.onClickSearch}
        >
          <AiOutlineSearch size={22} />
        </SearchButton>
      </SearchContainer>
    )
  }

  render() {
    const {showPremiumBanner} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const darkThemeLogo =
            'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          const lightThemeLogo =
            'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          const websiteLogo = isDarkTheme ? darkThemeLogo : lightThemeLogo

          return (
            <HomeContainer isDarkTheme={isDarkTheme} data-testid="home">
              <Header />
              <Container>
                <SideBar />
                <HomePage>
                  {showPremiumBanner && (
                    <PremiumContainer data-testid="banner">
                      <CloseButton
                        type="button"
                        data-testid="close"
                        onClick={this.onClickCloseBanner}
                      >
                        <AiOutlineClose size={24} />
                      </CloseButton>
                      <WebsiteLogo src={websiteLogo} alt="nxt watch logo" />
                      <PremiumCardText>
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </PremiumCardText>
                      <GetItNowButton type="button">GET IT NOW</GetItNowButton>
                    </PremiumContainer>
                  )}

                  {this.renderSearchBar()}
                  {this.renderHomeVideosView()}
                </HomePage>
              </Container>
            </HomeContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
