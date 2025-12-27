import type { StatsCardProps } from '../../types';

const StatsCard = ({ title, value, icon, bgColor = 'bg-gradient-to-r from-blue-500 to-blue-600' }: StatsCardProps) => {
  return (
    <div className={`${bgColor} rounded-lg shadow-lg p-6 text-white transform transition hover:scale-105`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
    </div>
  );
};

export default StatsCard;

