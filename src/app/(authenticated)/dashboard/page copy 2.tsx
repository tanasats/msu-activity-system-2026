"use client";
import React from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  Trophy, 
  ArrowUpRight 
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend 
} from 'recharts';

// ข้อมูลจำลองสำหรับกราฟแท่ง (Monthly Activity)
const activityData = [
  { name: 'ม.ค.', hours: 12 },
  { name: 'ก.พ.', hours: 18 },
  { name: 'มี.ค.', hours: 8 },
  { name: 'เม.ย.', hours: 5 },
  { name: 'พ.ค.', hours: 22 },
  { name: 'มิ.ย.', hours: 15 },
];

// ข้อมูลจำลองสำหรับ Donut Chart (Skills S1-S5)
const skillData = [
  { name: 'S1: ปรับตัว', value: 30 },
  { name: 'S2: วิเคราะห์', value: 20 },
  { name: 'S3: วุฒิภาวะ', value: 15 },
  { name: 'S4: สร้างสรรค์', value: 25 },
  { name: 'S5: ผู้นำ', value: 10 },
];

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Header Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-800">ภาพรวมกิจกรรม</h1>
        <p className="text-slate-500 text-sm">ยินดีต้อนรับกลับมา! ตรวจสอบสถานะชั่วโมงสะสมของคุณได้ที่นี่</p>
      </div>

      {/* 2. Stat Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="กิจกรรมที่เข้าร่วม" 
          value="12 รายการ" 
          icon={<CheckCircle2 size={24} />} 
          trend="+2 จากเดือนที่แล้ว"
        />
        <StatCard 
          title="ชั่วโมงสะสมรวม" 
          value="54.5 ชม." 
          icon={<Clock size={24} />} 
          trend="เป้าหมาย 60 ชม."
        />
        <StatCard 
          title="คะแนนความประพฤติ" 
          value="100" 
          icon={<Users size={24} />} 
        />
        <StatCard 
          title="กิจกรรมที่รอดำเนินการ" 
          value="2" 
          icon={<ArrowUpRight size={24} />} 
        />
      </div>

      {/* 3. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* กราฟแท่งรายเดือน */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">สถิติการเก็บชั่วโมง (รายเดือน)</h3>
            <select className="bg-slate-50 border-none text-sm font-medium text-slate-500 rounded-xl px-4 py-2 outline-none">
              <option>ปีการศึกษา 2568</option>
              <option>ปีการศึกษา 2567</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* กราฟวงกลม Skills S1-S5 */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center">
          <h3 className="text-lg font-bold text-slate-800 self-start mb-2">เป้าหมายทักษะ</h3>
          <p className="text-sm text-slate-400 self-start mb-8 text-pretty">สัดส่วนชั่วโมงสะสมแยกตามทักษะ $S1 - S5$</p>
          
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {skillData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="block text-2xl font-bold text-slate-800">75%</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Complete</span>
            </div>
          </div>

          <div className="mt-4 w-full space-y-3">
            {skillData.map((skill, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[idx]}}></div>
                  <span className="text-xs text-slate-600 font-medium">{skill.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-800">{skill.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}