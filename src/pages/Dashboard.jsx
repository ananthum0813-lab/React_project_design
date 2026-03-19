// File: src/components/DashboardContent.jsx

import React from 'react';

const DashboardContent = () => {
  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 bg-gradient-to-b from-slate-50 via-blue-50 to-slate-100 min-h-screen">
      
      {/* STATS CARDS SECTION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4 lg:gap-6 mb-4 sm:mb-6 md:mb-8">
        
        {/* Total Files Card */}
        <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-all duration-200 group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-blue-100 text-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform flex-shrink-0">
            <i className="fas fa-file text-sm sm:text-base md:text-xl"></i>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">12</h3>
          <p className="text-slate-500 text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-3 md:mb-4">Total Files</p>
          <a href="#" className="text-blue-600 text-[10px] sm:text-xs font-semibold hover:underline transition-colors">View All →</a>
        </div>

        {/* Active Shares Card */}
        <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-all duration-200 group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-purple-100 text-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform flex-shrink-0">
            <i className="fas fa-share-alt text-sm sm:text-base md:text-xl"></i>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">5</h3>
          <p className="text-slate-500 text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-3 md:mb-4">Active Shares</p>
          <a href="#" className="text-purple-600 text-[10px] sm:text-xs font-semibold hover:underline transition-colors">View All →</a>
        </div>

        {/* Used Storage Card */}
        <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-all duration-200 group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-orange-100 text-orange-600 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform flex-shrink-0">
            <i className="fas fa-database text-sm sm:text-base md:text-xl"></i>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">3.5 GB</h3>
          <p className="text-slate-500 text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-3 md:mb-4">Used Storage</p>
          <a href="#" className="text-orange-600 text-[10px] sm:text-xs font-semibold hover:underline transition-colors">Upgrade →</a>
        </div>

        {/* Downloads Card */}
        <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-all duration-200 group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-green-100 text-green-600 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform flex-shrink-0">
            <i className="fas fa-download text-sm sm:text-base md:text-xl"></i>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">45</h3>
          <p className="text-slate-500 text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-3 md:mb-4">Downloads</p>
          <a href="#" className="text-green-600 text-[10px] sm:text-xs font-semibold hover:underline transition-colors">Details →</a>
        </div>
      </section>

      {/* MAIN DASHBOARD GRID - Storage & Recent Files */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mb-4 sm:mb-6 md:mb-8">
        
        {/* STORAGE USAGE CARD */}
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm sm:text-base md:text-lg font-bold flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 text-slate-900">
            <i className="fas fa-database text-blue-500 text-base sm:text-lg"></i>
            <span className="truncate">Storage Usage</span>
          </h3>
          
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-around gap-4 sm:gap-3 md:gap-4">
            {/* Circular Progress */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                <circle cx="50" cy="50" r="45" stroke="#e2e8f0" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="50" cy="50" r="45" 
                  stroke="#3b82f6" strokeWidth="8" fill="transparent"
                  strokeDasharray="282.7"
                  strokeDashoffset={282.7 - (282.7 * 35) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-lg sm:text-xl md:text-2xl font-black text-slate-900">35%</p>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 font-bold">3.5 / 10 GB</p>
              </div>
            </div>

            {/* Storage Items List */}
            <div className="flex-1 space-y-2 sm:space-y-3 md:space-y-4 w-full sm:w-auto">
              {[
                { label: 'Documents', size: '1.2 GB', color: 'bg-blue-500' },
                { label: 'Media', size: '1.8 GB', color: 'bg-purple-500' },
                { label: 'Other', size: '0.5 GB', color: 'bg-slate-300' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 min-w-0">
                    <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full flex-shrink-0 ${item.color}`}></span>
                    <span className="text-[10px] sm:text-xs md:text-sm text-slate-600 truncate">{item.label}</span>
                  </div>
                  <strong className="text-[10px] sm:text-xs md:text-sm text-slate-800 flex-shrink-0">{item.size}</strong>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-4 sm:mt-6 md:mt-8 lg:mt-10 py-2 sm:py-2.5 md:py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm transition-colors duration-200">
            Manage Storage
          </button>
        </div>

        {/* RECENT FILES CARD */}
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm sm:text-base md:text-lg font-bold flex items-center gap-2 mb-3 sm:mb-4 md:mb-6 text-slate-900">
            <i className="fas fa-clock text-blue-500 text-base sm:text-lg"></i>
            <span>Recent Files</span>
          </h3>

          <div className="space-y-1">
            {[
              { name: 'Project Proposal.pdf', time: '2 days ago', icon: 'fa-file-pdf text-red-500' },
              { name: 'Vacation Photos', time: '5 days ago', icon: 'fa-image text-blue-500' },
              { name: 'Resume 2024.docx', time: '1 week ago', icon: 'fa-file-word text-blue-600' }
            ].map((file, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 p-2 sm:p-3 md:p-4 hover:bg-slate-50 rounded-lg sm:rounded-2xl cursor-pointer transition-all duration-200 group">
                <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0">
                  <i className={`fas ${file.icon} text-base sm:text-lg md:text-2xl flex-shrink-0`}></i>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs md:text-sm font-bold text-slate-900 truncate">{file.name}</p>
                    <small className="text-[8px] sm:text-[10px] text-slate-400">{file.time}</small>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0 text-xs sm:text-base"></i>
              </div>
            ))}
          </div>

          <a href="#" className="block mt-4 sm:mt-6 md:mt-8 text-center text-xs sm:text-sm font-bold text-blue-600 hover:underline transition-colors">
            View all files →
          </a>
        </div>
      </div>

      {/* RECENT SHARES & QUICK ACTIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mb-4 sm:mb-6 md:mb-8">
        
        {/* RECENT SHARES CARD */}
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm sm:text-base md:text-lg font-bold flex items-center gap-2 mb-3 sm:mb-4 md:mb-6 text-slate-900">
            <i className="fas fa-share-nodes text-blue-500 text-base sm:text-lg"></i>
            <span>Recent Shares</span>
          </h3>

          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            {[
              { name: 'Budget Report.xlsx', user: 'john@example.com', expiry: '5 days', status: 'Active' },
              { name: 'Presentation.pptx', user: 'mary@example.com', expiry: '3 days', status: 'Active' },
            ].map((share, idx) => (
              <div key={idx} className="p-2.5 sm:p-3 md:p-4 border border-slate-100 rounded-lg sm:rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors duration-200">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                  <strong className="text-xs sm:text-sm text-slate-900 truncate">{share.name}</strong>
                  <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-100 text-green-600 text-[8px] sm:text-[9px] md:text-[10px] font-bold rounded-md uppercase tracking-wider flex-shrink-0">
                    {share.status}
                  </span>
                </div>
                <p className="text-[9px] sm:text-xs text-slate-600 truncate">Shared with {share.user}</p>
                <small className="text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 block mt-0.5 sm:mt-1">Expires in {share.expiry}</small>
              </div>
            ))}
          </div>

          <a href="#" className="block mt-3 sm:mt-4 md:mt-6 text-center text-xs sm:text-sm font-bold text-blue-600 hover:underline transition-colors">
            Manage shares →
          </a>
        </div>

        {/* QUICK ACTIONS CARD */}
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm sm:text-base md:text-lg font-bold flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 text-slate-900">
            <i className="fas fa-bolt text-yellow-500 text-base sm:text-lg"></i>
            <span>Quick Actions</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
            {[
              { label: 'Upload File', icon: 'fa-cloud-upload-alt', color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
              { label: 'New Folder', icon: 'fa-folder-plus', color: 'bg-purple-50 text-purple-600 hover:bg-purple-100' },
              { label: 'Create Share', icon: 'fa-link', color: 'bg-green-50 text-green-600 hover:bg-green-100' },
              { label: 'Invite User', icon: 'fa-user-plus', color: 'bg-orange-50 text-orange-600 hover:bg-orange-100' },
            ].map((action, idx) => (
              <button 
                key={idx} 
                className={`${action.color} p-2.5 sm:p-3 md:p-4 lg:p-6 rounded-lg sm:rounded-2xl flex flex-col items-center gap-1.5 sm:gap-2 md:gap-3 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
              >
                <i className={`fas ${action.icon} text-base sm:text-xl md:text-2xl`}></i>
                <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-center leading-tight line-clamp-2">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PROMO BANNER */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 text-white flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 md:gap-6 shadow-lg shadow-blue-500/20">
        <div className="text-center sm:text-left">
          <h3 className="text-base sm:text-lg md:text-2xl font-black mb-0.5 sm:mb-1 md:mb-2 flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
            <span className="text-lg sm:text-2xl md:text-3xl">🚀</span>
            <span>Upgrade to Premium</span>
          </h3>
          <p className="text-blue-100 text-[10px] sm:text-xs md:text-sm opacity-90">Get unlimited storage, priority support & advanced features</p>
        </div>
        <button className="bg-white text-blue-600 px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-4 rounded-lg sm:rounded-2xl font-black text-xs sm:text-sm md:text-base hover:bg-slate-50 transition-colors duration-200 shadow-md flex-shrink-0 w-full sm:w-auto">
          Upgrade Now
        </button>
      </section>
    </div>
  );
};

export default DashboardContent;