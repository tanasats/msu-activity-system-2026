"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Save, Calendar, MapPin, Users, FileText,
    CheckCircle2, ChevronLeft, Loader2, Building2, Clock, Search, X, ImagePlus, Upload, Sparkles
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import activityService from '@/services/activityService';
import { ActivityData } from '@/services/activityService';

export default function CreateActivityPage() {
    const router = useRouter();
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [facultySearch, setFacultySearch] = useState('');
    // 1. เพิ่ม State ใน CreateActivityPage
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    // Master Data State
    const [masterData, setMasterData] = useState({
        categories: [] as any[],
        organizers: [] as any[],
        faculties: [] as any[]
    });

    // Form State ตาม Schema ใหม่
    const [formData, setFormData] = useState<ActivityData>({
        title: '',
        description: '',
        academic_year: new Date().getFullYear() + 543,
        semester: 1,
        org_id: '',
        category_id: '',
        location: '',
        max_slots: 0,
        hours_total: 0,
        skills: [],
        target_faculties: [],

        // Initial State สำหรับฟิลด์ใหม่
        start_date: '',
        end_date: '',
        open_reg_date: '',
        close_reg_date: '',
        budget_source: '',
        budget_requested: 0,
        budget_actual: 0
    });

    // 1. กำหนดข้อมูลทักษะ (ปกติอาจจะมาจาก Master Data หรือนิยามไว้)
const skillOptions = [
  { id: 'S1', name: 'ทักษะด้านความรู้พื้นฐาน', color: 'bg-blue-500' },
  { id: 'S2', name: 'ทักษะด้านการสื่อสาร', color: 'bg-emerald-500' },
  { id: 'S3', name: 'ทักษะด้านภาวะผู้นำ', color: 'bg-amber-500' },
  { id: 'S4', name: 'ทักษะด้านความคิดสร้างสรรค์', color: 'bg-purple-500' },
  { id: 'S5', name: 'ทักษะด้านคุณธรรมจริยธรรม', color: 'bg-rose-500' },
];

    useEffect(() => {
        // โหลดข้อมูล Master Data มาใส่ Dropdown
        const loadData = async () => {
            try {
                const data = await activityService.getMasterData();
                setMasterData(data);
            } catch (err) {
                console.error("Failed to load master data");
            }
        };
        loadData();
    }, []);

    // ฟังก์ชัน Helper สำหรับการจัดการ Input เปลี่ยนแปลง
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
    };

    const handleSkillToggle = (id: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.includes(id) ? prev.skills.filter(s => s !== id) : [...prev.skills, id]
        }));
    };

    const handleTargetFacultyToggle = (id: number) => {
        setFormData(prev => ({
            ...prev,
            target_faculties: prev.target_faculties.includes(id)
                ? prev.target_faculties.filter(f => f !== id)
                : [...prev.target_faculties, id]
        }));
    };

    // 2. ฟังก์ชันจัดการเมื่อเลือกไฟล์
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // จำกัด 2MB
                alert("ไฟล์รูปภาพต้องมีขนาดไม่เกิน 2MB");
                return;
            }
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await activityService.create(formData);
            alert('สร้างกิจกรรมสำเร็จ! ระบบได้สร้างรหัสกิจกรรมอัตโนมัติเรียบร้อยแล้ว');
            router.push('/activities/manage');
        } catch (error: any) {
            alert(error.response?.data?.message || 'เกิดข้อผิดพลาด');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500">
            <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-all">
                <ChevronLeft size={20} /> ย้อนกลับ
            </button>
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 md:p-12">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">สร้างกิจกรรมใหม่</h1>
                    <p className="text-slate-500 mb-10 text-sm">ข้อมูลนี้จะถูกนำไปสร้างรหัสกิจกรรมตามรูปแบบ <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-indigo-600">A0016611xx</span></p>

                    <form onSubmit={handleSubmit} className="space-y-8">


                        {/* 3. UI ส่วนอัปโหลดรูปภาพ (วางไว้บนสุดของฟอร์ม) */}
                        <div className="space-y-4 mb-10">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-2 bg-pink-500 rounded-xl text-white shadow-lg shadow-pink-100">
                                    <Sparkles size={20} />
                                </div>
                                <h2 className="font-bold text-slate-800">รูปภาพหน้าปกกิจกรรม</h2>
                            </div>

                            <div
                                className={`
      relative group cursor-pointer overflow-hidden rounded-2xl border-4 border-dashed transition-all duration-500
      ${previewImage ? 'border-transparent shadow' : 'border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-indigo-200'}
      aspect-21/9 flex items-center justify-center
    `}
                                onClick={() => document.getElementById('cover-upload')?.click()}
                            >
                                {previewImage ? (
                                    <>
                                        <img src={previewImage} alt="Preview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                            <Upload size={32} className="mb-2 animate-bounce" />
                                            <span className="font-bold">คลิกเพื่อเปลี่ยนรูปภาพ</span>
                                            <span className="text-xs opacity-80">ขนาดแนะนำ 1200 x 515 px</span>
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center text-slate-400">
                                        <div className="p-5 bg-white rounded-full mb-4 group-hover:scale-110 transition-transform">
                                            <ImagePlus size={40} className="text-indigo-400" />
                                        </div>
                                        <p className="font-bold text-slate-500">คลิกเพื่ออัปโหลดรูปหน้าปก</p>
                                        <p className="text-xs mt-1">PNG, JPG หรือ WEBP (ไม่เกิน 2MB)</p>
                                    </div>
                                )}
                                <input
                                    id="cover-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </div>
                        </div>



                        {/* ส่วนที่ 1: ข้อมูลสำหรับการ Generate ID */}
                        <div className="bg-indigo-50/30 p-6 rounded-[2rem] border border-indigo-50 grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="md:col-span-2 space-y-2">
                                <label className="font-bold text-indigo-600 uppercase ml-1">หน่วยงานผู้จัด (Org Code)</label>
                                <select
                                    required
                                    className="w-full bg-white border-none rounded-xl py-3 px-4 outline-none text-sm font-medium shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, org_id: e.target.value })}
                                >
                                    <option value="">เลือกหน่วยงาน</option>
                                    {masterData.organizers.map(org => (
                                        <option key={org.id} value={org.id}>[{org.org_code}] {org.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="font-bold text-indigo-600 uppercase ml-1">ประเภทกิจกรรม</label>
                                <select
                                    required
                                    className="w-full bg-white border-none rounded-xl py-3 px-4 outline-none text-sm font-medium shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                                >
                                    <option value="">เลือกประเภทกิจกรรม</option>
                                    {masterData.categories.map(item => (
                                        <option key={item.id} value={item.id}>[{item.id}] {item.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="font-bold text-indigo-600 uppercase ml-1">ปีการศึกษา (พ.ศ.)</label>
                                <input
                                    required type="number"
                                    value={formData.academic_year}
                                    className="w-full bg-white border-none rounded-xl py-3 px-4 outline-none text-sm font-medium shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, academic_year: parseInt(e.target.value) })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="font-bold text-indigo-600 uppercase ml-1">ภาคเรียน</label>
                                <select
                                    className="w-full bg-white border-none rounded-xl py-3 px-4 outline-none text-sm font-medium shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
                                >
                                    <option value="1">ภาคเรียนที่ 1</option>
                                    <option value="2">ภาคเรียนที่ 2</option>
                                    <option value="3">ภาคเรียนที่ 3 (ฤดูร้อน)</option>
                                </select>
                            </div>

                        </div>

                        {/* ส่วนที่ 2: ข้อมูลรายละเอียด */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">ชื่อกิจกรรม</label>
                                <input
                                    required type="text" placeholder="ระบุชื่อกิจกรรมที่ชัดเจน..."
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3.5 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                        </div>


<div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
    <div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">ชั่วโมงกิจกรรมรวม</label>
                                <div className="relative">
                                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        required type="number" step="0.5" placeholder="เช่น 3.0"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-6 outline-none"
                                        onChange={(e) => setFormData({ ...formData, hours_total: parseFloat(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">จำนวนรับ (คน)</label>
                                <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        required type="number" placeholder="0"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-6 outline-none"
                                        onChange={(e) => setFormData({ ...formData, max_slots: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>
    

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">สถานที่</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        required type="text" placeholder="ระบุสถานที่จัด..."
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-6 outline-none"
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                            </div>

    </div>

                            {/* เพิ่มส่วน Description (ที่ขาดไป) */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-sm font-bold text-slate-700">คำอธิบายและรายละเอียดโครงการ</label>
                                    {/* <span className="text-[10px] text-slate-400 font-medium">รองรับเนื้อหาและกำหนดการ</span> */}
                                </div>
                                <div className="relative group">

                                    <textarea
                                        name="description"
                                        rows={6}
                                        placeholder="ระบุรายละเอียดกิจกรรม วัตถุประสงค์ หรือกำหนดการคร่าวๆ เพื่อให้นิสิตเข้าใจกิจกรรมมากขึ้น..."
                                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-5 pl-6 pr-6 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all outline-none text-slate-700 leading-relaxed resize-none"
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                            </div>
</div>





{/* Skills (S1-S5) */}
              {/* <div className="space-y-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <FileText className="text-indigo-600" size={18} /> ทักษะที่ได้รับ (Skill)
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {['S1', 'S2', 'S3', 'S4', 'S5'].map(s => (
                    <button
                      key={s} type="button"
                      onClick={() => handleSkillToggle(s)}
                      className={`flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
                        formData.skills.includes(s) ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-50 text-slate-500'
                      }`}
                    >
                      <span className="text-sm font-bold">{s}</span>
                      {formData.skills.includes(s) && <CheckCircle2 size={16} />}
                    </button>
                  ))}
                </div>
              </div> */}

<div className="space-y-6 pt-8 border-t border-slate-100">
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div className="flex items-center gap-2">
      <div className="p-2 bg-amber-500 rounded-xl text-white shadow-lg shadow-amber-100">
        <FileText size={20} />
      </div>
      <div>
        <h2 className="font-bold text-slate-800">ทักษะที่ได้รับ (Activity Skills)</h2>
        <p className="text-[11px] text-slate-400 font-medium">เลือกทักษะที่นิสิตจะได้รับจากการเข้าร่วม (เลือกได้สูงสุด 5 ทักษะ)</p>
      </div>
    </div>
  </div>

  {/* แสดง Skill ที่เลือกแล้ว (Selected Skill Badges) */}
  <div className="min-h-[50px] p-4 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-wrap gap-2">
    {formData.skills.length === 0 ? (
      <span className="text-sm text-slate-400 italic mx-auto my-auto">ยังไม่ได้เลือกทักษะที่เกี่ยวข้อง</span>
    ) : (
      formData.skills.map(skillId => {
        const skill = skillOptions.find(s => s.id === skillId);
        return (
          <div 
            key={skillId} 
            className={`flex items-center gap-2 ${skill?.color || 'bg-slate-600'} text-white pl-3 pr-1.5 py-1.5 rounded-xl text-xs font-bold animate-in zoom-in duration-200`}
          >
            <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px]">{skillId}</span>
            {skill?.name}
            <button 
              type="button" 
              onClick={() => handleSkillToggle(skillId)}
              className="p-0.5 hover:bg-black/10 rounded-md transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        );
      })
    )}
  </div>

  {/* คลังทักษะ (Skill Pool) */}
  <div className="flex flex-wrap max-h-80 overflow-y-auto scrollbar-hide">
    {skillOptions.map((skill) => {
      const isSelected = formData.skills.includes(skill.id);
      return (
        <button
          key={skill.id}
          type="button"
          onClick={() => handleSkillToggle(skill.id)}

          className={`
                flex items-center justify-center py-1 px-5 m-1 rounded-2xl text-[14px] transition-all border-2 
            ${isSelected 
              ? 'bg-white border-amber-400 shadow-md shadow-amber-50 hidden' 
              : 'bg-white border-slate-100 hover:border-slate-200'}
          `}
        >
          {/* <div className="flex items-center justify-between w-full mb-1">
            <span className={`
              text-[10px] font-black px-2 py-0.5 rounded-lg transition-colors
              ${isSelected ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}
            `}>
              {skill.id}
            </span>
            {isSelected && <CheckCircle2 className="text-amber-500" size={16} />}
          </div> */}
          <span className="line-clamp-1">
            {skill.id} : {skill.name}
          </span>
        </button>
      );
    })}
  </div>
</div>







                        {/* เพิ่ม Section ใหม่ในฟอร์ม */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6  pt-10">
                            {/* <div className="md:col-span-2 flex items-center gap-2 mb-2">
                                <h2 className="font-bold text-slate-800">ช่วงเวลาและงบประมาณ</h2>
                            </div> */}

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">วันที่เริ่มกิจกรรม</label>
                                <input
                                    type="datetime-local"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    // onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">วันที่สิ้นสุดกิจกรรม</label>
                                <input
                                    type="datetime-local"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    // onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">วันที่เปิดรับสมัคร</label>
                                <input
                                    type="datetime-local"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    // onChange={(e) => setFormData({ ...formData, open_reg_date: e.target.value })}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">วันที่ปิดรับสมัคร</label>
                                <input
                                    type="datetime-local"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    // onChange={(e) => setFormData({ ...formData, close_reg_date: e.target.value })}
                                    onChange={handleChange}
                                />
                            </div>
















                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">แหล่งงบประมาณ</label>
                                <input
                                    type="text"
                                    placeholder="เช่น งบประมาณแผ่นดิน / งบรายได้"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    onChange={(e) => setFormData({ ...formData, budget_source: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">งบประมาณที่ขอ (บาท)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    onChange={(e) => setFormData({ ...formData, budget_requested: parseFloat(e.target.value) })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">งบประมาณที่ใช้จริง (บาท)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none"
                                    onChange={(e) => setFormData({ ...formData, budget_actual: parseFloat(e.target.value) })}
                                />
                            </div>
                        </div>







                        <div className="space-y-6 pt-8 border-t border-slate-100">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-100">
                                        <Building2 size={20} />
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-slate-800">คณะเป้าหมายที่เข้าร่วมได้</h2>
                                        <p className="text-[11px] text-slate-400 font-medium">เลือกคณะที่อนุญาตให้นิสิตสมัครกิจกรรมนี้ (เลือกได้หลายคณะ)</p>
                                    </div>
                                </div>

                                {/* ปุ่มลัดสำหรับการเลือกด่วน */}
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, target_faculties: masterData.faculties.map(f => f.id) })}
                                        className="text-[10px] font-bold px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-all"
                                    >
                                        เลือกทุกคณะ
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, target_faculties: [] })}
                                        className="text-[10px] font-bold px-3 py-1.5 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-100 transition-all"
                                    >
                                        ล้างค่า
                                    </button>
                                </div>
                            </div>

                            {/* แสดงคณะที่เลือกแล้ว (Selected Badges) */}
                            <div className="min-h-[50px] p-4 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-wrap gap-2">
                                {formData.target_faculties.length === 0 ? (
                                    <span className="text-sm text-slate-400 italic mx-auto my-auto">ยังไม่ได้เลือกคณะเป้าหมาย (หากไม่เลือก นิสิตจะเห็นทุกคณะ)</span>
                                ) : (
                                    formData.target_faculties.map(facId => {
                                        const fac = masterData.faculties.find(f => f.id === facId);
                                        return (
                                            <div key={facId} className="flex items-center gap-2 bg-indigo-600 text-white pl-3 pr-1.5 py-1.5 rounded-xl text-xs font-bold animate-in zoom-in duration-200">
                                                {fac?.name}
                                                <button
                                                    type="button"
                                                    onClick={() => handleTargetFacultyToggle(facId)}
                                                    className="p-0.5 hover:bg-indigo-500 rounded-md transition-colors"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {/* คลังคณะพร้อมช่องค้นหา */}
                            <div className="space-y-4">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="text"
                                        placeholder="พิมพ์ชื่อคณะเพื่อค้นหา..."
                                        className="w-full bg-white border-2 border-slate-100 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:border-indigo-100 outline-none transition-all"
                                        onChange={(e) => setFacultySearch(e.target.value)}
                                    />
                                </div>

                                {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-h-80 overflow-y-auto p-1 scrollbar-hide"> */}
                                <div className="flex flex-wrap max-h-80 overflow-y-auto scrollbar-hide">
                                    {masterData.faculties
                                        .filter(f => f.name.includes(facultySearch))
                                        .map((fac) => {
                                            const isSelected = formData.target_faculties.includes(fac.id);
                                            return (
                                                <button
                                                    key={fac.id}
                                                    type="button"
                                                    onClick={() => handleTargetFacultyToggle(fac.id)}
                                                    className={`
                flex items-center justify-center py-1 px-5 m-1 rounded-2xl text-[14px] transition-all border-2 
                ${isSelected
                                                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm hidden'
                                                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-200'}
              `}
                                                >
                                                    <span className="line-clamp-1">{fac.name}</span>
                                                </button>
                                            );
                                        })}
                                </div>
                            </div>
                        </div>







                        <button
                            type="submit" disabled={loading}
                            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                            สร้างและยืนยันรหัสกิจกรรม
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}