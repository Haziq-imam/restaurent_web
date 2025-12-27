import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Tag, Breadcrumb, Card } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { db } from '../data/mockData';
import type { User } from '../types/auth';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const StaffManagement: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [staffList, setStaffList] = useState<User[]>([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        if (user?.restaurantId) {
            setStaffList(db.getUsersByRestaurant(user.restaurantId));
        }
    }, [user?.restaurantId]);

    const handleCreateStaff = (values: any) => {
        if (!user?.restaurantId) return;

        const newStaff: any = {
            username: values.username,
            role: 'STAFF', // Only allow creating staff for now
            restaurantId: user.restaurantId
            // In a real app we'd handle passwords securely
        };

        db.createUser(newStaff);
        setStaffList(db.getUsersByRestaurant(user.restaurantId));
        setIsModalVisible(false);
        form.resetFields();
    };

    const columns = [
        { title: 'Username', dataIndex: 'username', key: 'username' },
        { title: 'Role', dataIndex: 'role', key: 'role', render: (role: string) => <Tag color="blue">{role}</Tag> },
        { title: 'Status', key: 'status', render: () => <Tag color="green">Active</Tag> }
    ];

    return (
        <DashboardLayout>
            <div className="flex justify-between items-center mb-6">
                <Breadcrumb
                    items={[
                        { title: <a onClick={() => navigate('/restaurant-dashboard')}>Dashboard</a> },
                        { title: 'Staff Management' },
                    ]}
                />
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
                    Add New Staff
                </Button>
            </div>

            <Card className="shadow-sm rounded-lg" bordered={false}>
                <Table dataSource={staffList} columns={columns} rowKey="id" />
            </Card>

            <Modal
                title="Add New Staff Member"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleCreateStaff}>
                    <Form.Item name="username" label="Username" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="password" label="Temporary Password" rules={[{ required: true }]}>
                        <Input.Password />
                    </Form.Item>
                </Form>
            </Modal>
        </DashboardLayout>
    );
};

export default StaffManagement;
