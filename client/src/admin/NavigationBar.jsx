import React, { useState } from 'react';
import { Menu, Home, Users, Settings, HelpCircle, X, Bell, Search, User } from 'lucide-react';
import logo from "../assets/Logo/Logo.svg"

const NavigationBar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const menuItems = [
    { title: 'Home', icon: <Home className="w-5 h-5" /> },
    { title: 'Users', icon: <Users className="w-5 h-5" /> },
    { title: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { title: 'Help', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  const navMenuItems = [
    { title: 'Profile', icon: <User className="w-5 h-5" /> },
    { title: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { title: 'Logout', icon: <X className="w-5 h-5" /> },
  ];

  const handleMenuClick = () => {
    setIsSidebarOpen(prevState => !prevState);
  };

  const handleProfileClick = () => {
    setIsProfileOpen(prevState => !prevState);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-gray-800 bg-opacity-50 z-50">
          <div className="bg-white w-64 min-h-screen p-4">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-bold">Menu</span>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 p-8 rounded-lg hover:bg-gray-100 w-full"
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
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 bg-white shadow-md">
        <div className="p-4 flex flex-col items-center mb-6">
          {/* Logo for Desktop */}
          <img src={logo} alt="Logo" className="w-36 h-auto mb-2" /> {/* Larger size for desktop */}
        </div>
        <div className="flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full"
            >
              {item.icon}
              <span className="text-xl">{item.title}</span>
            </button>
          ))}
        </div>
        <div className="flex-grow flex flex-col justify-end items-center pb-4">
          <div className="text-center font-bold text-lg">GWP_AD_V1.0</div>
          <div className="text-center text-sm text-gray-500">Powered By Digital Stationz</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <nav className="bg-white shadow-md fixed top-0 z-50 w-full lg:left-64 lg:w-[calc(100%-16rem)] p-4"> {/* Added outer padding */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                onClick={handleMenuClick}
              >
                <Menu className="w-6 h-6" />
              </button>
              <span className="text-xl font-bold">Welcome!</span>
            </div>

            <div className="flex items-center gap-4">
              {/* Search Bar */}
              {/* <div className="hidden md:flex items-center relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="py-2 px-4 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="w-5 h-5 absolute right-2 text-gray-500" />
              </div> */}

              {/* Notification Bell */}
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
                  onClick={handleProfileClick}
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

        <main className="flex-1 pt-16 p-4">
          <div className="max-w-7xl mx-auto mt-3">
            {/* Add your admin components here */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default NavigationBar;
