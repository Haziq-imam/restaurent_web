import React, { useState } from 'react';
import { Layout, Button, Avatar } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from '@ant-design/icons';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const { Header, Content } = Layout;

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);
    const { user } = useAuth();

    return (
        <Layout className="min-h-screen">

            {/* Fixed Header */}
            <Header className="fixed w-full z-50 flex justify-between items-center px-6 bg-white shadow-sm h-16 border-b border-gray-100">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold m-0 text-brand-orange font-serif">
                        {user?.role === 'SUPER_ADMIN' ? 'PlateForm Admin' : 'Restaurant Manager'}
                    </h1>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        className="text-lg hover:bg-gray-50"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="m-0 font-medium text-gray-800 leading-tight">{user?.username}</p>
                        <p className="m-0 text-xs text-gray-500">{user?.role?.replace('_', ' ')}</p>
                    </div>
                    <Avatar icon={<UserOutlined />} className="bg-brand-orange" />
                </div>
            </Header>

            <Layout className="mt-16">
                <Sidebar collapsed={collapsed} />

                <Layout
                    className="transition-all duration-200 ease-in-out bg-gray-50"
                    style={{ marginLeft: collapsed ? 80 : 250 }}
                >
                    <Content className="p-6 min-h-[calc(100vh-64px)]">
                        {children}
                    </Content>
                </Layout>
            </Layout>
        </Layout>
    );
};

export default DashboardLayout;
