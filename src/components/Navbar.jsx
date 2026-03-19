// File: src/components/Navbar.jsx

import React, { useState } from 'react';

const Navbar = () => {
  const [searchFocus, setSearchFocus] = useState(false);
  const [notifDropdown, setNotifDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Unified toggle to ensure only one is open
  const toggleDropdown = (type) => {
    if (type === 'notif') {
      setNotifDropdown(!notifDropdown);
      setUserDropdown(false);
    } else if (type === 'user') {
      setUserDropdown(!userDropdown);
      setNotifDropdown(false);
    }
  };

  const handleSearchFocus = () => {
    setSearchFocus(true);
    setNotifDropdown(false);
    setUserDropdown(false);
  };

  const notifications = [
    { id: 1, message: 'New file upload completed', time: '2 min ago', icon: 'fa-file', read: false },
    { id: 2, message: 'Storage limit warning', time: '1 hour ago', icon: 'fa-warning', read: false },
    { id: 3, message: 'File shared successfully', time: '3 hours ago', icon: 'fa-share', read: true },
  ];

  return (
    <header className="relative z-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 py-3 sm:py-4 px-4 sm:px-6 border-b border-slate-200 bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-2xl shadow-sm mr-0 sm:mr-6 mt-0 sm:mt-2">
      
      {/* Left Section - Welcome Message */}
      <div className="flex-1 w-full sm:w-auto">
        <div className="flex items-center gap-1 sm:gap-2 mb-1">
          <span className="text-2xl sm:text-3xl">👋</span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight truncate">
            Welcome back, {user.name?.split(' ')[0] || 'Guest'}!
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 font-medium flex items-center gap-1 sm:gap-2">
          <i className="fas fa-calendar-day text-blue-500"></i>
          <span className="truncate">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </p>
      </div>

      {/* Right Section - Search, Notifications, User */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 w-full sm:w-auto">
        
        {/* Search Bar - Responsive Width */}
        <div className={`relative group transition-all hidden sm:block ${searchFocus ? 'sm:w-64 md:w-80 lg:w-96' : 'sm:w-52 md:w-64 lg:w-72'}`}>
          <i className={`fas fa-search absolute left-4 top-1/2 -translate-y-1/2 transition-all text-sm sm:text-base ${searchFocus ? 'text-blue-500' : 'text-slate-300'}`}></i>
          <input 
            type="text" 
            placeholder="Search files..." 
            onFocus={handleSearchFocus}
            onBlur={() => setSearchFocus(false)}
            className={`pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 bg-white border text-xs sm:text-sm rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 sm:focus:ring-4 transition-all w-full shadow-sm font-medium ${
              searchFocus 
                ? 'border-blue-300 ring-blue-100' 
                : 'border-slate-100 hover:border-slate-200'
            }`}
          />
          {searchFocus && (
            <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-lg sm:rounded-xl shadow-lg border border-slate-100 p-2 sm:p-3 z-[100]">
              <div className="space-y-1 sm:space-y-2">
                <a href="#" className="flex items-center gap-2 sm:gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <i className="fas fa-history text-slate-400 text-sm"></i>
                  <span className="text-xs sm:text-sm text-slate-600">Recent searches</span>
                </a>
                <a href="#" className="flex items-center gap-2 sm:gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <i className="fas fa-star text-yellow-400 text-sm"></i>
                  <span className="text-xs sm:text-sm text-slate-600">Favorite files</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Divider - Hidden on Mobile */}
        <div className="h-6 sm:h-8 w-px bg-slate-200 hidden sm:block"></div>

        {/* Notification Bell */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('notif')}
            className="relative p-2 sm:p-3 bg-white border border-slate-100 text-slate-400 rounded-lg sm:rounded-xl hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm hover:shadow-md group"
          >
            <i className="fas fa-bell text-base sm:text-lg group-hover:scale-110 transition-transform"></i>
            <span className="absolute -top-1 -right-1 bg-gradient-to-br from-red-500 to-red-600 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white text-white text-[8px] sm:text-[10px] font-bold flex items-center justify-center shadow-lg">
              {notifications.filter(n => !n.read).length}
            </span>
          </button>

          {/* Notification Dropdown */}
          {notifDropdown && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg sm:rounded-2xl shadow-2xl border border-slate-100 p-3 sm:p-4 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                  <i className="fas fa-bell text-blue-600"></i>
                  Notifications
                </h3>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">Mark all as read</button>
              </div>

              <div className="space-y-1 sm:space-y-2 max-h-72 sm:max-h-80 overflow-y-auto">
                {notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    className={`p-2 sm:p-3 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
                      notif.read ? 'bg-slate-50 border-slate-100' : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className={`fas ${notif.icon} text-blue-600 text-xs sm:text-sm`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs sm:text-sm font-medium truncate ${notif.read ? 'text-slate-600' : 'text-slate-900'}`}>
                          {notif.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{notif.time}</p>
                      </div>
                      {!notif.read && <div className="w-2 h-2 bg-blue-600 rounded-full mt-1 flex-shrink-0"></div>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-slate-100">
                <a href="#" className="text-center block text-xs sm:text-sm text-blue-600 font-semibold hover:text-blue-700">
                  View all notifications →
                </a>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative pl-2 sm:pl-4 border-l border-slate-200">
          <button 
            onClick={() => toggleDropdown('user')}
            className="flex items-center gap-2 sm:gap-3 hover:bg-slate-50 p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-all group"
          >
            <div className="text-right hidden md:block">
              <p className="text-xs sm:text-sm font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                {user.name || 'John Doe'}
              </p>
              <small className="text-blue-600 font-semibold text-[10px] sm:text-xs flex items-center gap-0.5 justify-end">
                <i className="fas fa-crown text-yellow-500"></i>
                Premium
              </small>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border-2 border-blue-200 overflow-hidden shadow-md hover:shadow-lg transition-all group-hover:scale-110 flex-shrink-0">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email || 'user'}`}
                alt="User" 
                className="w-full h-full"
              />
            </div>
          </button>

          {/* User Dropdown Menu */}
          {userDropdown && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-lg sm:rounded-2xl shadow-2xl border border-slate-100 p-3 sm:p-4 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
              {/* User Info Section */}
              <div className="flex items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl border-2 border-blue-200 overflow-hidden flex-shrink-0">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email || 'user'}`}
                    alt="User" 
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm sm:text-base text-slate-900 truncate">{user.name || 'John Doe'}</p>
                  <p className="text-xs sm:text-sm text-slate-500 truncate">{user.email || 'john@example.com'}</p>
                </div>
              </div>

              {/* Menu Items */}
              <div className="space-y-1 mb-3 sm:mb-4">
                <a href="#" className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-700 hover:bg-blue-50 rounded-lg transition-colors group">
                  <i className="fas fa-user text-blue-600 w-4"></i>
                  <span className="font-medium group-hover:text-blue-600">My Profile</span>
                </a>
                <a href="#" className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-700 hover:bg-blue-50 rounded-lg transition-colors group">
                  <i className="fas fa-cog text-blue-600 w-4"></i>
                  <span className="font-medium group-hover:text-blue-600">Settings</span>
                </a>
              </div>

              {/* Storage Stats */}
              <div className="border-t border-slate-100 pt-3 sm:pt-4 mb-3 sm:mb-4">
                <div className="grid grid-cols-2 gap-2 sm:gap-4">
                  <div className="bg-blue-50 rounded-lg p-2 sm:p-3 border border-blue-200">
                    <p className="text-xs text-slate-600 mb-1">Storage</p>
                    <p className="text-base sm:text-lg font-bold text-blue-600">35%</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-2 sm:p-3 border border-purple-200">
                    <p className="text-xs text-slate-600 mb-1">Files</p>
                    <p className="text-base sm:text-lg font-bold text-purple-600">42</p>
                  </div>
                </div>
              </div>

              {/* Logout Button */}
              <button className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-red-50 to-orange-50 text-red-600 rounded-lg font-semibold text-xs sm:text-sm hover:shadow-md transition-all border border-red-100 flex items-center justify-center gap-2 group">
                <i className="fas fa-sign-out-alt group-hover:scale-110 transition-transform"></i>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;