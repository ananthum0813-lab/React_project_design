// File: src/components/Header.jsx

export default function Header() {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-12 gap-4 sm:gap-6">
      {/* Left - Title */}
      <div className="w-full sm:w-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 mb-1 sm:mb-2 truncate">
          Dashboard
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm font-medium">Welcome back to CloudShare</p>
      </div>

      {/* Right - Search & User */}
      <div className="flex flex-col xs:flex-row items-center gap-2 sm:gap-4 md:gap-6 w-full sm:w-auto">
        {/* Search - Hidden on mobile, shown on sm+ */}
        <div className="relative hidden sm:block w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search files..."
            className="bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 w-full sm:w-72 text-xs sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 transition-all"
          />
          <svg className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Divider - Hidden on mobile */}
        <div className="hidden sm:block w-px h-6 sm:h-8 bg-gray-200"></div>

        {/* Notifications */}
        <button className="relative bg-white rounded-lg p-2 sm:p-3 hover:shadow-lg transition-shadow border border-gray-200 flex-shrink-0">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] sm:text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold">3</span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-lg p-1.5 sm:p-2 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer flex-shrink-0">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=john"
            alt="User"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border-2 border-teal-400"
          />
          <div className="hidden xs:block">
            <p className="text-xs sm:text-sm font-bold text-gray-800">John Doe</p>
            <p className="text-[10px] sm:text-xs text-teal-500 font-semibold">Pro Plan</p>
          </div>
        </div>
      </div>
    </header>
  );
}