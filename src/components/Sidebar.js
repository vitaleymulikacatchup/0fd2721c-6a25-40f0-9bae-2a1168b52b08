import React from 'react';
import { Home, Search, Bell, Mail, User, Settings } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Home', active: false },
    { icon: Search, label: 'Explore', active: false },
    { icon: Bell, label: 'Notifications', active: false },
    { icon: Mail, label: 'Messages', active: false },
    { icon: User, label: 'Profile', active: true },
    { icon: Settings, label: 'More', active: false }
  ];

  return (
    <div className="w-64 h-screen sticky top-0 p-4">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-xl">X</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className={`sidebar-item ${item.active ? 'font-bold' : ''}`}>
              <Icon className="w-6 h-6" />
              <span className="text-xl hidden xl:block">{item.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Tweet Button */}
      <button className="tweet-button w-full mt-8 hidden xl:block">
        Post
      </button>
      <button className="tweet-button w-12 h-12 mt-8 xl:hidden flex items-center justify-center">
        <span className="text-2xl">+</span>
      </button>
    </div>
  );
};

export default Sidebar;