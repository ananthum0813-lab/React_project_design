// File: src/components/QuickActionsCard.jsx

import React, { useState } from 'react';

const QuickActionsCard = () => {
  const [hoveredAction, setHoveredAction] = useState(null);

  const actions = [
    { 
      id: 1,
      label: 'Upload File', 
      icon: 'fa-cloud-upload-alt',
      bg: 'bg-blue-50 hover:bg-blue-100',
      text: 'text-blue-600',
      border: 'border-blue-100',
      description: 'Upload new files to cloud',
      kbd: 'Ctrl+U'
    },
    { 
      id: 2,
      label: 'New Folder', 
      icon: 'fa-folder-plus',
      bg: 'bg-purple-50 hover:bg-purple-100',
      text: 'text-purple-600',
      border: 'border-purple-100',
      description: 'Create new folder',
      kbd: 'Ctrl+N'
    },
    { 
      id: 3,
      label: 'Create Share', 
      icon: 'fa-link',
      bg: 'bg-green-50 hover:bg-green-100',
      text: 'text-green-600',
      border: 'border-green-100',
      description: 'Share files with others',
      kbd: 'Ctrl+S'
    },
    { 
      id: 4,
      label: 'Invite User', 
      icon: 'fa-user-plus',
      bg: 'bg-orange-50 hover:bg-orange-100',
      text: 'text-orange-600',
      border: 'border-orange-100',
      description: 'Invite team members',
      kbd: 'Ctrl+I'
    },
    { 
      id: 5,
      label: 'Download', 
      icon: 'fa-download',
      bg: 'bg-red-50 hover:bg-red-100',
      text: 'text-red-600',
      border: 'border-red-100',
      description: 'Download files',
      kbd: 'Ctrl+D'
    },
    { 
      id: 6,
      label: 'Settings', 
      icon: 'fa-cog',
      bg: 'bg-gray-100 hover:bg-gray-200',
      text: 'text-gray-600',
      border: 'border-gray-200',
      description: 'Manage preferences',
      kbd: 'Ctrl+,'
    },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-gray-100 gap-4 sm:gap-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fas fa-bolt text-yellow-600 text-base sm:text-lg"></i>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900">Quick Actions</h3>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">Frequently used actions</p>
          </div>
        </div>
        <span className="px-2 sm:px-3 py-1 sm:py-1.5 bg-gray-100 text-gray-600 text-[10px] sm:text-xs font-bold rounded-lg whitespace-nowrap flex-shrink-0">
          <i className="fas fa-keyboard mr-1"></i>
          Shortcuts
        </span>
      </div>

      {/* Actions Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8">
        {actions.map((action) => (
          <button 
            key={action.id}
            onMouseEnter={() => setHoveredAction(action.id)}
            onMouseLeave={() => setHoveredAction(null)}
            className={`${action.bg} ${action.text} ${action.border} p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl flex flex-col items-center gap-2 sm:gap-3 transition-all hover:shadow-lg hover:scale-105 active:scale-95 border-2 font-bold cursor-pointer group relative overflow-hidden`}
          >
            {/* Background Animation */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-current rounded-lg sm:rounded-xl md:rounded-2xl transition-opacity"></div>

            {/* Icon */}
            <div className="relative z-10">
              <i className={`fas ${action.icon} text-xl sm:text-2xl md:text-3xl group-hover:scale-125 transition-transform duration-300`}></i>
            </div>

            {/* Label */}
            <span className="text-[10px] sm:text-xs font-bold text-center leading-tight relative z-10 line-clamp-2">{action.label}</span>

            {/* Keyboard Shortcut (Hover) */}
            {hoveredAction === action.id && (
              <div className="absolute inset-0 bg-black/5 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center backdrop-blur-xs animate-in fade-in duration-200">
                <div className="text-center">
                  <p className="text-[9px] font-bold text-gray-700 mb-0.5">Shortcut</p>
                  <kbd className="px-1.5 py-0.5 bg-white/80 border border-gray-300 rounded text-[9px] font-mono text-gray-700">
                    {action.kbd}
                  </kbd>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Info Box */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <i className="fas fa-lightbulb text-blue-600 text-base sm:text-lg mt-0.5 flex-shrink-0"></i>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-blue-900 mb-0.5 sm:mb-1">Pro Tip</p>
            <p className="text-[10px] sm:text-xs text-blue-700">Use keyboard shortcuts for faster productivity. Press <kbd className="px-1 py-0.5 bg-white border border-blue-300 rounded text-[9px] font-mono">?</kbd> to view all shortcuts.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-100">
        <button className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-1 sm:gap-2">
          <i className="fas fa-magic"></i>
          <span>View All Features</span>
        </button>
      </div>
    </div>
  );
};

export default QuickActionsCard;