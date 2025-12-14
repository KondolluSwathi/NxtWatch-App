import styled from 'styled-components'

/* ---------------- MAIN CONTAINER ---------------- */

export const MainContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f8fafc' : '#1e293b')};
  padding-bottom: 30px;
`

export const Container = styled.div`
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
  align-items: center;
  padding: 20px;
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
  border-radius: 8px;
`
export const VideoDetailsContainer = styled.div`
  width: 95%;
  max-width: 900px;
  margin: auto;
  margin-top: 20px;

  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Title = styled.p`
  font-size: 20px;
  font-weight: 500;
  line-height: 1.4;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
`

/* ---------------- LIKE / DISLIKE / SAVE ---------------- */

export const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`

const BaseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`

export const LikeButton = styled(BaseButton)``

export const UnlikeButton = styled(BaseButton)``

export const SaveButton = styled(BaseButton)``

/* ---------------- VIDEO HEADER ---------------- */

export const ViewsAndButtonsCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Heading = styled.p`
  color: #64748b;
  font-size: 14px;
`

export const Line = styled.hr`
  border: 1px solid #d1d5db;
`

/* ---------------- CHANNEL INFO ---------------- */

export const ChannelDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`

export const ChannelProfile = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
`

export const ChannelName = styled.p`
  font-size: 15px;
  line-height: 1.5;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
`

/* ---------------- VIDEO DESCRIPTION ---------------- */

export const Description = styled.p`
  font-size: 15px;
  color: ${props => (props.isDark ? '#e2e8f0' : '#475569')};
  line-height: 1.6;
`
