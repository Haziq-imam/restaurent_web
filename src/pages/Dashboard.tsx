import { useAuth } from '../hooks/useAuth';
import { Header, StatsCard, Card, LoadingSpinner, ActivityItem, QuickActionCard } from '../components/global';
import type { ActivityItem as ActivityItemType } from '../types';

const Dashboard = () => {
  // Template: useAuth hook - works with or without Firebase
  const { user, loading } = useAuth();

  // Template: Mock user if Firebase not configured
  const displayUser = user || { 
    email: localStorage.getItem('username') || 'User',
    displayName: localStorage.getItem('username') || 'User'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const activities: ActivityItemType[] = [
    {
      icon: '📦',
      iconBg: 'bg-blue-100',
      title: 'New order received',
      description: 'Order #1234 - $299.99',
      time: '2 hours ago',
    },
    {
      icon: '✅',
      iconBg: 'bg-green-100',
      title: 'Product updated',
      description: 'Product "Laptop Pro" - Stock updated',
      time: '5 hours ago',
    },
    {
      icon: '👤',
      iconBg: 'bg-purple-100',
      title: 'New customer registered',
      description: 'john.doe@example.com',
      time: '1 day ago',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Dashboard" user={displayUser} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to Your Dashboard
          </h2>
          <p className="text-gray-600">
            Manage your e-commerce business from one place
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Sales"
            value="$12,543"
            icon="💰"
            bgColor="bg-gradient-to-r from-blue-500 to-blue-600"
          />
          <StatsCard
            title="Orders"
            value="234"
            icon="📦"
            bgColor="bg-gradient-to-r from-green-500 to-green-600"
          />
          <StatsCard
            title="Customers"
            value="1,234"
            icon="👥"
            bgColor="bg-gradient-to-r from-purple-500 to-purple-600"
          />
          <StatsCard
            title="Products"
            value="456"
            icon="🛍️"
            bgColor="bg-gradient-to-r from-orange-500 to-orange-600"
          />
        </div>

        {/* Recent Activity */}
        <Card className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <ActivityItem key={index} activity={activity} />
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickActionCard
              icon="➕"
              title="Add Product"
              description="Create a new product listing"
              hoverColor="blue"
            />
            <QuickActionCard
              icon="📊"
              title="View Reports"
              description="Check sales and analytics"
              hoverColor="green"
            />
            <QuickActionCard
              icon="⚙️"
              title="Settings"
              description="Manage your store settings"
              hoverColor="purple"
            />
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;

