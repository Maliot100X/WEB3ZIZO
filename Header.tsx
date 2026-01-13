import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coins } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Coins className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-lg text-gray-900">CoinCast</span>
          </Link>
          
          <nav className="flex space-x-4">
            <Link
              to="/"
              className={`text-sm font-medium px-3 py-1 rounded-full transition-colors ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Home
            </Link>
            <Link
              to="/following"
              className={`text-sm font-medium px-3 py-1 rounded-full transition-colors ${
                isActive('/following') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Following
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;