"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Save, Calendar, MapPin, Users, FileText,
    CheckCircle2, ChevronLeft, Loader2, Building2,
    Clock, ImagePlus, Upload, Sparkles, Search, X, DollarSign, Trash2,
    FolderOpen
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useToastStore } from '@/store/toastStore';
import activityService, { ActivityData, DocumentAttachment } from '@/services/activityService';

export default function CreateActivityPage() {
    const router = useRouter();
    const { token } = useAuthStore();
    const toast = useToastStore();

    // --- States ---
    const [loading, setLoading] = useState(false);

    const [isOrgOpen, setIsOrgOpen] = useState(false);
    const [orgSearch, setOrgSearch] = useState('');
    const [facultySearch, setFacultySearch] = useState('');
    //const [selectedDocs, setSelectedDocs] = useState<File[]>([]);
    const [selectedDocs, setSelectedDocs] = useState<DocumentAttachment[]>([]);
    // ภาพหน้าปก 
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const [masterData, setMasterData] = useState({
        categories: [] as any[],
        organizers: [] as any[],
        faculties: [] as any[]
    });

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
        start_date: '',
        end_date: '',
        open_reg_date: '',
        close_reg_date: '',
        budget_source: '',
        budget_requested: 0,
        budget_actual: 0
    });

    // รายการทักษะ S1-S5
    const skillOptions = [
        { id: 'S1', name: 'ทักษะด้านวิชาการ/วิชาชีพ', color: 'bg-blue-500' },
        { id: 'S2', name: 'ทักษะด้านกีฬา/สุขภาพ', color: 'bg-emerald-500' },
        { id: 'S3', name: 'ทักษะด้านศิลปวัฒนธรรม', color: 'bg-amber-500' },
        { id: 'S4', name: 'ทักษะด้านจิตอาสา/บำเพ็ญประโยชน์', color: 'bg-rose-500' },
        { id: 'S5', name: 'ทักษะด้านเทคโนโลยี/นวัตกรรม', color: 'bg-indigo-500' },
    ];

    // --- Effects ---
    useEffect(() => {
        const loadMasterData = async () => {
            try {
                const data = await activityService.getMasterData();
                setMasterData(data);
            } catch (err) {
                console.error("Failed to fetch master data", err);
            }
        };
        loadMasterData();
    }, []);

    // --- Handlers ---
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value
        }));
    };

    // จัดการภาพหน้าปก
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]; // ดึงไฟล์แรกที่เลือก
        if (file) {
            // 1. เก็บไฟล์ดิบไว้ใน State เพื่อส่งไป Backend
            setSelectedFile(file);

            // 2. สร้างภาพตัวอย่าง (Preview) เพื่อแสดงบน UI
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSkillToggle = (id: string) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.includes(id)
                ? prev.skills.filter(s => s !== id)
                : [...prev.skills, id]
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // สร้าง Instance ของ FormData
        const data = new FormData();
        // --- 1. ข้อมูลตัวอักษร ---
        Object.entries(formData).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                data.append(key, JSON.stringify(value));
            } else {
                data.append(key, value.toString());
            }
        });
        // --- 2. รูปภาพหน้าปก (ส่งไฟล์ที่เก็บไว้ใน selectedFile) ---
        if (selectedFile) {
            data.append('cover_image', selectedFile);
        }
        // --- 3. เอกสารโครงการ ---
        selectedDocs.forEach((doc) => {
            data.append('documents', doc.file);
            data.append('document_names', doc.display_name);
        });
        // --- เรียก service เพื่อส่งข้อมูล
        try {
            await activityService.create(data);
            toast.success('บันทึกกิจกรรมและอัปโหลดไฟล์เรียบร้อย!');
            router.push('/activities/manage');
        } catch (error: any) {
            console.log(error);
            toast.error(error.response?.data?.message || 'เกิดข้อผิดพลาด');
        } finally {
            setLoading(false);
        }
    };

    const selectedOrg = masterData.organizers.find(org => org.id.toString() === formData.org_id.toString());

    // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //   if (e.target.files) {
    //     const filesArray = Array.from(e.target.files);
    //     // เช็คประเภทไฟล์ (รับเฉพาะ PDF/Doc) และขนาด (ไม่เกิน 5MB)
    //     const validFiles = filesArray.filter(file => {
    //       if (file.type !== 'application/pdf') {
    //         alert(`${file.name} ไม่ใช่ไฟล์ PDF`);
    //         return false;
    //       }
    //       if (file.size > 5 * 1024 * 1024) {
    //         alert(`${file.name} ขนาดใหญ่เกิน 5MB`);
    //         return false;
    //       }
    //       return true;
    //     });
    //     setSelectedDocs(prev => [...prev, ...validFiles]);
    //   }
    // };
    // const removeFile = (index: number) => {
    //   setSelectedDocs(prev => prev.filter((_, i) => i !== index));
    // };

    // 1. ฟังก์ชันจัดการเมื่อเลือกไฟล์ (Set Default Name เป็นชื่อไฟล์)
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            const newAttachments: DocumentAttachment[] = filesArray.map(file => ({
                file: file,
                display_name: file.name // ค่าเริ่มต้นเป็นชื่อไฟล์
            }));
            setSelectedDocs(prev => [...prev, ...newAttachments]);
        }
    };

    // 2. ฟังก์ชันแก้ไขชื่อเอกสาร
    const handleDisplayNameChange = (index: number, newName: string) => {
        setSelectedDocs(prev => {
            const updated = [...prev];
            updated[index].display_name = newName;
            return updated;
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-24 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold transition-all group">
                    <div className="p-2 rounded-xl group-hover:bg-indigo-50">
                        <ChevronLeft size={24} />
                    </div>
                    ย้อนกลับ
                </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Cover Image Section */}
                <div className="bg-white p-2 rounded-[3rem] shadow-sm border border-slate-100">
                    <div
                        className="aspect-video relative rounded-[2.5rem] overflow-hidden bg-indigo-50/50 border-4 border-dashed border-slate-100 flex items-center justify-center group cursor-pointer"
                        onClick={() => document.getElementById('cover-input')?.click()}
                    >
                        {previewImage ? (
                            <>
                                <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                    <Upload size={32} className="mb-2 animate-bounce" />
                                    <span className="font-bold">คลิกเพื่อเปลี่ยนรูปภาพ</span>
                                    <span className="text-xs opacity-80">แนะนำขนาด 16:9 (เช่น 1280 x 720 px)</span>
                                </div>
                            </>
                        ) : (
                            <div className="text-center space-y-2">
                                <div className="bg-white p-4 rounded-full shadow-md inline-block text-indigo-500 mb-2 animate-bounce">
                                    <ImagePlus size={32} />
                                </div>
                                <p className="text-slate-500 font-bold">คลิกเพื่ออัปโหลดหน้าปกโครงการ</p>
                                <p className="text-xs text-slate-400">แนะนำขนาด 16:9 (เช่น 1280 x 720 px)</p>
                            </div>
                        )}
                        <input id="cover-input" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </div>
                </div>

                <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 p-8 md:p-12 space-y-12">
                    {/* 2. General Information Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                <Sparkles size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">ข้อมูลทั่วไป</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="md:col-span-4 space-y-2">
                                <label className="text-slate-500">ชื่อกิจกรรมกิจกรรม <span className="text-red-500">*</span></label>
                                <input required name="title" type="text" placeholder="ระบุชื่อกิจกรรม..." className="w-full bg-indigo-50/50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700" onChange={handleChange} />
                            </div>

                            <div className="md:col-span-4 space-y-2">
                                <label className="text-slate-500">คำอธิบายและรายละเอียดโครงการ</label>
                                <textarea name="description" rows={4} className="w-full text-blue-700 bg-indigo-50/50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all leading-relaxed" placeholder="วัตถุประสงค์และรายละเอียด..." onChange={handleChange}></textarea>
                            </div>

                            {/* Organization Searchable Picker */}
                            <div className="md:col-span-2 space-y-2 relative">
                                <label className="text-slate-500">หน่วยงานผู้จัด</label>
                                <div onClick={() => setIsOrgOpen(!isOrgOpen)} className="w-full bg-indigo-50/50 border-2 border-transparent rounded-2xl py-3 px-6 flex items-center justify-between cursor-pointer">
                                    <span className="text text-blue-700 line-clamp-1">{selectedOrg ? `[${selectedOrg.org_code}] ${selectedOrg.name}` : "..."}</span>
                                    <ChevronLeft className={`transition-transform ${isOrgOpen ? "-rotate-90" : "rotate-180"}`} size={18} />
                                </div>
                                {isOrgOpen && (
                                    <div className="absolute z-50 w-full mt-2 bg-white rounded-3xl shadow-2xl border border-slate-100 p-4 space-y-4 animate-in zoom-in-95">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <input type="text" className="w-full bg-indigo-50/50 rounded-xl py-2 pl-10 pr-4 text-sm outline-none" placeholder="ค้นหารหัสหรือชื่อ..." value={orgSearch} onChange={(e) => setOrgSearch(e.target.value)} /></div>
                                        <div className="max-h-60 overflow-y-auto space-y-1">
                                            {masterData.organizers.filter(o => o.name.toLowerCase().includes(orgSearch.toLowerCase()) || o.org_code.toLowerCase().includes(orgSearch.toLowerCase())).map(org => (
                                                <div key={org.id} onClick={() => { setFormData({ ...formData, org_id: org.id }); setIsOrgOpen(false); setOrgSearch(''); }} className="p-2 hover:bg-indigo-50/50 rounded-xl cursor-pointer text-sm font-medium text-slate-600">[{org.org_code}] {org.name}</div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-slate-500">ปีการศึกษา</label>
                                <input name="academic_year" type="number" value={formData.academic_year} className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700" onChange={handleChange} />
                            </div>

                            <div className="space-y-2">
                                <label className="text-slate-500">ภาคเรียน</label>
                                <select name="semester" value={formData.semester} className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700 appearance-none" onChange={handleChange}>
                                    <option value="1">1</option><option value="2">2</option><option value="3">3</option>
                                </select>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-slate-500">ประเภทกิจกรรม</label>
                                <select required name="category_id" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700 appearance-none" onChange={handleChange}>
                                    <option value="">...</option>
                                    {masterData.categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-slate-500">ชั่วโมงกิจกรรม</label>
                                <input required name="hours_total" type="number" step="0.5" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700" placeholder="0.0" onChange={handleChange} />
                            </div>

                            <div className="space-y-2">
                                <label className="text-slate-500">จำนวนรับสมัคร</label>
                                <input required name="max_slots" type="number" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700" placeholder="0" onChange={handleChange} />
                            </div>

                            <div className="md:col-span-4 space-y-2">
                                <label className="text-slate-500">สถานที่จัดกิจกรรม</label>
                                <div className="relative">
                                    {/* <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} /> */}
                                    <input required name="location" type="text" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-blue-700" placeholder="ระบุตึก ห้อง หรือลิงก์ออนไลน์" onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. Timeline & Budget Section */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                    <Calendar size={24} />
                                </div>
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">กำหนดการ (Schedule)</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-1">
                                    <label className="text-slate-500">วันที่เปิดรับสมัคร</label>
                                    <input required name="open_reg_date" value={formData.open_reg_date} type="datetime-local" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-slate-500">วันที่ปิดรับสมัคร</label>
                                    <input required name="close_reg_date" value={formData.close_reg_date} type="datetime-local" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-slate-500">วันที่เริ่มจัดกิจกรรม</label>
                                    <input required name="start_date" value={formData.start_date} type="datetime-local" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-slate-500">วันที่สิ้นสุดกิจกรรม</label>
                                    <input required name="end_date" value={formData.end_date} type="datetime-local" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                    <DollarSign size={24} />
                                </div>
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">งบประมาณ (Budget)</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-1"><label className="text-slate-500">แหล่งเงิน</label>
                                    <input name="budget_source" value={formData.budget_source} type="text" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                                <div className="space-y-1"><label className="text-slate-500">งบประมาณที่ขอ</label>
                                    <input name="budget_requested" value={formData.budget_requested} type="number" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                                <div className="space-y-1"><label className="text-slate-500">งบประมาณใช้จริง</label>
                                    <input name="budget_actual" value={formData.budget_actual} type="number" className="w-full bg-indigo-50/50 rounded-2xl py-3 px-6 outline-none text-blue-700 focus:ring-2 focus:ring-indigo-100 transition-all" onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. Skills Selection Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                <FileText size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">ทักษะที่ได้รับ (Skills)</h3>
                        </div>

                        {/* <div className="flex flex-wrap gap-2 p-4 bg-indigo-50/50 rounded-3xl border-2 border-dashed border-slate-200 min-h-[60px]">
                            {formData.skills.length === 0 && <span className="text-slate-400  italic mx-auto">ยังไม่ได้เลือกทักษะ</span>}
                            {formData.skills.map(s => (
                                <div key={s} className="bg-amber-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-in zoom-in">
                                    {s} <button type="button" onClick={() => handleSkillToggle(s)}><X size={14} /></button>
                                </div>
                            ))}
                        </div> */}
                        {/* <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                            {skillOptions.map(skill => (
                                <button key={skill.id} type="button" onClick={() => handleSkillToggle(skill.id)} className={`p-2 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${formData.skills.includes(skill.id) ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-slate-50 bg-white text-slate-400 hover:border-slate-200'}`}>
                                    <span className="text">{skill.id}</span>
                                    <span className="text font-medium opacity-100 text-center">{skill.name}</span>
                                </button>
                            ))}
                        </div> */}
                        <div className="flex flex-wrap gap-2">
                            {skillOptions.map(skill => (
                                <button key={skill.id} type="button" onClick={() => handleSkillToggle(skill.id)}
                                    className={`border-2 py-1 px-4 rounded-xl text-[16px] transition-all cursor-pointer  ${formData.skills.includes(skill.id) ? 'bg-blue-600 text-white border-blue-400' : 'bg-white text-slate-500 border-slate-200 hover:bg-indigo-50/50 hover:border-blue-300 transition-all '}`}>
                                    <span className="text">{skill.id}</span>&nbsp;
                                    <span className="text font-medium opacity-100 text-center">{skill.name}</span>
                                </button>
                            ))}
                        </div>

                    </section>

                    {/* 5. Target Faculties Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                <Building2 size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">คณะเป้าหมาย</h3>
                        </div>

                        {/* <div className="flex gap-2">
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
                        </div> */}

                        {/* <div className="flex flex-wrap gap-2 p-4 bg-indigo-50/30 rounded-3xl border-2 border-dashed border-indigo-100 min-h-[60px]">
                            {formData.target_faculties.length === 0 && <span className="text-indigo-400 italic mx-auto">ยังไม่ได้เลือกคณะ (นิสิตทุกคนจะสมัครได้)</span>}
                            {formData.target_faculties.map(id => (
                                <div key={id} className="bg-indigo-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-in zoom-in">
                                    {masterData.faculties.find(f => f.id === id)?.name} <button type="button" onClick={() => handleTargetFacultyToggle(id)}><X size={14} /></button>
                                </div>
                            ))}
                        </div> */}

                        {/* <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input type="text" className="w-full border-2 border-slate-100 rounded-2xl py-2 pl-10 pr-4 text-sm focus:border-indigo-100 outline-none transition-all" placeholder="ค้นหาคณะ..." value={facultySearch} onChange={(e) => setFacultySearch(e.target.value)} /></div> */}

                        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1 scrollbar-hide">
                            {masterData.faculties.filter(f => f.name.toLowerCase().includes(facultySearch.toLowerCase())).map(fac => (
                                <button key={fac.id} type="button" onClick={() => handleTargetFacultyToggle(fac.id)} className={`p-2 rounded-xl text-[10px] font-bold border transition-all ${formData.target_faculties.includes(fac.id) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-100'}`}>{fac.name}</button>
                            ))}
                        </div> */}
                        <div className='flex flex-wrap gap-2'>
                            {masterData.faculties.filter(f => f.name.toLowerCase().includes(facultySearch.toLowerCase())).map(fac => (
                                <button key={fac.id} type="button" onClick={() => handleTargetFacultyToggle(fac.id)}
                                    className={`border-2 py-1 px-4 rounded-xl text-[16px] transition-all cursor-pointer ${formData.target_faculties.includes(fac.id) ? 'bg-blue-600 text-white border-blue-400' : 'bg-white text-slate-500 border-slate-200 hover:bg-indigo-50/50 hover:border-blue-300 transition-all '}`}>{fac.name}</button>
                            ))}
                        </div>
                    </section>


                    <section className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-600 rounded-xl text-white">
                                <FolderOpen size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">เอกสารประกอบโครงการ (PDF)</h3>
                        </div>


                        <div className="grid grid-cols-1 gap-4">
                            {/* Dropzone */}
                            <div onClick={() => document.getElementById('doc-upload')?.click()}
                                className="p-6 border-2 border-dashed border-slate-200 rounded-4xl flex flex-col items-center justify-center bg-indigo-50/50/50 hover:bg-indigo-50/50 hover:border-blue-300 transition-all cursor-pointer group">
                                <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                    <Upload className="text-blue-700" size={32} />
                                </div>
                                <p className="font-bold text-slate-600">คลิกเพื่อแนบเอกสารโครงการ</p>
                                <p className="text-xs text-slate-400 mt-1">เฉพาะไฟล์ PDF ขนาดไม่เกิน 5MB</p>
                                <input id="doc-upload" type="file" multiple accept=".pdf" className="hidden" onChange={handleFileChange} />
                            </div>

                            {/* รายการไฟล์ที่เลือกพร้อมช่องแก้ชื่อ */}
                            <div className="space-y-3">
                                {selectedDocs.map((doc, index) => (
                                    <div key={index} className="flex flex-col md:flex-row items-center gap-4 pl-2 pr-4 py-2 bg-white border-2 border-slate-200 rounded-3xl animate-in slide-in-from-bottom-2">
                                        <div className="flex items-center gap-3 flex-1 w-full">
                                            <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
                                                <FileText size={24} />
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                {/* <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">ชื่อเรียกเอกสาร (นิสิตจะเห็นชื่อนี้)</label> */}
                                                <input
                                                    type="text"
                                                    value={doc.display_name}
                                                    onChange={(e) => handleDisplayNameChange(index, e.target.value)}
                                                    className="w-full bg-indigo-50/50 border-none rounded-xl py-2 px-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 outline-none"
                                                    placeholder="ระบุชื่อเอกสาร..."
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end ">
                                            <span className="text-[14px] font-mono text-slate-400 bg-indigo-50/50 px-2 py-2 rounded-xl">
                                                {(doc.file.size / 1024 / 1024).toFixed(2)} MB
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => setSelectedDocs(prev => prev.filter((_, i) => i !== index))}
                                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <Trash2 size={24} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* {selectedDocs.length > 0 && JSON.stringify(selectedDocs)} */}
                    </section>





                    {/* Submit Action */}
                    <div className="border-t border-slate-100 flex gap-4">
                        <button type="submit" disabled={loading} className="flex-1 bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50">
                            {loading ? <Loader2 className="animate-spin" /> : <Save />}
                            {loading ? 'กำลังบันทึกข้อมูล...' : 'บันทึกและสร้างรหัสกิจกรรม'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}