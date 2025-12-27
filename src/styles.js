import styled from 'styled-components';

// Container styles
export const Container = styled.div`
  padding: 24px;
  background: #f0f2f5;
  min-height: 100vh;
`;

// Card styles
export const StyledCard = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

// Button wrapper styles
export const ButtonWrapper = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
`;

// Table wrapper styles
export const TableWrapper = styled.div`
  .ant-table {
    border-radius: 8px;
    overflow: hidden;
  }
`;

// Title styles
export const Title = styled.h2`
  color: #1890ff;
  margin-bottom: 16px;
  font-size: 24px;
  font-weight: 600;
`;

// Login page styles
export const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 24px;
`;

export const LoginCard = styled(StyledCard)`
  width: 100%;
  max-width: 400px;
  margin: 0;
`;

export const LoginTitle = styled.h1`
  text-align: center;
  color: #1890ff;
  margin-bottom: 8px;
  font-size: 28px;
  font-weight: 700;
`;

export const LoginSubtitle = styled.p`
  text-align: center;
  color: #8c8c8c;
  margin-bottom: 32px;
  font-size: 14px;
`;

// Home page styles
export const HomeContainer = styled(Container)`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

export const WelcomeCard = styled(StyledCard)`
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin-bottom: 24px;
`;

export const WelcomeTitle = styled.h1`
  color: white;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 12px;
`;

export const WelcomeSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 18px;
  margin-bottom: 0;
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-top: 24px;
`;

export const FeatureCard = styled(StyledCard)`
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

export const FeatureIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const FeatureTitle = styled.h3`
  color: #1890ff;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
`;

export const FeatureDescription = styled.p`
  color: #8c8c8c;
  font-size: 14px;
  line-height: 1.6;
`;

