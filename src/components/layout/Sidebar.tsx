"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CalendarDays, History, UserCircle, LogOut, Menu, X, GraduationCap } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

const Sidebar = () => {
  //const [isOpen, setIsOpen] = useState(false); // State สำหรับเปิด-ปิดบน Mobile
  const { isSidebarOpen, closeSidebar, toggleSidebar } = useUIStore();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['STUDENT', 'STAFF', 'ADMIN', 'EXECUTIVE'] },
    { name: 'กิจกรรม', icon: CalendarDays, path: '/activities', roles: ['STUDENT', 'STAFF'] },
    { name: 'จัดการกิจกรรมของฉัน', icon: CalendarDays, path: '/activities/manage', roles: ['STAFF'] },
    { name: 'ประวัติของฉัน', icon: History, path: '/history', roles: ['STUDENT'] },
    { name: 'ข้อมูลส่วนตัว', icon: UserCircle, path: '/profile', roles: ['STUDENT', 'STAFF', 'ADMIN', 'EXECUTIVE'] },
  ];

  //const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* --- Mobile Hamburger Button --- */}
      {/* <button 
        onClick={toggleSidebar}
        className="fixed top-5 left-4 z-[60] p-2 bg-white rounded-lg shadow-md lg:hidden text-slate-600"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button> */}

      {/* --- Overlay (Mobile Only) --- */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50 lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* --- Sidebar Main --- */}
      <aside className={`flex flex-col min-h-screen 
        fixed inset-y-0 left-0 z-55 w-72 bg-white border-r border-slate-100 transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo Section */}
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">MSU Activity</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => {
            if (!item.roles.includes(user?.role_name || '')) return null;
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path} onClick={() => closeSidebar()}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-indigo-50/50'
                  }`}>
                  <item.icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-50">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 rounded-2xl transition-all">
            <LogOut size={20} />
            <span className="font-medium">ออกจากระบบ</span>
          </button>
        </div>

      </aside>
    </>
  );
};

export default Sidebar;