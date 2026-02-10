"use client";
import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
//import { ActivityCard } from '@/components/activities/ActivityCard';
import { Search, Filter, Plus } from 'lucide-react';

export default function ActivityListPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('all');

  // ข้อมูลจำลอง (ในอนาคตจะ fetch จาก API โดยส่ง user.faculty_code ไปด้วย)
  const activities = [
    { id: '1', title: 'อบรมเขียนโปรแกรม Next.js', date: '15 ก.พ. 2569', location: 'ห้อง Lab 1 สำนักคอมฯ', faculty_name: 'สำนักคอมพิวเตอร์', current_participants: 45, max_participants: 50, skills: ['S2', 'S4'], image: '' },
    { id: '2', title: 'กิจกรรมจิตอาสาปลูกป่า', date: '20 ก.พ. 2569', location: 'สวนป่ามหาบัณฑิต', faculty_name: 'คณะเกษตรศาสตร์', current_participants: 120, max_participants: 200, skills: ['S3', 'S5'], image: '' },
    // ... เพิ่มข้อมูลอื่น ๆ
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">รายการกิจกรรม</h1>
          <p className="text-sm text-slate-500">ค้นหาและลงทะเบียนกิจกรรมที่คุณสนใจ</p>
        </div>
        
        {/* แสดงปุ่มเพิ่มกิจกรรมเฉพาะ STAFF/ADMIN */}
        {(user?.role_name === 'STAFF' || user?.role_name === 'ADMIN') && (
          <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            <Plus size={20} />
            สร้างกิจกรรมใหม่
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl w-full md:w-auto">
          <button 
            onClick={() => setActiveTab('all')}
            className={`flex-1 md:flex-none px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
          >
            ทั้งหมด
          </button>
          <button 
            onClick={() => setActiveTab('my-faculty')}
            className={`flex-1 md:flex-none px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'my-faculty' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
          >
            คณะของฉัน ({user?.faculty_code})
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="ค้นหาชื่อกิจกรรม..." 
            className="w-full bg-slate-50 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 outline-none"
          />
        </div>
      </div>

      {/* Grid Card Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* {activities.map((act) => (
          //<ActivityCard key={act.id} activity={act} />
        ))} */}
      </div>
    </div>
  );
}