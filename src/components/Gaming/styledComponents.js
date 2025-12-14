import styled from 'styled-components'

export const GamingMainContainer = styled.div`
  display: flex;
`

export const MainContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#1e293b')};
`

/* ---- Success View ---- */

export const SuccessViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
`

export const GamingMainHeading = styled.h1`
  font-size: 24px;
  margin-bottom: 20px;
  font-weight: 600;
  color: inherit;
`

export const VideosListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  display: flex;
  flex-wrap: wrap;
  gap: 25px;
`

export const GamingVideo = styled.li`
  width: 200px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
`

export const ThumbnailButton = styled.button`
  background: none;
  padding: 0;
  border: none;
  cursor: pointer;
`

export const ThumbnailImage = styled.img`
  width: 100%;
  border-radius: 8px;
`

export const Title = styled.p`
  margin-top: 10px;
  font-size: 15px;
  font-weight: 500;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
`

export const ViewCount = styled.p`
  font-size: 13px;
  margin-top: 4px;
  color: #64748b;
`

/* ---- Loader View ---- */

export const LoaderViewContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
`

/* ---- Failure View ---- */

export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
  text-align: center;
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
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
  margin-bottom: 10px;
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
