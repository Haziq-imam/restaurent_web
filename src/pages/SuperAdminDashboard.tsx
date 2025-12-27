import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Card, Statistic, Tag } from 'antd';
import { PlusOutlined, ShopOutlined, UserOutlined } from '@ant-design/icons';
import { db } from '../data/mockData';
import type { Restaurant } from '../types/auth';
import DashboardLayout from '../components/DashboardLayout';

const SuperAdminDashboard: React.FC = () => {
    const [restaurants, setRestaurants] = useState<Restaurant[]>(db.getAllRestaurants());
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    const handleCreateRestaurant = (values: any) => {
        db.createRestaurant(values.name, values.address, values.ownerUsername);
        setRestaurants([...db.getAllRestaurants()]);
        setIsModalVisible(false);
        form.resetFields();
    };

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Name', dataIndex: 'name', key: 'name' },
        { title: 'Address', dataIndex: 'address', key: 'address' },
        { title: 'Owner ID', dataIndex: 'ownerId', key: 'ownerId' },
        {
            title: 'Status',
            dataIndex: 'active',
            key: 'active',
            render: (active: boolean) => (
                <Tag color={active ? 'green' : 'red'}>{active ? 'Active' : 'Inactive'}</Tag>
            )
        },
        { title: 'Created At', dataIndex: 'createdAt', key: 'createdAt' },
    ];

    return (
        <DashboardLayout>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card bordered={false} className="shadow-sm rounded-lg">
                    <Statistic
                        title={<span className="text-gray-500">Total Restaurants</span>}
                        value={restaurants.length}
                        prefix={<ShopOutlined className="text-brand-orange" />}
                        valueStyle={{ fontWeight: 600, color: '#1f2937' }}
                    />
                </Card>
                <Card bordered={false} className="shadow-sm rounded-lg">
                    <Statistic
                        title={<span className="text-gray-500">Total Revenue</span>}
                        value={93420}
                        prefix="$"
                        precision={2}
                        valueStyle={{ fontWeight: 600, color: '#10b981' }}
                    />
                </Card>
                <Card bordered={false} className="shadow-sm rounded-lg">
                    <Statistic
                        title={<span className="text-gray-500">Total Users</span>}
                        value={100}
                        prefix={<UserOutlined className="text-blue-500" />}
                        valueStyle={{ fontWeight: 600, color: '#1f2937' }}
                    />
                </Card>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold m-0 font-serif text-gray-800">Restaurant Management</h2>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setIsModalVisible(true)}
                        size="large"
                    >
                        Add Restaurant
                    </Button>
                </div>

                <Table
                    dataSource={restaurants}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                />
            </div>

            <Modal
                title="Create New Restaurant"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleCreateRestaurant}>
                    <Form.Item name="name" label="Restaurant Name" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="address" label="Address" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="ownerUsername"
                        label="Owner Username (New Account)"
                        rules={[{ required: true }]}
                        help="This will create a new Restaurant Admin user"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </DashboardLayout>
    );
};

export default SuperAdminDashboard;
