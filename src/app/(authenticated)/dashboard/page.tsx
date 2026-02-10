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
  PieChart, Pie, Cell, Legend ,
  Radar,RadarChart,PolarGrid,PolarAngleAxis,PolarRadiusAxis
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

// ข้อมูลสำหรับ Radar Chart (Skills S1-S5)
// value: ชั่วโมงที่ทำได้จริง, full: เป้าหมายขั้นต่ำที่มหาวิทยาลัยกำหนด
const skillData = [
  { subject: 'S1: ปรับตัว', A: 15, B: 20, fullMark: 20 },
  { subject: 'S2: วิเคราะห์', A: 18, B: 20, fullMark: 20 },
  { subject: 'S3: วุฒิภาวะ', A: 10, B: 20, fullMark: 20 },
  { subject: 'S4: สร้างสรรค์', A: 12, B: 20, fullMark: 20 },
  { subject: 'S5: ผู้นำ', A: 5, B: 20, fullMark: 20 },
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
{/* Radar Chart ทักษะ S1-S5 (ด้านขวา) */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-1">สมดุลทักษะ (Skill Chart)</h3>
          <p className="text-sm text-slate-400 mb-6">เสองสมดุลทักษะที่มีการจัดกิจกรรมให้นิสิตในปีนี้</p>
          
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 20]} tick={false} axisLine={false} />
                
                {/* พื้นที่สีคราม: ชั่วโมงที่นิสิตทำได้จริง */}
                <Radar
                  name="ชั่วโมงที่สะสม"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.5}
                />
                
                {/* เส้นประสีเทา: เกณฑ์มาตรฐาน (Optional) */}
                <Radar
                  name="เกณฑ์เป้าหมาย"
                  dataKey="B"
                  stroke="#cbd5e1"
                  fill="transparent"
                  strokeDasharray="4 4"
                />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 space-y-2">
             <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-3 h-3 rounded bg-indigo-500/50 border border-indigo-500"></div>
                <span>ชั่วโมงสะสมจริง</span>
             </div>
             <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-3 h-[2px] bg-slate-300 border-dashed border-t-2 border-slate-400"></div>
                <span>เป้าหมายตามเกณฑ์ (20 ชม./ด้าน)</span>
             </div>
          </div>
        </div>




      </div>
    </div>
  );
}