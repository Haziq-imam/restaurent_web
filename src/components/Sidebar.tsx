import React from 'react';
import { Layout, Menu } from 'antd';
import {
    ShopOutlined,
    UserOutlined,
    AppstoreOutlined,
    TeamOutlined,
    LogoutOutlined,
    MenuOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Sider } = Layout;

interface SidebarProps {
    collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    const getMenuItems = () => {
        const commonItems = [
            {
                key: 'logout',
                icon: <LogoutOutlined />,
                label: 'Logout',
                danger: true,
                onClick: () => {
                    logout();
                    navigate('/login');
                }
            }
        ];

        if (!user) return [];

        switch (user.role) {
            case 'SUPER_ADMIN':
                return [
                    {
                        key: '/super-dashboard',
                        icon: <ShopOutlined />,
                        label: 'Restaurants',
                        onClick: () => navigate('/super-dashboard')
                    },
                    ...commonItems
                ];
            case 'RESTAURANT_ADMIN':
                return [
                    {
                        key: '/restaurant-dashboard',
                        icon: <AppstoreOutlined />,
                        label: 'Overview',
                        onClick: () => navigate('/restaurant-dashboard')
                    },
                    {
                        key: '/staff-management',
                        icon: <TeamOutlined />,
                        label: 'Staff Management',
                        onClick: () => navigate('/staff-management')
                    },
                    {
                        key: '/menu-management', // Placeholder for future
                        icon: <MenuOutlined />,
                        label: 'Menu',
                        onClick: () => { } // navigate('/menu-management')
                    },
                    ...commonItems
                ];
            case 'STAFF':
                return [
                    {
                        key: '/staff-dashboard',
                        icon: <AppstoreOutlined />,
                        label: 'My Tasks',
                        onClick: () => navigate('/staff-dashboard')
                    },
                    ...commonItems
                ];
            default:
                return commonItems;
        }
    };

    return (
        <Sider
            trigger={null}
            collapsible
            collapsed={collapsed}
            theme="light"
            className="shadow-md h-screen fixed left-0 top-0 z-50 pt-16"
            width={250}
        >
            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                items={getMenuItems()}
                className="border-none h-full"
                style={{ fontSize: '15px', fontWeight: 500 }}
            />
        </Sider>
    );
};

export default Sidebar;
