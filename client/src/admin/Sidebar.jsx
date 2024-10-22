import React, { useState } from 'react';
import { Menu, Home, Users, Settings, HelpCircle, X } from 'lucide-react';

const Sidebar = ({ onMenuClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: 'Home', icon: <Home className="w-5 h-5" /> },
    { title: 'Users', icon: <Users className="w-5 h-5" /> },
    { title: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { title: 'Help', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Mobile Menu Button yes this one works for showing options make changes here */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg hover:bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-gray-800 bg-opacity-50 z-50">
          <div className="bg-white w-64 min-h-screen p-4">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-bold">Menu</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full"
                >
                  {item.icon}
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 bg-white shadow-md pt-16">
        <div className="p-4 flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full"
            >
              {item.icon}
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
