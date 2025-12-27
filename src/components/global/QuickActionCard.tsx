interface QuickActionCardProps {
  icon: string;
  title: string;
  description: string;
  onClick?: () => void;
  hoverColor?: 'blue' | 'green' | 'purple' | 'orange';
}

const QuickActionCard = ({
  icon,
  title,
  description,
  onClick,
  hoverColor = 'blue',
}: QuickActionCardProps) => {
  const hoverClasses = {
    blue: 'hover:border-blue-500 hover:bg-blue-50',
    green: 'hover:border-green-500 hover:bg-green-50',
    purple: 'hover:border-purple-500 hover:bg-purple-50',
    orange: 'hover:border-orange-500 hover:bg-orange-50',
  };

  return (
    <button
      onClick={onClick}
      className={`p-4 border-2 border-gray-200 rounded-lg transition-colors text-left ${hoverClasses[hoverColor]}`}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <p className="font-medium text-gray-900">{title}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </button>
  );
};

export default QuickActionCard;

