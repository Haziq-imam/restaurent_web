import type { ActivityItem as ActivityItemType } from '../../types';

interface ActivityItemProps {
  activity: ActivityItemType;
}

const ActivityItem = ({ activity }: ActivityItemProps) => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-full ${activity.iconBg} flex items-center justify-center`}>
          <span>{activity.icon}</span>
        </div>
        <div>
          <p className="font-medium text-gray-900">{activity.title}</p>
          <p className="text-sm text-gray-500">{activity.description}</p>
        </div>
      </div>
      <span className="text-sm text-gray-500">{activity.time}</span>
    </div>
  );
};

export default ActivityItem;

