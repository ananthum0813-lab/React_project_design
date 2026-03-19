// File: src/components/Sidebar.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [expandedSubmenu, setExpandedSubmenu] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/register');
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fa-home',
      path: '/dashboard',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'files',
      label: 'Files',
      icon: 'fa-folder',
      path: '/files',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      submenu: [
        { label: 'All Files', icon: 'fa-list', path: '/files' },
        { label: 'Shared with Me', icon: 'fa-share', path: '/files/shared' },
        { label: 'Favorites', icon: 'fa-star', path: '/files/favorites' },
        { label: 'Trash', icon: 'fa-trash', path: '/files/trash' }
      ]
    },
    {
      id: 'shares',
      label: 'Shares',
      icon: 'fa-share-nodes',
      path: '/shares',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      submenu: [
        { label: 'Active Shares', icon: 'fa-link', path: '/shares/active' },
        { label: 'Shared with Others', icon: 'fa-users', path: '/shares/others' },
        { label: 'Requests', icon: 'fa-bell', path: '/shares/requests' }
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'fa-cog',
      path: '/settings',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      submenu: [
        { label: 'Account', icon: 'fa-user', path: '/settings/account' },
        { label: 'Preferences', icon: 'fa-sliders-h', path: '/settings/preferences' },
        { label: 'Security', icon: 'fa-shield', path: '/settings/security' },
        { label: 'Notifications', icon: 'fa-bell', path: '/settings/notifications' }
      ]
    }
  ];

  const storagePercentage = 35;
  const usedStorage = 3.5;
  const totalStorage = 10;

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-800 transition-all duration-300 z-50 flex flex-col border-r border-slate-200 shadow-lg ${
      expanded ? 'w-72' : 'w-20'
    }`}>
      {/* HEADER */}
      <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-white to-slate-50">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md hover:shadow-blue-300 transition-all">
              <i className="fas fa-cloud-upload-alt text-white text-xl"></i>
            </div>
            
            {expanded && (
              <div className="overflow-hidden">
                <h1 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  CloudShare
                </h1>
              </div>
            )}
          </div>

          {/* Collapse Button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-all group"
          >
            <i className={`fas fa-chevron-${expanded ? 'left' : 'right'} text-slate-400 group-hover:text-slate-600 transition-colors`}></i>
          </button>
        </div>
      </div>

      {/* NAVIGATION - NO SCROLLING, ALL VISIBLE */}
      <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-visible flex flex-col">
        {menuItems.map((item) => (
          <div key={item.id} className="flex-none">
            {/* Main Menu Item */}
            <button
              onClick={() => {
                setActiveMenu(item.id);
                if (item.submenu) {
                  setExpandedSubmenu(expandedSubmenu === item.id ? null : item.id);
                } else {
                  navigate(item.path);
                }
              }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group relative ${
                activeMenu === item.id
                  ? `bg-gradient-to-r ${item.color} ${item.bgColor} shadow-md border border-current border-opacity-10`
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
              }`}
              title={!expanded ? item.label : ''}
            >
              {/* Icon Background */}
              {activeMenu === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5 rounded-xl"></div>
              )}

              {/* Icon */}
              <div className={`relative z-10 flex-shrink-0 text-xl w-5 h-5 flex items-center justify-center group-hover:scale-110 transition-transform ${
                activeMenu === item.id ? item.color : 'text-slate-500 group-hover:text-slate-700'
              }`}>
                <i className={`fas ${item.icon}`}></i>
              </div>

              {/* Label & Chevron */}
              {expanded && (
                <div className="flex-1 flex items-center justify-between relative z-10">
                  <span className={`font-semibold text-sm ${
                    activeMenu === item.id ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'
                  }`}>
                    {item.label}
                  </span>

                  {/* Chevron for Submenu */}
                  {item.submenu && (
                    <i className={`fas fa-chevron-down text-xs ml-2 transition-transform duration-300 ${
                      expandedSubmenu === item.id ? 'rotate-180' : ''
                    }`}></i>
                  )}
                </div>
              )}
            </button>

            {/* Submenu - Always visible when expanded */}
            {item.submenu && expandedSubmenu === item.id && expanded && (
              <div className="mt-2 ml-4 pl-4 border-l-2 border-slate-300 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                {item.submenu.map((subitem, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate(subitem.path)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all group text-sm font-medium"
                  >
                    <i className={`fas ${subitem.icon} text-xs`}></i>
                    <span>{subitem.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* STORAGE SECTION - SIMPLIFIED */}
      <div className="border-t border-slate-200 p-4 bg-gradient-to-t from-slate-50 to-white flex-none">
        {expanded && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-2">
                <i className="fas fa-database text-blue-500"></i>
                Storage
              </label>
              <span className="text-xs font-bold text-blue-600">{storagePercentage}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-2 border border-slate-300">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full shadow-md transition-all duration-500"
                style={{ width: `${storagePercentage}%` }}
              ></div>
            </div>

            {/* Storage Info */}
            <div className="flex items-center justify-between text-[10px] text-slate-600 font-semibold">
              <span>{usedStorage} GB used</span>
              <span>{totalStorage - usedStorage} GB free</span>
            </div>
          </div>
        )}

        {/* Collapsed Version */}
        {!expanded && (
          <div className="space-y-2">
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                style={{ width: `${storagePercentage}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-600 text-center font-bold">{storagePercentage}%</p>
          </div>
        )}
      </div>

      {/* USER PROFILE & LOGOUT */}
      <div className="border-t border-slate-200 p-4 flex-none">
        {expanded ? (
          <div className="space-y-3">
            {/* User Card */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email || 'user'}`}
                  alt="User"
                  className="w-10 h-10 rounded-lg border-2 border-blue-400"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{user.name || 'John Doe'}</p>
                  <p className="text-[10px] text-slate-500">{user.email || 'john@example.com'}</p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full px-3 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-bold text-xs hover:shadow-lg hover:shadow-red-400/30 transition-all flex items-center justify-center gap-2 group border border-red-700/20"
              >
                <i className="fas fa-sign-out-alt group-hover:scale-110 transition-transform"></i>
                Logout
              </button>
            </div>

            {/* Quick Links */}
            <div className="space-y-1">
              <a
                href="#"
                className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all text-xs font-medium group border border-transparent"
              >
                <i className="fas fa-user group-hover:text-blue-600"></i>
                <span>Profile</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all text-xs font-medium group border border-transparent"
              >
                <i className="fas fa-question-circle group-hover:text-green-600"></i>
                <span>Help</span>
              </a>
            </div>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full p-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-red-400/30 transition-all border border-red-700/20"
            title="Logout"
          >
            <i className="fas fa-sign-out-alt"></i>
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;