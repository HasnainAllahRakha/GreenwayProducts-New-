// components/NavigationBar.jsx
import React, { useState } from 'react';
import { Bell, Search, User, Settings, X, Menu } from 'lucide-react';

const NavigationBar = ({ onMenuClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navMenuItems = [
    { title: 'Profile', icon: <User className="w-5 h-5" /> },
    { title: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { title: 'Logout', icon: <X className="w-5 h-5" /> },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-4"> {/* Increased gap from gap-2 to gap-4 */}
          {/* Mobile menu button is just there for display wont do anything kinldy go to one in sidebar */}
          <button 
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={onMenuClick}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Logo/Dashboard text with proper spacing */}
          <div className="flex items-center">
            <span className="text-xl font-bold whitespace-nowrap">Dashboard</span>
          </div>
        </div>

        {/* Navbar Menu Items */}
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            <input
              type="text"
              placeholder="Search..."
              className="py-2 px-4 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="w-5 h-5 absolute right-2 text-gray-500" />
          </div>

          {/* Notification Bell */}
          <button className="p-2 rounded-lg hover:bg-gray-100 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                U
              </div>
              <span className="hidden md:inline">User Name</span>
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                {navMenuItems.map((item, index) => (
                  <button
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full"
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;