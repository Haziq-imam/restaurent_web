import React from 'react';
import { Button } from 'antd';
import { 
  HomeOutlined, 
  TableOutlined, 
  DashboardOutlined,
  LogoutOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import {
  HomeContainer,
  WelcomeCard,
  WelcomeTitle,
  WelcomeSubtitle,
  FeatureGrid,
  FeatureCard,
  FeatureIcon,
  FeatureTitle,
  FeatureDescription,
  ButtonWrapper,
} from '../styles';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const features = [
    {
      icon: <DashboardOutlined />,
      title: 'Dashboard',
      description: 'View your analytics and insights in one place',
      action: () => navigate('/dashboard'),
    },
    {
      icon: <TableOutlined />,
      title: 'Data Table',
      description: 'Manage and view your data with our powerful table component',
      action: () => navigate('/table'),
    },
    {
      icon: <HomeOutlined />,
      title: 'Home',
      description: 'Navigate back to the home page anytime',
      action: () => navigate('/home'),
    },
  ];

  return (
    <HomeContainer>
      <WelcomeCard>
        <WelcomeTitle>Welcome, {username}!</WelcomeTitle>
        <WelcomeSubtitle>Your dashboard is ready</WelcomeSubtitle>
        <ButtonWrapper style={{ justifyContent: 'center', marginTop: '24px' }}>
          <Button 
            type="default" 
            icon={<LogoutOutlined />} 
            onClick={handleLogout}
            size="large"
          >
            Logout
          </Button>
        </ButtonWrapper>
      </WelcomeCard>

      <FeatureGrid>
        {features.map((feature, index) => (
          <FeatureCard key={index}>
            <FeatureIcon>{feature.icon}</FeatureIcon>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
            <Button 
              type="primary" 
              onClick={feature.action}
              style={{ marginTop: '16px' }}
            >
              Explore
            </Button>
          </FeatureCard>
        ))}
      </FeatureGrid>
    </HomeContainer>
  );
};

export default Home;

