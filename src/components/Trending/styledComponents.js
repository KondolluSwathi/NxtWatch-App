import styled from 'styled-components'

/* ---------------- MAIN CONTAINER ---------------- */

export const MainContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
  padding-bottom: 30px;
`
export const TrendingContainer = styled.div`
  display: flex;
`
/* ---------------- LOADER ---------------- */

export const LoaderViewContainer = styled.div`
  height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

/* ---------------- FAILURE VIEW ---------------- */

export const FailureViewContainer = styled.div`
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  text-align: center;
  justify-content: center;
  padding: 20px;
  align-items: center;
`

export const FailureImage = styled.img`
  width: 300px;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    width: 200px;
  }
`

export const FailureViewHeading = styled.h1`
  font-size: 24px;
  margin-bottom: 10px;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
`

export const FailureViewDescription = styled.p`
  font-size: 15px;
  color: #94a3b8;
  margin-bottom: 20px;
  line-height: 1.5;
`

export const RetryButton = styled.button`
  padding: 8px 16px;
  border: none;
  background-color: #4f46e5;
  color: white;
  border-radius: 5px;
  cursor: pointer;
`

/* ---------------- SUCCESS VIEW ---------------- */

export const SuccessViewContainer = styled.div`
  width: 100%;
  padding: 20px;
`

export const VideosListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

/* ---------------- TRENDING HEADER ---------------- */

export const TrendingMainHeading = styled.h1`
  font-size: 26px;
  font-weight: 600;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
  padding-left: 10px;
`

/* ---------------- VIDEO ITEM ---------------- */

export const TrendingVideoItem = styled.li`
  display: flex;
  gap: 18px;
  align-items: flex-start;
  width: 100%;
  padding: 10px 0;
  border-bottom: 1px solid ${props => (props.isDark ? '#334155' : '#e2e8f0')};
`

export const ThumbnailButton = styled.button`
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;
`

export const TrendingThumbnailImg = styled.img`
  width: 240px;
  height: 140px;
  border-radius: 8px;
  object-fit: cover;

  @media (max-width: 600px) {
    width: 180px;
    height: 110px;
  }
`

/* ---------------- VIDEO DETAILS ---------------- */

export const TitleAndProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Title = styled.p`
  font-size: 18px;
  font-weight: 500;
  color: ${props => (props.isDark ? '#f1f5f9' : '#1e293b')};
`

export const Description = styled.p`
  font-size: 14px;
  color: #64748b;
  line-height: 1.5;
`
