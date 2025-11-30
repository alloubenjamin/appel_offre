import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* SIDEBAR FIXE */}
      <div className="fixed top-0 left-0 h-screen w-64 bg-white shadow-lg z-50">
        <Sidebar />
      </div>

      {/* CONTENU PRINCIPAL */}
      <div className="flex-1 ml-64">

        {/* TOPBAR FIXE */}
        <div className="fixed top-0 left-64 right-0 h-16 bg-white shadow-md z-40">
          <Topbar />
        </div>

        {/* CONTENU DE LA PAGE (sous le topbar) */}
        <main className="pt-20 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
