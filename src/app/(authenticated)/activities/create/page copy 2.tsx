"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Save, X, Calendar, MapPin, Users, 
  FileText, CheckCircle2, ChevronLeft, 
  Info, Loader2, Sparkles 
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import activityService from '@/services/activityService';

export default function CreateActivityPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);

  // State สำหรับข้อมูลฟอร์ม
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date_start: '',
    date_end: '',
    location: '',
    max_participants: 0,
    skills: [] as string[]
  });

  // ข้อมูลทักษะ S1-S5
  const skillOptions = [
    { id: 'S1', name: 'ด้านวิชาการ/วิชาชีพ', desc: 'พัฒนาความรู้ในสาขาวิชา', color: 'bg-blue-500' },
    { id: 'S2', name: 'ด้านกีฬา/สุขภาพ', desc: 'ส่งเสริมสุขภาวะที่ดี', color: 'bg-green-500' },
    { id: 'S3', name: 'ด้านศิลปวัฒนธรรม', desc: 'ทำนุบำรุงวัฒนธรรม', color: 'bg-orange-500' },
    { id: 'S4', name: 'ด้านจิตอาสา', desc: 'บำเพ็ญประโยชน์ต่อสังคม', color: 'bg-red-500' },
    { id: 'S5', name: 'ด้านเทคโนโลยี/นวัตกรรม', desc: 'ทักษะดิจิทัลสมัยใหม่', color: 'bg-indigo-500' },
  ];

  const handleSkillToggle = (skillId: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skillId)
        ? prev.skills.filter(id => id !== skillId)
        : [...prev.skills, skillId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.skills.length === 0) {
      alert('กรุณาเลือกทักษะที่นิสิตจะได้รับอย่างน้อย 1 ด้าน');
      return;
    }

    setLoading(true);
    try {
        console.log(formData);
      await activityService.create(formData);
      alert('สร้างกิจกรรมและเปิดรับสมัครเรียบร้อยแล้ว');
      router.push('/activities/manage');
      router.refresh();
    } catch (error: any) {
      alert(error.response?.data?.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumb & Action */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-medium text-sm group"
        >
          <div className="p-1.5 rounded-lg group-hover:bg-indigo-50 transition-colors">
            <ChevronLeft size={18} />
          </div>
          ย้อนกลับ
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 md:p-12">
          {/* Form Header */}
          <div className="flex items-start justify-between mb-10">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 tracking-tight">สร้างกิจกรรมใหม่</h1>
              <div className="flex items-center gap-2 mt-2 text-slate-500">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-sm">สังกัด: <span className="font-bold text-slate-700">{user?.faculty_name}</span></p>
              </div>
            </div>
            <div className="hidden sm:flex w-14 h-14 bg-indigo-50 rounded-2xl items-center justify-center text-indigo-600">
              <Sparkles size={28} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 1: ข้อมูลหลัก */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">ชื่อกิจกรรมกิจกรรม <span className="text-red-500">*</span></label>
                <input 
                  required
                  type="text"
                  placeholder="เช่น อบรมการใช้งาน Next.js เบื้องต้นสำหรับนิสิต"
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-3.5 px-6 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 transition-all outline-none text-slate-700"
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">วันที่และเวลาที่จัดกิจกรรม <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="datetime-local"
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-6 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 transition-all outline-none text-slate-700"
                      onChange={(e) => setFormData({...formData, date_start: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">จำนวนที่รับสมัคร <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="number"
                      min="1"
                      placeholder="เช่น 50"
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-6 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 transition-all outline-none text-slate-700"
                      onChange={(e) => setFormData({...formData, max_participants: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">สถานที่จัดกิจกรรม <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="text"
                      placeholder="ระบุตึก ห้อง หรือช่องทางออนไลน์"
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-6 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 transition-all outline-none text-slate-700"
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Skill Mapping */}
            <div className="pt-8 border-t border-slate-50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-600 rounded-lg text-white">
                    <FileText size={18} />
                  </div>
                  <h2 className="font-bold text-slate-800">การกำหนดทักษะที่ได้รับ (Skill Mapping)</h2>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">
                  <Info size={14} /> เลือกได้อย่างน้อย 1 ด้าน
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillOptions.map((skill) => {
                  const isSelected = formData.skills.includes(skill.id);
                  return (
                    <label 
                      key={skill.id}
                      className={`
                        relative flex items-center gap-4 p-5 rounded-[1.5rem] border-2 cursor-pointer transition-all duration-300
                        ${isSelected 
                          ? 'border-indigo-600 bg-indigo-50/40 shadow-sm shadow-indigo-100' 
                          : 'border-slate-100 bg-white hover:border-slate-200'}
                      `}
                    >
                      <input 
                        type="checkbox"
                        className="hidden"
                        checked={isSelected}
                        onChange={() => handleSkillToggle(skill.id)}
                      />
                      <div className={`w-12 h-12 rounded-2xl ${skill.color} flex items-center justify-center text-white font-black text-sm shadow-inner`}>
                        {skill.id}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${isSelected ? 'text-indigo-700' : 'text-slate-800'}`}>
                          {skill.name}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">
                          {skill.desc}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="bg-indigo-600 rounded-full p-0.5 animate-in zoom-in duration-300">
                          <CheckCircle2 className="text-white" size={20} />
                        </div>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-10 flex flex-col sm:flex-row gap-4">
              <button 
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 text-white py-4.5 rounded-[1.5rem] font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                {loading ? 'กำลังบันทึกข้อมูล...' : 'บันทึกและเปิดรับสมัคร'}
              </button>
              <button 
                type="button"
                onClick={() => router.back()}
                className="px-10 bg-slate-50 text-slate-500 py-4.5 rounded-[1.5rem] font-bold hover:bg-slate-100 transition-all active:scale-95 border border-slate-100"
              >
                ยกเลิก
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}