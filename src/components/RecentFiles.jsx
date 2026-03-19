// File: src/components/RecentFilesCard.jsx

import React, { useState } from 'react';

const RecentFilesCard = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const files = [
    { 
      id: 1,
      name: 'Project Proposal.pdf', 
      time: '2 days ago', 
      icon: 'fa-file-pdf', 
      color: 'text-red-500', 
      bg: 'bg-red-50',
      size: '2.4 MB',
      status: 'shared',
      owner: 'You',
      shared: 'john@example.com'
    },
    { 
      id: 2,
      name: 'Design System v2.figma', 
      time: '5 days ago', 
      icon: 'fa-image', 
      color: 'text-blue-500', 
      bg: 'bg-blue-50',
      size: '12.8 MB',
      status: 'private',
      owner: 'You',
      shared: 'team@example.com'
    },
    { 
      id: 3,
      name: 'Q4 Financial Report.xlsx', 
      time: '1 week ago', 
      icon: 'fa-file-excel', 
      color: 'text-green-500', 
      bg: 'bg-green-50',
      size: '856 KB',
      status: 'shared',
      owner: 'You',
      shared: '5 people'
    },
    { 
      id: 4,
      name: 'API Documentation.md', 
      time: '2 weeks ago', 
      icon: 'fa-file-code', 
      color: 'text-purple-500', 
      bg: 'bg-purple-50',
      size: '145 KB',
      status: 'private',
      owner: 'You',
      shared: 'None'
    }
  ];

  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-gray-100 gap-4 sm:gap-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fas fa-clock text-blue-600 text-base sm:text-lg"></i>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900">Recent Files</h3>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Last modified</p>
          </div>
        </div>
        <a href="#" className="text-blue-600 text-xs sm:text-sm font-semibold hover:text-blue-700 flex items-center gap-1 whitespace-nowrap">
          <i className="fas fa-sliders-h"></i>
          Filter
        </a>
      </div>

      {/* Files List */}
      <div className="space-y-1 sm:space-y-2">
        {files.map((file) => (
          <div
            key={file.id}
            onClick={() => setSelectedFile(selectedFile === file.id ? null : file.id)}
            className={`group p-2.5 sm:p-4 rounded-lg sm:rounded-2xl border transition-all cursor-pointer ${
              selectedFile === file.id
                ? 'bg-blue-50 border-blue-200 shadow-md'
                : 'bg-gray-50 border-transparent hover:border-gray-200 hover:bg-gray-100'
            }`}
          >
            {/* Main Row */}
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                {/* File Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 ${file.bg} rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <i className={`fas ${file.icon} ${file.color} text-base sm:text-xl`}></i>
                </div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                    <p className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {file.name}
                    </p>
                    {file.status === 'shared' && (
                      <i className="fas fa-share text-blue-500 text-[8px] sm:text-xs flex-shrink-0"></i>
                    )}
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-[8px] sm:text-xs text-gray-500">
                    <span className="flex items-center gap-1 truncate">
                      <i className="fas fa-calendar"></i>
                      {file.time}
                    </span>
                    <span className="hidden sm:flex items-center gap-1">
                      <i className="fas fa-file"></i>
                      {file.size}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Badge & Chevron */}
              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[8px] sm:text-xs font-bold whitespace-nowrap ${
                  file.status === 'shared'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {file.status === 'shared' ? '🔗 Shared' : '🔒 Private'}
                </span>
                <i className={`fas fa-chevron-right text-gray-300 group-hover:text-blue-500 transition-all text-xs sm:text-base ${
                  selectedFile === file.id ? 'rotate-90' : ''
                }`}></i>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedFile === file.id && (
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-blue-200 space-y-2 sm:space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  <div className="bg-white rounded-lg p-2 sm:p-3 border border-gray-100">
                    <p className="text-[8px] sm:text-xs text-gray-600 mb-0.5 sm:mb-1">Owner</p>
                    <p className="font-semibold text-gray-900 text-[10px] sm:text-sm truncate">{file.owner}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2 sm:p-3 border border-gray-100">
                    <p className="text-[8px] sm:text-xs text-gray-600 mb-0.5 sm:mb-1">Size</p>
                    <p className="font-semibold text-gray-900 text-[10px] sm:text-sm truncate">{file.size}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2 sm:p-3 border border-gray-100">
                    <p className="text-[8px] sm:text-xs text-gray-600 mb-0.5 sm:mb-1">Shared</p>
                    <p className="font-semibold text-gray-900 text-[10px] sm:text-sm truncate">{file.shared}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg text-[10px] sm:text-xs font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-download text-xs"></i> Download
                  </button>
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-200 text-gray-700 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-gray-300 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-share text-xs"></i> Share
                  </button>
                  <button className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-200 text-gray-700 rounded-lg text-[10px] sm:text-xs font-bold hover:bg-gray-300 transition-all flex items-center justify-center gap-1">
                    <i className="fas fa-ellipsis-h text-xs"></i>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100">
        <a 
          href="#" 
          className="block text-center text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors py-2"
        >
          <i className="fas fa-folder-open mr-1 sm:mr-2"></i>
          View all files →
        </a>
      </div>
    </div>
  );
};

export default RecentFilesCard;