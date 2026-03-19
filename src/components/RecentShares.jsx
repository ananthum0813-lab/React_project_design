// File: src/components/RecentSharesCard.jsx

import React, { useState } from 'react';

const RecentSharesCard = () => {
  const [expandedShare, setExpandedShare] = useState(null);

  const shares = [
    { 
      id: 1,
      name: 'Budget Report.xlsx', 
      user: 'john@example.com', 
      expiry: '5 days', 
      status: 'active',
      statusColor: 'bg-green-100 text-green-700',
      icon: 'fa-file-excel',
      permissions: 'View Only',
      lastAccessed: '2 hours ago',
      downloads: 3,
      avatar: '👤'
    },
    { 
      id: 2,
      name: 'Presentation.pptx', 
      user: 'mary@example.com', 
      expiry: '3 days', 
      status: 'active',
      statusColor: 'bg-green-100 text-green-700',
      icon: 'fa-file-powerpoint',
      permissions: 'Edit',
      lastAccessed: '1 day ago',
      downloads: 5,
      avatar: '👩'
    },
    { 
      id: 3,
      name: 'Design Assets.zip', 
      user: 'team@example.com', 
      expiry: '2 days ago', 
      status: 'expired',
      statusColor: 'bg-red-100 text-red-700',
      icon: 'fa-file-zipper',
      permissions: 'View Only',
      lastAccessed: '3 days ago',
      downloads: 12,
      avatar: '👥'
    },
    { 
      id: 4,
      name: 'Marketing Strategy.docx', 
      user: 'sarah@example.com', 
      expiry: '8 days', 
      status: 'active',
      statusColor: 'bg-green-100 text-green-700',
      icon: 'fa-file-word',
      permissions: 'View Only',
      lastAccessed: '5 hours ago',
      downloads: 2,
      avatar: '👩'
    },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-gray-100 gap-4 sm:gap-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fas fa-share-nodes text-purple-600 text-base sm:text-lg"></i>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900">Recent Shares</h3>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">{shares.filter(s => s.status === 'active').length} active shares</p>
          </div>
        </div>
        <button className="px-2 sm:px-3 py-1.5 bg-blue-100 text-blue-600 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-blue-200 transition-all flex items-center gap-1 whitespace-nowrap">
          <i className="fas fa-plus"></i>
          New Share
        </button>
      </div>

      {/* Shares List */}
      <div className="space-y-2 sm:space-y-3">
        {shares.map((share) => (
          <div
            key={share.id}
            onClick={() => setExpandedShare(expandedShare === share.id ? null : share.id)}
            className="p-3 sm:p-4 border border-gray-100 rounded-lg sm:rounded-2xl hover:border-gray-200 hover:bg-gray-50 transition-all cursor-pointer group"
          >
            {/* Main Row */}
            <div className="flex items-start gap-3 sm:gap-4 mb-2 sm:mb-3">
              {/* Icon */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <i className={`fas ${share.icon} text-purple-600 text-base sm:text-lg`}></i>
              </div>

              {/* Share Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                      {share.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 sm:mt-1">
                      <span className="text-xs">{share.avatar}</span>
                      <span className="text-[10px] sm:text-xs text-gray-600 truncate">{share.user}</span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[10px] font-bold rounded-lg whitespace-nowrap flex-shrink-0 ${share.statusColor}`}>
                    {share.status === 'active' ? '🔗 Active' : '⏰ Expired'}
                  </span>
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-1.5 sm:gap-3 text-[9px] sm:text-xs text-gray-500 flex-wrap">
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <i className="fas fa-lock-open text-blue-500"></i>
                    {share.permissions}
                  </span>
                  <span className="w-0.5 h-0.5 bg-gray-300 rounded-full hidden sm:block"></span>
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <i className="fas fa-download text-green-500"></i>
                    {share.downloads}
                  </span>
                  <span className="w-0.5 h-0.5 bg-gray-300 rounded-full hidden sm:block"></span>
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <i className="fas fa-history text-orange-500"></i>
                    {share.lastAccessed}
                  </span>
                </div>

                {/* Expiry Info */}
                <div className="mt-1 sm:mt-2 text-[9px] sm:text-xs text-gray-600">
                  <i className="fas fa-calendar mr-1 text-gray-400"></i>
                  {share.status === 'active' ? `Expires in ${share.expiry}` : `Expired ${share.expiry}`}
                </div>
              </div>

              {/* Chevron */}
              <i className={`fas fa-chevron-down text-gray-300 group-hover:text-blue-500 transition-all flex-shrink-0 text-xs sm:text-base ${
                expandedShare === share.id ? 'rotate-180' : ''
              }`}></i>
            </div>

            {/* Expanded Details */}
            {expandedShare === share.id && (
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100 space-y-3 sm:space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="bg-blue-50 rounded-lg p-2 sm:p-3 border border-blue-100">
                    <p className="text-[9px] sm:text-xs text-gray-600 font-medium mb-1">Permission</p>
                    <p className="font-bold text-gray-900 text-xs sm:text-sm flex items-center gap-1">
                      <i className={`fas ${share.permissions === 'Edit' ? 'fa-pencil' : 'fa-eye'} text-xs`}></i>
                      <span className="truncate">{share.permissions}</span>
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-2 sm:p-3 border border-green-100">
                    <p className="text-[9px] sm:text-xs text-gray-600 font-medium mb-1">Downloads</p>
                    <p className="font-bold text-gray-900 text-xs sm:text-sm">{share.downloads}</p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-2 sm:p-3 border border-orange-100">
                    <p className="text-[9px] sm:text-xs text-gray-600 font-medium mb-1">Last Access</p>
                    <p className="font-bold text-gray-900 text-xs sm:text-sm truncate">{share.lastAccessed}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg text-[10px] sm:text-xs font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-cog text-xs"></i> Manage
                  </button>
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-200 text-gray-700 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-gray-300 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-copy text-xs"></i> Copy
                  </button>
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-red-100 text-red-600 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-red-200 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-trash text-xs"></i> Revoke
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100 grid grid-cols-3 gap-2 sm:gap-4">
        <div className="text-center">
          <p className="text-lg sm:text-2xl font-black text-purple-600">{shares.filter(s => s.status === 'active').length}</p>
          <p className="text-[9px] sm:text-xs text-gray-500 mt-1">Active</p>
        </div>
        <div className="text-center">
          <p className="text-lg sm:text-2xl font-black text-green-600">{shares.reduce((acc, s) => acc + s.downloads, 0)}</p>
          <p className="text-[9px] sm:text-xs text-gray-500 mt-1">Downloads</p>
        </div>
        <div className="text-center">
          <button className="text-blue-600 font-bold text-xs sm:text-sm hover:text-blue-700 transition-colors">
            View all →
          </button>
          <p className="text-[9px] sm:text-xs text-gray-500 mt-1">Manage</p>
        </div>
      </div>
    </div>
  );
};

export default RecentSharesCard;