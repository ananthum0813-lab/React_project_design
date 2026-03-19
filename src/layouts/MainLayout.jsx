import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Outlet } from "react-router-dom";
const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      {/* ml-64 matches the Sidebar width to prevent overlapping */}
      <main className="flex-1 ml-64 p-8">
        
        {/* Top Navigation */}
        <Navbar />

        {/* This is where Dashboard.jsx or any other page will render */}
        <div className="mt-4">
           <Outlet />

        </div>
        
      </main>
    </div>
  );
};

export default Layout;