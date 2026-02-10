"use client";
import React from 'react';
import { Search, Bell, ChevronDown, Hamburger, Menu } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore'; // นำเข้า Store ของเรา

const Header = () => {
  // ดึงข้อมูล user จาก Zustand Store
  const { toggleSidebar } = useUIStore();
  const { user } = useAuthStore();

  return (
    <header className="py-8 h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 md:px-8 flex items-center justify-between sticky top-0 z-10">
      
<div className="flex items-center gap-4">
        {/*ปุ่ม Toggle Sidebar - แสดงทุกหน้าจอ */}
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 hover:bg-slate-50 rounded-xl text-slate-600 transition-colors"
        >
          <Menu size={32} />
        </button>

        <div className="relative hidden lg:block group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="ค้นหา..." className="bg-slate-50 rounded-2xl py-2 pl-12 pr-4 w-48 lg:w-96 outline-none text-sm" />
        </div>
      </div>

      {/* Right Side Actions - ส่วนจัดการผู้ใช้งาน */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-100"></div>

        {/* User Profile Info - จุดที่แสดงชื่อและคณะ */}
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="text-right hidden sm:block">
            {/* แสดงชื่อเต็มของผู้ใช้งาน */}
            <p className="text-sm font-bold text-slate-800 leading-none">
              {user?.full_name || 'ไม่ระบุชื่อ'}
            </p>
            {/* แสดงคณะ (ถ้าเป็นนิสิต) หรือตำแหน่ง (ถ้าเป็นบุคลากร) */}
            <p className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-tighter">
              {/* {user?.user_type === 'STUDENT' 
                ? `คณะรหัส ${user?.faculty_code || '--'}` 
                : 'บุคลากร / เจ้าหน้าที่'} */}
              {user?.faculty_name || 'ไม่ระบุคณะ'}
            </p>
          </div>
          
          <div className="relative">
            {user?.profile_img ? (
              <img 
                src={user.profile_img} 
                alt="Profile" 
                className="w-11 h-11 rounded-xl object-cover ring-2 ring-slate-50 shadow-md group-hover:ring-indigo-100 transition-all"
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <ChevronDown size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;





// "use client";
// import React from 'react';
// import { Search, Bell, ChevronDown } from 'lucide-react';

// interface HeaderProps {
//   user: any;
// }

// const Header = ({ user }: HeaderProps) => {
//   return (
//     <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-10">
//       {/* Search Bar */}
//       <div className="relative w-96 group">
//         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
//         <input 
//           type="text" 
//           placeholder="ค้นหากิจกรรมหรือข้อมูล..." 
//           className="w-full bg-slate-50 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
//         />
//       </div>

//       {/* Right Side Actions */}
//       <div className="flex items-center gap-6">
//         {/* Notifications */}
//         <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
//           <Bell size={22} />
//           <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
//         </button>

//         {/* Vertical Divider */}
//         <div className="h-8 w-[1px] bg-slate-100"></div>

//         {/* User Profile */}
//         <div className="flex items-center gap-4 cursor-pointer group">
//           <div className="text-right">
//             <p className="text-sm font-bold text-slate-800 leading-none">{user?.full_name}</p>
//             <p className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-tighter">
//               {/* {user?.user_type === 'STUDENT' ? `รหัสนิสิต ${user?.student_id}` : 'เจ้าหน้าที่'} */}
//               {user?.full_name}
//             </p>
//           </div>
//           <div className="relative">
//             {user?.profile_img ? (
//               <img 
//                 src={user.profile_img} 
//                 alt="Profile" 
//                 className="w-11 h-11 rounded-xl object-cover ring-2 ring-slate-50 shadow-md group-hover:ring-indigo-100 transition-all"
//               />
//             ) : (
//               <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
//                 {user?.full_name?.charAt(0)}
//               </div>
//             )}
//             <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//           </div>
//           <ChevronDown size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
//         </div>
//       </div>
//       {JSON.stringify(user)}
//     </header>
//   );
// };

// export default Header;