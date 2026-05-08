import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';


const AdminLayout = () => {
  return (
   <div className="flex flex-col min-h-screen bg-base-100 font-sans">
      <AdminHeader />
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden ">
        <AdminSidebar />
        <main className="flex-1 p-4 md:p-8 bg-base-200 overflow-y-auto overflow-x-hidden border-t md:border-t-0 md:border-l border-base-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;