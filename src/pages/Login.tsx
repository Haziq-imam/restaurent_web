import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import Auth Context
import { db } from '../data/mockData';
import { LoginContainer, LoginCard, LoginTitle, LoginSubtitle } from '../styles';

interface LoginFormValues {
  username: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    const success = await login(values.username);
    setLoading(false);

    if (success) {
      const user = db.findUserByUsername(values.username);
      if (user) {
        message.success(`Welcome back, ${user.username}!`);
        switch (user.role) {
          case 'SUPER_ADMIN':
            navigate('/super-dashboard');
            break;
          case 'RESTAURANT_ADMIN':
            navigate('/restaurant-dashboard');
            break;
          case 'STAFF':
            navigate('/staff-dashboard');
            break;
          default:
            message.error('Unknown role');
            navigate('/');
        }
      }
    } else {
      message.error('Invalid username');
    }
  };

  return (
    <LoginContainer>
      <LoginCard>
        <LoginTitle>Restaurant System</LoginTitle>
        <LoginSubtitle>Sign in to your dashboard</LoginSubtitle>

        <Form
          form={form}
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[
              { required: true, message: 'Please input your username!' },
              { min: 3, message: 'Username must be at least 3 characters' }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Enter username (e.g., admin, owner1, staff1)"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Sign In
            </Button>
          </Form.Item>

          <div className="text-center text-gray-500 text-sm mt-4">
            <p>Demo Credentials:</p>
            <p>Super Admin: <b>admin</b></p>
            <p>Restaurant Admin: <b>owner1</b></p>
            <p>Staff: <b>staff1</b></p>
          </div>
        </Form>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;


