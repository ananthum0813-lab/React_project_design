// File: src/components/StatCard.jsx

import React, { useState } from 'react';

const StatCard = ({ icon, number, label, color, link, trend, trendDirection, details }) => {
  const [isHovered, setIsHovered] = useState(false);

  const colorConfigs = {
    blue: {
      bg: 'bg-blue-100',
      icon: 'text-blue-600',
      link: 'text-blue-600',
      gradient: 'from-blue-400 to-blue-600',
      borderColor: 'border-blue-200',
      lightBg: 'bg-blue-50'
    },
    purple: {
      bg: 'bg-purple-100',
      icon: 'text-purple-600',
      link: 'text-purple-600',
      gradient: 'from-purple-400 to-purple-600',
      borderColor: 'border-purple-200',
      lightBg: 'bg-purple-50'
    },
    orange: {
      bg: 'bg-orange-100',
      icon: 'text-orange-600',
      link: 'text-orange-600',
      gradient: 'from-orange-400 to-orange-600',
      borderColor: 'border-orange-200',
      lightBg: 'bg-orange-50'
    },
    green: {
      bg: 'bg-green-100',
      icon: 'text-green-600',
      link: 'text-green-600',
      gradient: 'from-green-400 to-green-600',
      borderColor: 'border-green-200',
      lightBg: 'bg-green-50'
    },
    red: {
      bg: 'bg-red-100',
      icon: 'text-red-600',
      link: 'text-red-600',
      gradient: 'from-red-400 to-red-600',
      borderColor: 'border-red-200',
      lightBg: 'bg-red-50'
    },
    indigo: {
      bg: 'bg-indigo-100',
      icon: 'text-indigo-600',
      link: 'text-indigo-600',
      gradient: 'from-indigo-400 to-indigo-600',
      borderColor: 'border-indigo-200',
      lightBg: 'bg-indigo-50'
    }
  };

  const cfg = colorConfigs[color] || colorConfigs.blue;
  const isPositive = trendDirection === 'up';

  return (
    <div 
      className={`relative bg-white p-4 sm:p-5 md:p-7 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border ${cfg.borderColor} hover:shadow-xl hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300 group cursor-pointer overflow-hidden`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Gradient Orb */}
      <div className={`absolute top-0 right-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br ${cfg.gradient} opacity-0 group-hover:opacity-5 rounded-full -mr-12 -mt-12 md:-mr-16 md:-mt-16 transition-all duration-300`}></div>

      {/* Top Section - Icon & Header */}
      <div className="flex items-start justify-between mb-4 sm:mb-5 md:mb-6 relative z-10">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 ${cfg.bg} ${cfg.icon} rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
          <i className={`fas ${icon} text-xl sm:text-2xl md:text-3xl`}></i>
        </div>

        {/* Trend Badge */}
        {trend && (
          <div className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-bold whitespace-nowrap ${
            isPositive 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            <i className={`fas fa-arrow-${isPositive ? 'up' : 'down'}`}></i>
            <span>{trend}%</span>
          </div>
        )}
      </div>

      {/* Main Stats */}
      <div className="mb-4 sm:mb-5 md:mb-6 relative z-10">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-1 sm:mb-2 tracking-tight">{number}</h3>
        <p className="text-gray-500 text-xs sm:text-sm font-medium flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${cfg.gradient}`}></span>
          {label}
        </p>
      </div>

      {/* Details Row (Optional) */}
      {details && (
        <div className="mb-4 sm:mb-5 md:mb-6 space-y-1 sm:space-y-2 relative z-10 pb-3 sm:pb-4 md:pb-4 border-b border-gray-100">
          {details.map((detail, idx) => (
            <div key={idx} className="flex items-center justify-between text-[10px] sm:text-xs">
              <span className="text-gray-600 font-medium">{detail.label}</span>
              <span className="text-gray-900 font-bold">{detail.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Bottom - Link */}
      <a href="#" className={`inline-flex items-center gap-1 sm:gap-2 ${cfg.link} text-[10px] sm:text-xs font-bold hover:underline transition-all group/link relative z-10`}>
        {link}
        <i className={`fas fa-arrow-right group-hover/link:translate-x-1 transition-transform`}></i>
      </a>

      {/* Hover Progress Bar */}
      {isHovered && (
        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent w-full opacity-20"></div>
      )}
    </div>
  );
};

export default StatCard;