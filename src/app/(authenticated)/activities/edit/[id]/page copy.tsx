"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
    Save, Calendar, MapPin, FileText,
    ChevronLeft, Loader2, ImagePlus, Upload, Sparkles, Search, X, DollarSign, Trash2, Building2, Clock
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import activityService, { ActivityData, DocumentAttachment } from '@/services/activityService';

export default function EditActivityPage() {
    const router = useRouter();
    const params = useParams();
    const activityId = params.id as string;

    // --- States ---
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [isOrgOpen, setIsOrgOpen] = useState(false);
    const [orgSearch, setOrgSearch] = useState('');
    const [facultySearch, setFacultySearch] = useState('');
    
    // สำหรับเอกสาร (จัดการเฉพาะไฟล์ใหม่ที่จะเพิ่ม)
    const [selectedDocs, setSelectedDocs] = useState<DocumentAttachment[]>([]);
    // สำหรับแสดงรายการเอกสารเดิมที่มีอยู่แล้วในระบบ
    const [existingDocs, setExistingDocs] = useState<any[]>([]);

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

    const skillOptions = [
        { id: 'S1', name: 'ทักษะด้านวิชาการ/วิชาชีพ', color: 'bg-blue-500' },
        { id: 'S2', name: 'ทักษะด้านกีฬา/สุขภาพ', color: 'bg-emerald-500' },
        { id: 'S3', name: 'ทักษะด้านศิลปวัฒนธรรม', color: 'bg-amber-500' },
        { id: 'S4', name: 'ทักษะด้านจิตอาสา/บำเพ็ญประโยชน์', color: 'bg-rose-500' },
        { id: 'S5', name: 'ทักษะด้านเทคโนโลยี/นวัตกรรม', color: 'bg-indigo-500' },
    ];

    // --- Helper: Format ISO Date to DateTime-Local format (YYYY-MM-DDThh:mm) ---
    const formatDateTime = (isoString: string) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        const tzoffset = date.getTimezoneOffset() * 60000; // offset in milliseconds
        const localISOTime = (new Date(date.getTime() - tzoffset)).toISOString().slice(0, 16);
        return localISOTime;
    };

    // --- Effects ---
    useEffect(() => {
        console.log("edit activityId :", activityId);
        const loadInitialData = async () => {
            try {
                setFetching(true);
                // 1. โหลด Master Data
                const mData = await activityService.getMasterData();
                setMasterData(mData);

                // 2. โหลดข้อมูลกิจกรรมเดิม
                const response = await activityService.getById(activityId);
                const act = response.data;

                // 3. Set ข้อมูลเดิมลง Form
                setFormData({
                    title: act.title || '',
                    description: act.description || '',
                    academic_year: act.academic_year,
                    semester: act.semester,
                    org_id: act.org_id,
                    category_id: act.category_id,
                    location: act.location || '',
                    max_slots: act.max_slots,
                    hours_total: act.hours_total,
                    skills: act.skills || [],
                    target_faculties: act.target_faculties || [],
                    start_date: formatDateTime(act.start_date),
                    end_date: formatDateTime(act.end_date),
                    open_reg_date: formatDateTime(act.open_reg_date),
                    close_reg_date: formatDateTime(act.close_reg_date),
                    budget_source: act.budget_source || '',
                    budget_requested: act.budget_requested,
                    budget_actual: act.budget_actual
                });

                // Set Preview Image เดิม
                if (act.images && act.images.length > 0) {
                    const mainImg = act.images.find((img: any) => img.is_main) || act.images[0];
                    setPreviewImage(`${process.env.NEXT_PUBLIC_API_URL}${mainImg.image_url}`);
                }

                // Set รายการเอกสารเดิม
                if (act.documents) {
                    setExistingDocs(act.documents);
                }

            } catch (err) {
                console.error("Failed to fetch data", err);
                alert("ไม่สามารถโหลดข้อมูลกิจกรรมได้");
                router.push('/activities/manage');
            } finally {
                setFetching(false);
            }
        };
        loadInitialData();
    }, [activityId]);

    // --- Handlers ---
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setPreviewImage(reader.result as string);
            reader.readAsDataURL(file);
        }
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
            target_faculties: prev.target_faculties.includes(id) ? prev.target_faculties.filter(f => f !== id) : [...prev.target_faculties, id]
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            const newAttachments: DocumentAttachment[] = filesArray.map(file => ({
                file: file,
                display_name: file.name
            }));
            setSelectedDocs(prev => [...prev, ...newAttachments]);
        }
    };

    const handleDisplayNameChange = (index: number, newName: string) => {
        setSelectedDocs(prev => {
            const updated = [...prev];
            updated[index].display_name = newName;
            return updated;
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        // --- 1. ข้อมูลตัวอักษร ---
        Object.entries(formData).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                data.append(key, JSON.stringify(value));
            } else {
                data.append(key, value?.toString() || '');
            }
        });

        // --- 2. รูปภาพหน้าปก (ส่งเฉพาะถ้ามีการเปลี่ยนรูปใหม่) ---
        if (selectedFile) {
            data.append('cover_image', selectedFile);
        }

        // --- 3. เอกสารโครงการใหม่ ---
        selectedDocs.forEach((doc) => {
            data.append('documents', doc.file);
            data.append('document_names', doc.display_name);
        });

        try {
            // เรียกใช้ service.update (ต้องส่ง ID ไปด้วย)
            await activityService.update(activityId, data);
            alert('อัปเดตกิจกรรมเรียบร้อยแล้ว!');
            router.push('/activities/manage');
        } catch (error: any) {
            alert(error.response?.data?.message || 'เกิดข้อผิดพลาดในการอัปเดต');
        } finally {
            setLoading(false);
        }
    };

    const selectedOrg = masterData.organizers.find(org => org.id.toString() === formData.org_id.toString());

    if (fetching) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-slate-400 gap-4">
                <Loader2 className="animate-spin text-indigo-500" size={48} />
                <p className="font-bold">กำลังโหลดข้อมูลกิจกรรม...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-24 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold transition-all group">
                    <div className="p-2 rounded-xl group-hover:bg-indigo-50">
                        <ChevronLeft size={20} />
                    </div>
                    ย้อนกลับ
                </button>
                <div className="px-4 py-2 bg-amber-50 text-red-600 rounded-2xl  border border-amber-100">
                    โหมดแก้ไขกิจกรรม: {activityId}xxx
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Cover Image Section */}
                <div className="bg-white p-2 rounded-[3rem] shadow-sm border border-slate-100">
                    <div
                        className="aspect-video relative rounded-[2.5rem] overflow-hidden bg-slate-50 border-4 border-dashed border-slate-100 flex items-center justify-center group cursor-pointer"
                        onClick={() => document.getElementById('cover-input')?.click()}
                    >
                        {previewImage ? (
                            <>
                                <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                    <Upload size={32} className="mb-2 animate-bounce" />
                                    <span className="font-bold">คลิกเพื่อเปลี่ยนรูปภาพใหม่</span>
                                    <span className="text-xs opacity-80">หากไม่เปลี่ยน จะใช้รูปเดิม</span>
                                </div>
                            </>
                        ) : (
                            <div className="text-center space-y-2">
                                <ImagePlus size={32} className="mx-auto text-indigo-500" />
                                <p className="text-slate-500 font-bold">อัปโหลดรูปหน้าปก</p>
                            </div>
                        )}
                        <input id="cover-input" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </div>
                </div>

                <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 p-8 md:p-12 space-y-12">
                    {/* 2. General Information Section */}
                    <section className="space-y-8">
                        <div className="flex items-center gap-3 text-indigo-600">
                            <Sparkles size={24} className="fill-current" />
                            <h2 className="text-2xl font-black">แก้ไขข้อมูลกิจกรรม</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="md:col-span-4 space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">ชื่อกิจกรรม <span className="text-red-500">*</span></label>
                                <input required name="title" value={formData.title} type="text" className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all font-bold text-slate-800" onChange={handleChange} />
                            </div>

                            <div className="md:col-span-4 space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">คำอธิบายและรายละเอียดโครงการ</label>
                                <textarea name="description" value={formData.description} rows={4} className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 outline-none focus:ring-2 focus:ring-indigo-100 transition-all text-slate-600 leading-relaxed" onChange={handleChange}></textarea>
                            </div>

                            <div className="md:col-span-2 space-y-2 relative">
                                <label className="text-xs font-black text-indigo-500 uppercase ml-1">หน่วยงานผู้จัด (ไม่สามารถเปลี่ยนได้)</label>
                                <div className="w-full bg-slate-100 border-2 border-transparent rounded-2xl py-3.5 px-6 flex items-center justify-between cursor-not-allowed opacity-70">
                                    <span className="text-sm font-bold text-slate-500">{selectedOrg ? `[${selectedOrg.org_code}]xx ${selectedOrg.name}` : "ไม่พบข้อมูลหน่วยงาน"}</span>
                                    <Building2 size={18} className="text-slate-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-indigo-500 uppercase ml-1">ปีการศึกษา</label>
                                <input name="academic_year" type="number" value={formData.academic_year} className="w-full bg-indigo-50/50 rounded-2xl py-3.5 px-6 outline-none font-bold text-indigo-900" onChange={handleChange} />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-indigo-500 uppercase ml-1">ภาคเรียน</label>
                                <select name="semester" value={formData.semester} className="w-full bg-indigo-50/50 rounded-2xl py-3.5 px-6 outline-none font-bold text-indigo-900 appearance-none" onChange={handleChange}>
                                    <option value="1">1</option><option value="2">2</option><option value="3">3</option>
                                </select>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">ประเภทกิจกรรม</label>
                                <select required name="category_id" value={formData.category_id} className="w-full bg-slate-50 rounded-2xl py-4 px-6 outline-none font-bold text-slate-800 appearance-none" onChange={handleChange}>
                                    {masterData.categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">ชั่วโมงกิจกรรม</label>
                                <input required name="hours_total" value={formData.hours_total} type="number" step="0.5" className="w-full bg-slate-50 rounded-2xl py-4 px-6 outline-none font-bold" onChange={handleChange} />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">จำนวนรับสมัคร</label>
                                <input required name="max_slots" value={formData.max_slots} type="number" className="w-full bg-slate-50 rounded-2xl py-4 px-6 outline-none font-bold" onChange={handleChange} />
                            </div>

                            <div className="md:col-span-4 space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">สถานที่จัดกิจกรรม</label>
                                <div className="relative">
                                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                    <input required name="location" value={formData.location} type="text" className="w-full bg-slate-50 rounded-2xl py-4 pl-14 pr-6 outline-none font-bold" onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. Timeline & Budget Section */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-slate-50">
                        <div className="space-y-6">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg"><Calendar size={20} className="text-indigo-500" /> กำหนดการ</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div className="space-y-1"><label className="text-slate-400 uppercase">วันที่เปิดรับสมัคร</label><input required name="open_reg_date" value={formData.open_reg_date} type="datetime-local" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                                <div className="space-y-1"><label className="text-slate-400 uppercase">วันที่ปิดรับสมัคร</label><input required name="close_reg_date" value={formData.close_reg_date} type="datetime-local" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                                <div className="space-y-1"><label className="text-emerald-500 uppercase">วันที่เริ่มจัดกิจกรรม</label><input required name="start_date" value={formData.start_date} type="datetime-local" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                                <div className="space-y-1"><label className="text-emerald-500 uppercase">วันที่สิ้นสุดกิจกรรม</label><input required name="end_date" value={formData.end_date} type="datetime-local" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg"><DollarSign size={20} className="text-emerald-500" /> งบประมาณ</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div className="space-y-1"><label className="text-emerald-600 uppercase">แหล่งเงิน</label><input name="budget_source" value={formData.budget_source} type="text" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                                <div className="space-y-1"><label className="text-emerald-600 uppercase">งบประมาณที่ขอ</label><input name="budget_requested" value={formData.budget_requested} type="number" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                                <div className="space-y-1"><label className="text-slate-400 uppercase">งบประมาณใช้จริง</label><input name="budget_actual" value={formData.budget_actual} type="number" className="w-full bg-slate-100 rounded-3xl py-4 px-6 outline-none" onChange={handleChange} /></div>
                            </div>
                        </div>
                    </section>

                    {/* 4. Skills & 5. Targets (Badge Lists) */}
                    <section className="space-y-8 pt-12 border-t border-slate-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="font-bold text-slate-800 text-lg">ทักษะที่ได้รับ</h3>
                                <div className="flex flex-wrap gap-2 min-h-[50px]">
                                    {skillOptions.map(skill => {
                                        const isSel = formData.skills.includes(skill.id);
                                        return (
                                            <button key={skill.id} type="button" onClick={() => handleSkillToggle(skill.id)} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isSel ? 'bg-amber-500 text-white shadow-lg shadow-amber-100' : 'bg-slate-100 text-slate-400'}`}>
                                                {skill.id}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-bold text-slate-800 text-lg">คณะเป้าหมาย ({formData.target_faculties.length})</h3>
                                <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1">
                                    {masterData.faculties.map(fac => {
                                        const isSel = formData.target_faculties.includes(fac.id);
                                        return (
                                            <button key={fac.id} type="button" onClick={() => handleTargetFacultyToggle(fac.id)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${isSel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-100'}`}>
                                                {fac.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. Documents Section */}
                    <section className="space-y-6 pt-12 border-t border-slate-50">
                        <h2 className="text-xl font-bold text-slate-800">จัดการเอกสารโครงการ</h2>
                        
                        {/* รายการเดิม */}
                        {existingDocs.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">เอกสารที่มีอยู่เดิม</p>
                                {existingDocs.map((doc, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><FileText size={18} /></div>
                                            <span className="text-sm font-bold text-slate-600">{doc.display_name}</span>
                                        </div>
                                        <span className="text-[10px] text-slate-400 italic">ไฟล์ระบบ</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-4">
                            <div onClick={() => document.getElementById('doc-upload')?.click()} className="border-2 border-dashed border-slate-200 rounded-[2rem] p-10 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer">
                                <Upload className="text-blue-500 mb-2" size={32} />
                                <p className="font-bold text-slate-600 text-sm">เพิ่มเอกสารใหม่</p>
                                <input id="doc-upload" type="file" multiple accept=".pdf" className="hidden" onChange={handleFileChange} />
                            </div>

                            <div className="space-y-3">
                                {selectedDocs.map((doc, index) => (
                                    <div key={index} className="flex flex-col md:flex-row items-center gap-4 p-4 bg-white border-2 border-slate-200 rounded-3xl animate-in zoom-in">
                                        <div className="flex items-center gap-3 flex-1 w-full">
                                            <div className="p-3 bg-indigo-50 text-indigo-500 rounded-2xl"><FileText size={24} /></div>
                                            <input type="text" value={doc.display_name} onChange={(e) => handleDisplayNameChange(index, e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-2 px-4 text-sm font-bold text-slate-700 outline-none" />
                                        </div>
                                        <button type="button" onClick={() => setSelectedDocs(prev => prev.filter((_, i) => i !== index))} className="p-2 text-red-400 hover:bg-red-50 rounded-xl"><Trash2 size={20} /></button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Action */}
                    <div className="pt-8 border-t border-slate-100">
                        <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50">
                            {loading ? <Loader2 className="animate-spin" /> : <Save />}
                            {loading ? 'กำลังบันทึกการเปลี่ยนแปลง...' : 'ยืนยันการอัปเดตข้อมูลกิจกรรม'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}