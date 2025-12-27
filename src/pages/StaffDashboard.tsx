import React from 'react';
import { Card, List, Tag, Button } from 'antd';
import DashboardLayout from '../components/DashboardLayout';

const StaffDashboard: React.FC = () => {

    const tasks = [
        { id: 1, title: 'Table 5 - Order #1023', status: 'Pending', time: '5 mins ago' },
        { id: 2, title: 'Table 2 - Clean up', status: 'Urgent', time: '10 mins ago' },
        { id: 3, title: 'Table 8 - Payment', status: 'Completed', time: '1 min ago' },
    ];

    return (
        <DashboardLayout>
            <div className="mb-6">
                <h2 className="text-xl font-bold font-serif text-gray-800">My Tasks</h2>
                <p className="text-gray-500">Keep up the good work!</p>
            </div>

            <div className="max-w-3xl">
                <List
                    grid={{ gutter: 16, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
                    dataSource={tasks}
                    renderItem={item => (
                        <List.Item>
                            <Card
                                title={<span className="font-semibold">{item.title}</span>}
                                extra={<Tag color={item.status === 'Pending' ? 'orange' : item.status === 'Urgent' ? 'red' : 'green'}>{item.status}</Tag>}
                                className="shadow-sm rounded-lg border-l-4 border-l-brand-orange"
                            >
                                <div className="flex justify-between items-center">
                                    <p className="text-gray-500 m-0">Time: {item.time}</p>
                                    <Button type="primary" size="small">Action</Button>
                                </div>
                            </Card>
                        </List.Item>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default StaffDashboard;
