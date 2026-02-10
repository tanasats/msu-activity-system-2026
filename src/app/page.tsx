"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, CheckCircle, BarChart3, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FD] font-sans">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800">MSU Activity</span>
        </div>
        <Link 
          href="/login" 
          className="bg-white border border-slate-200 px-6 py-2.5 rounded-2xl font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
        >
          Sign In
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
          บันทึกทุกกิจกรรม <br /> 
          <span className="text-indigo-600">สร้างอนาคตที่ชัดเจน</span>
        </h1>
        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          ระบบจัดการทรานสคลิปกิจกรรมมหาวิทยาลัยมหาสารคาม 
          ช่วยให้คุณติดตามชั่วโมงกิจกรรม $S1 - S5$ ได้อย่างแม่นยำและสวยงาม
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link 
            href="/login" 
            className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 group"
          >
            เริ่มใช้งานระบบ
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { icon: <CheckCircle className="text-green-500" />, title: "ติดตามง่าย", desc: "ดูสถานะกิจกรรมที่ลงทะเบียนและผ่านการรับรองได้ทันที" },
            { icon: <BarChart3 className="text-blue-500" />, title: "วิเคราะห์ทักษะ", desc: "แสดงกราฟทักษะ $S1 - S5$ ให้เห็นจุดแข็งและจุดที่ต้องพัฒนา" },
            { icon: <ShieldCheck className="text-indigo-500" />, title: "ปลอดภัย", desc: "เข้าระบบด้วยอีเมลมหาวิทยาลัย มั่นใจในความเป็นส่วนตัว" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-left">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">{item.icon}</div>
              <h3 className="font-bold text-xl text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}