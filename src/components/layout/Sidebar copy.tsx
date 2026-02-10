"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  CalendarDays, 
  History, 
  UserCircle, 
  PlusSquare, 
  Settings,
  LogOut,
  GraduationCap,BarChart3,PieChart
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from "next/navigation";

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  // const menuItems = [
  //   { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['STUDENT', 'STAFF'] },
  //   { name: 'กิจกรรมทั้งหมด', icon: CalendarDays, path: '/activities', roles: ['STUDENT', 'STAFF'] },
  //   { name: 'เพิ่มกิจกรรมใหม่', icon: PlusSquare, path: '/activities/create', roles: ['STAFF'] },
  //   { name: 'ประวัติกิจกรรม', icon: History, path: '/history', roles: ['STUDENT'] },
  //   { name: 'ข้อมูลส่วนตัว', icon: UserCircle, path: '/dashboard/profile', roles: ['STUDENT', 'STAFF'] },
  // ];

  // เพิ่มเมนูสำหรับผู้บริหารและ Admin ใน Sidebar.tsx
const menuItems = [
  { 
    name: 'Executive Overview', 
    icon: BarChart3, 
    path: '/dashboard/executive', 
    roles: ['EXECUTIVE', 'ADMIN', 'SUPER_ADMIN'] 
  },
  { 
    name: 'Faculty Statistics', 
    icon: PieChart, 
    path: '/dashboard/staff', 
    roles: ['STAFF'] 
  },
  { 
    name: 'My Progress', 
    icon: LayoutDashboard, 
    path: '/dashboard/student', 
    roles: ['STUDENT'] 
  },
  { name: 'กิจกรรมทั้งหมด', icon: CalendarDays, path: '/activities', roles: ['STUDENT', 'STAFF'] },
    { name: 'เพิ่มกิจกรรมใหม่', icon: PlusSquare, path: '/activities/create', roles: ['STAFF'] },
    { name: 'ประวัติกิจกรรม', icon: History, path: '/history', roles: ['STUDENT'] },
    { name: 'ข้อมูลส่วนตัว', icon: UserCircle, path: '/dashboard/profile', roles: ['STUDENT', 'STAFF'] },
];

const handleLogout = () => {
  logout();
  router.push('/');
};


  return (
    <aside className="w-72 h-screen bg-white border-r border-slate-100 flex flex-col sticky top-0">
      {/* Logo Section */}
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <GraduationCap size={24} />
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">MSU Activity</span>
      </div>
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-2">
        <p className="px-4 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-4">Main Menu</p>
        {menuItems.map((item) => {
          // กรองเมนูตาม User Type
          if (!item.roles.includes(user?.role_name || '')) return null;

          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                isActive 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <item.icon size={20} className={isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Support & Logout */}
      <div className="p-4 border-t border-slate-50">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-slate-500 hover:text-red-500 hover:bg-red-50 transition-all rounded-2xl font-medium"
        >
          <LogOut size={20} />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;