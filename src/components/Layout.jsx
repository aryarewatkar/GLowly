import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import QuickAddModal from './QuickAddModal';
import Toast from './Toast';

export default function Layout() {
  return (
    <div className="min-h-dvh bg-[#F6F2FF] text-[#1F1A2E] overflow-x-hidden">
      <Sidebar />
      <main className="md:pl-64 pb-28 md:pb-10 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Outlet />
        </div>
      </main>
      <BottomNav />
      <QuickAddModal />
      <Toast />
    </div>
  );
}
