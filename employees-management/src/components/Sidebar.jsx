import React from "react";

const Sidebar = () => {
  return (
    <>
      <div className="fixed top-0 left-0 w-14 h-screen bg-white border-r border-gray-200 flex flex-col items-center py-6">
        {/* Logo */}
        <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center mb-8">
          <span className="text-white font-bold text-lg">E</span>
        </div>

        {/* Navigation Icons */}
        <div className="flex flex-col gap-4">
          <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center cursor-pointer">
            <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
              <path d="M12 4.5a2.5 2.5 0 0 0-2.5 2.5c0 .74.4 1.39 1 1.73v1.77h3v-1.77c.6-.34 1-.99 1-1.73a2.5 2.5 0 0 0-2.5-2.5zm-4 6v7a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-7h-8z" />
            </svg>
          </div>

          <div className="w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer">
            <svg width="20" height="20" fill="#9ca3af" viewBox="0 0 24 24">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
            </svg>
          </div>

          <div className="w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer">
            <svg width="20" height="20" fill="#9ca3af" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
