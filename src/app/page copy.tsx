import React from 'react';
import { Flame, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const LandingPage = () => {
  return (
    <div className="bg-[#F8F9FD] min-h-screen">
      {/* Navbar สำหรับ Guest */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold">M</div>
            <span className="font-bold text-xl text-slate-800 hidden md:block">MSU Activity</span>
          </div>
          <Link href="/login" className="px-6 py-2.5 bg-primary text-white rounded-2xl font-semibold shadow-lg shadow-blue-200 hover:scale-105 transition-all">
            เข้าใช้งานด้วย @msu.ac.th
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6 py-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            ค้นพบกิจกรรมที่ <span className="text-primary underline decoration-blue-200">ใช่</span> <br/>
            เพื่อทักษะที่ <span className="text-primary">เหนือกว่า</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            รวบรวมกิจกรรมเสริมหลักสูตรทั้งหมดของมหาวิทยาลัยมหาสารคามไว้ในที่เดียว 
            สะสมชั่วโมงกิจกรรมง่ายๆ พร้อมรับ Transcript ดิจิทัล
          </p>
        </section>

        {/* Section: กิจกรรมที่กำลังมาแรง (Hot Activities) */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Flame size={24} /></div>
            <h2 className="text-2xl font-bold text-slate-800">กิจกรรมที่น่าสนใจ</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <ActivityCard key={item} isHot={true} />
            ))}
          </div>
        </section>

        {/* Section: กิจกรรมเปิดใหม่ (New Arrivals) */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-primary rounded-lg"><Sparkles size={24} /></div>
            <h2 className="text-2xl font-bold text-slate-800">เปิดใหม่ล่าสุด</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <ActivityCard key={item} isHot={false} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

// Sub-component: ActivityCard
const ActivityCard = ({ isHot }: { isHot: boolean }) => (
  <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
    <div className="aspect-video bg-slate-200 relative overflow-hidden">
      {/* ภาพจำลองกิจกรรม */}
      <img src="https://via.placeholder.com/400x225" alt="activity" className="object-cover w-full h-full" />
      {isHot && (
        <span className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Hot</span>
      )}
    </div>
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
        <span className="flex items-center gap-1"><Calendar size={14} /> 25 ม.ค. 67</span>
        <span className="bg-slate-50 px-2 py-1 rounded-lg">5 ชม.</span>
      </div>
      <h3 className="font-bold text-slate-800 group-hover:text-primary transition-colors">อบรมการเขียนโปรแกรม Next.js 14 สำหรับนิสิตใหม่</h3>
      <div className="flex items-center justify-between pt-2">
        <div className="flex -space-x-2">
            {/* จำลอง Avatar คนลงทะเบียน */}
            {[1,2,3].map(i => <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-300" />)}
            <span className="pl-4 text-xs text-slate-400 self-center">+120 คนสมัครแล้ว</span>
        </div>
        <Link href="/dashboard/register/1" className="p-2 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  </div>
);

export default LandingPage;