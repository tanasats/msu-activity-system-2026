// src/app/(dashboard)/layout.tsx
"use client";
import { useAuthStore } from '@/store/authStore';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import ToastContainer from '@/components/ui/ToastContainer';

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const { user } = useAuthStore();

//   return (
//     <div className="flex h-screen bg-[#F8F9FD]">
//       {/* Sidebar */}
//       <Sidebar />
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Header */}
//         <Header />
//         <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#F8F9FD] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative overflow-y-auto">
        <Header />
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}