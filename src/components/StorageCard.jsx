// File: src/components/StorageCard.jsx

import React from 'react';

const StorageCard = () => {
  const storageItems = [
    { label: 'Documents', size: '1.2 GB', color: 'bg-blue-500', percentage: 34 },
    { label: 'Media', size: '1.8 GB', color: 'bg-purple-500', percentage: 52 },
    { label: 'Other', size: '0.5 GB', color: 'bg-gray-300', percentage: 14 },
  ];

  const totalPercentage = 35;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
      {/* Header */}
      <h3 className="text-lg font-bold flex items-center gap-3 mb-8 text-gray-900">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <i className="fas fa-database text-blue-600 text-lg"></i>
        </div>
        Storage Usage
      </h3>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center justify-around gap-8 mb-8">
        {/* Circular Progress */}
        <div className="relative w-48 h-48 flex-shrink-0">
          <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full drop-shadow-lg">
            {/* Background Circle */}
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              stroke="#edf2f7" 
              strokeWidth="8" 
              fill="transparent" 
            />
            
            {/* Progress Circle */}
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              stroke="url(#storageGradient)" 
              strokeWidth="8" 
              fill="transparent"
              strokeDasharray="282.7"
              strokeDashoffset={282.7 - (282.7 * totalPercentage) / 100}
              strokeLinecap="round"
              className="transition-all duration-500"
            />

            {/* Gradient Definition */}
            <defs>
              <linearGradient id="storageGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4361ee" />
                <stop offset="100%" stopColor="#7209b7" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {totalPercentage}%
            </p>
            <p className="text-[11px] text-gray-500 font-bold mt-1">3.5 / 10 GB</p>
          </div>
        </div>

        {/* Storage Breakdown */}
        <div className="flex-1 w-full space-y-4">
          {storageItems.map((item, idx) => (
            <div key={idx} className="group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className={`w-4 h-4 rounded-full ${item.color} shadow-md`}></span>
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{item.label}</span>
                </div>
                <strong className="text-sm text-gray-900 font-bold">{item.size}</strong>
              </div>
              
              {/* Mini Progress Bar */}
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${item.color} rounded-full shadow-sm transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full py-3 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 rounded-xl font-bold hover:shadow-md transition-all border border-blue-100 hover:border-blue-300">
        <i className="fas fa-cog mr-2"></i>
        Manage Storage
      </button>
    </div>
  );
};

export default StorageCard;