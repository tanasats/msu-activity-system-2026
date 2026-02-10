"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { 
  Save, X, Calendar, MapPin, Users, 
  FileText, CheckCircle2, ChevronLeft 
} from 'lucide-react';

export default function CreateActivityPage() {
  const router = useRouter();
  const { token, user } = useAuthStore();
  const [loading, setLoading] = useState(false);

  // State สำหรับเก็บข้อมูลฟอร์ม
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date_start: '',
    date_end: '',
    location: '',
    max_participants: '',
    skills: [] as string[] // เก็บค่า ['S1', 'S2', ...]
  });

  // รายการทักษะ S1-S5 (อ้างอิงตามมาตรฐานมหาวิทยาลัย)
  const skillOptions = [
    { id: 'S1', name: 'ทักษะด้านวิชาการ/วิชาชีพ', color: 'bg-blue-500' },
    { id: 'S2', name: 'ทักษะด้านกีฬา/สุขภาพ', color: 'bg-green-500' },
    { id: 'S3', name: 'ทักษะด้านศิลปวัฒนธรรม', color: 'bg-orange-500' },
    { id: 'S4', name: 'ทักษะด้านจิตอาสา/บำเพ็ญประโยชน์', color: 'bg-red-500' },
    { id: 'S5', name: 'ทักษะด้านเทคโนโลยี/นวัตกรรม', color: 'bg-indigo-500' },
  ];

  // จัดการการเลือกทักษะ (Skill Mapping)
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
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert('สร้างกิจกรรมสำเร็จแล้ว!');
        router.push('/activities/manage');
      }
    } catch (err) {
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ChevronLeft size={20} />
          <span className="font-medium">ย้อนกลับ</span>
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-slate-800">สร้างกิจกรรมใหม่</h1>
            <p className="text-slate-500 mt-2">กรอกข้อมูลรายละเอียดกิจกรรมเพื่อเปิดรับสมัครนิสิต</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* ส่วนข้อมูลพื้นฐาน */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">ชื่อกิจกรรม</label>
                <input 
                  required
                  type="text"
                  className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                  placeholder="เช่น โครงการอบรมทักษะการใช้ AI ในการทำงาน"
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">วันที่เริ่ม</label>
                <input 
                  required
                  type="datetime-local"
                  className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                  onChange={(e) => setFormData({...formData, date_start: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">จำนวนรับสมัคร (คน)</label>
                <input 
                  required
                  type="number"
                  className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                  placeholder="0"
                  onChange={(e) => setFormData({...formData, max_participants: e.target.value})}
                />
              </div>
            </div>

            {/* ส่วน Skill Mapping */}
            <div className="space-y-4 pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="text-indigo-600" size={20} />
                <h2 className="font-bold text-slate-800">การกำหนดทักษะที่ได้รับ (Skill Mapping)</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillOptions.map((skill) => (
                  <label 
                    key={skill.id}
                    className={`
                      relative flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all
                      ${formData.skills.includes(skill.id) 
                        ? 'border-indigo-600 bg-indigo-50/30' 
                        : 'border-slate-100 bg-white hover:border-slate-200'}
                    `}
                  >
                    <input 
                      type="checkbox"
                      className="hidden"
                      checked={formData.skills.includes(skill.id)}
                      onChange={() => handleSkillToggle(skill.id)}
                    />
                    <div className={`w-10 h-10 rounded-xl ${skill.color} flex items-center justify-center text-white font-bold text-xs`}>
                      {skill.id}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-bold ${formData.skills.includes(skill.id) ? 'text-indigo-600' : 'text-slate-700'}`}>
                        {skill.name}
                      </p>
                    </div>
                    {formData.skills.includes(skill.id) && <CheckCircle2 className="text-indigo-600" size={20} />}
                  </label>
                ))}
              </div>
            </div>

            {/* ปุ่มบันทึก */}
            <div className="pt-6 flex gap-4">
              <button 
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
              >
                {loading ? 'กำลังบันทึก...' : (
                  <>
                    <Save size={20} />
                    บันทึกและเปิดรับสมัคร
                  </>
                )}
              </button>
              <button 
                type="button"
                onClick={() => router.back()}
                className="px-8 bg-slate-50 text-slate-500 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all"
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