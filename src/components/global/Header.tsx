import type { HeaderProps } from '../../types';

const Header = ({ title, user }: HeaderProps) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  {user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-gray-700 font-medium">{user.email}</span>
              </div>
            ) : (
              <span className="text-gray-500">Not signed in</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

