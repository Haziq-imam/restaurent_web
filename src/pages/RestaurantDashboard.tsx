import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarOutlined, MenuOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const RestaurantDashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <DashboardLayout>
            <div className="mb-6">
                <h2 className="text-2xl font-bold font-serif text-gray-800">Overview</h2>
                <p className="text-gray-500">Welcome back to your restaurant control center.</p>
            </div>

            <Row gutter={24} className="mb-8">
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm rounded-lg">
                        <Statistic
                            title="Today's Orders"
                            value={45}
                            prefix={<ShoppingCartOutlined className="text-blue-500" />}
                            valueStyle={{ fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm rounded-lg">
                        <Statistic
                            title="Daily Revenue"
                            value={1250}
                            precision={2}
                            prefix={<DollarOutlined className="text-green-500" />}
                            precision={2}
                            valueStyle={{ fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card bordered={false} className="shadow-sm rounded-lg">
                        <Statistic
                            title="Active Staff"
                            value={8}
                            prefix={<UserOutlined className="text-purple-500" />}
                            valueStyle={{ fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
            </Row>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card
                    hoverable
                    className="cursor-pointer border-l-4 border-brand-orange shadow-sm"
                    onClick={() => navigate('/staff-management')}
                >
                    <Card.Meta
                        avatar={<div className="bg-orange-100 p-3 rounded-full"><UserOutlined style={{ fontSize: 24, color: '#e65100' }} /></div>}
                        title="Manage Staff"
                        description="Add, remove, or update staff members"
                    />
                </Card>

                <Card
                    hoverable
                    className="cursor-pointer border-l-4 border-blue-500 shadow-sm"
                >
                    <Card.Meta
                        avatar={<div className="bg-blue-100 p-3 rounded-full"><MenuOutlined style={{ fontSize: 24, color: '#1890ff' }} /></div>}
                        title="Menu Management"
                        description="Update dishes and prices"
                    />
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default RestaurantDashboard;
