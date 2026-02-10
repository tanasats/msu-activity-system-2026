"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Plus, Edit, Trash2, Users, Calendar,
  Search, Filter, MoreVertical, AlertCircle, Loader2,
  LayoutGrid,
  List,
  Edit3
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useToastStore } from '@/store/toastStore';
import activityService from '@/services/activityService';
import ActivityCard from '@/components/activities/ActivityCard';
import ConfirmDialog from '@/components/ui/ConfirmDialog';




export default function StaffManagePage() {
  const { user } = useAuthStore();
  const toast = useToastStore();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');

  // State for confirmation dialog
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    activityId: string;
    activityTitle: string;
  }>({ isOpen: false, activityId: '', activityTitle: '' });

  // 1. ฟังก์ชันโหลดข้อมูลกิจกรรม
  const fetchMyActivities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await activityService.getMyFaculty();
      setActivities(response.data);
      console.log("fetchMyActivities", response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'ไม่สามารถโหลดข้อมูลกิจกรรมได้');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyActivities();
  }, [fetchMyActivities]);

  // 2. ฟังก์ชันลบกิจกรรม
  const handleDelete = (id: string, title: string) => {
    setConfirmDialog({ isOpen: true, activityId: id, activityTitle: title });
  };

  const confirmDelete = async () => {
    try {
      await activityService.delete(confirmDialog.activityId);
      setActivities(prev => prev.filter(act => act.id !== confirmDialog.activityId));
      toast.success('ลบกิจกรรมเรียบร้อยแล้ว');
    } catch (err) {
      toast.error('เกิดข้อผิดพลาดในการลบกิจกรรม');
    }
  };

  // 3. กรองข้อมูลตาม Search Term (Client-side Search)
  const filteredActivities = activities.filter(act =>
    act.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">จัดการกิจกรรม</h1>
          <p className="text-sm text-slate-500 font-medium">
            สังกัด: <span className="text-indigo-600">{user?.faculty_name}</span>
          </p>
        </div>
        <Link
          href="/activities/create"
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
        >
          <Plus size={20} />
          สร้างกิจกรรมใหม่
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="ค้นหากิจกรรมของคุณ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => setViewMode('card')}
            className={`p-2 rounded-xl transition-all ${viewMode === 'card'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-xl transition-all ${viewMode === 'list'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
              }`}
          >
            <List size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
          <Filter size={16} />
          <span>แสดงกิจกรรมทั้งหมด {filteredActivities.length} รายการ</span>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}









      {/* Table Section */}

      {/* <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">ชื่อกิจกรรม</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">วันที่จัด</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">จำนวนผู้สมัคร</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">สถานะ</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="animate-spin text-indigo-600" size={32} />
                      <p className="text-slate-400 font-medium">กำลังโหลดข้อมูลกิจกรรม...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredActivities.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <p className="text-slate-400 font-medium italic">ยังไม่มีกิจกรรมที่เปิดไว้ หรือไม่พบข้อมูลที่ค้นหา</p>
                  </td>
                </tr>
              ) : (
                filteredActivities.map((act) => (
                  <tr key={act.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className=" text-slate-800 text-base mb-0.5 group-hover:text-indigo-600 transition-colors">
                          {act.title}
                        </span>
                        <div className="flex gap-1">
                          {act.skills?.map((skill: string) => (
                            <span key={skill} className="text-[9px]  px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <Calendar size={16} className="text-slate-400" />
                        {new Date(act.start_date).toLocaleDateString('th-TH', { 
                          day: 'numeric', month: 'short', year: '2-digit' 
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[100px] bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-500 h-full transition-all duration-500" 
                            style={{ width: `${Math.min((act.current_slots / act.max_slots) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-600 whitespace-nowrap">
                          {act.current_participants || 0} / {act.max_slots}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-wide ${
                        act.status === 'OPEN' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {act.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex justify-end items-center gap-2">
                        <Link 
                          href={`/activities/edit/${act.id}`}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                          title="แก้ไขกิจกรรม"
                        >
                          <Edit size={18} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(act.id, act.title)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="ลบกิจกรรม"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div> */}




      {viewMode === 'card' ? (
        // --- Card View Grid ---
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} data={activity} onDelete={() => { }} />
          ))}
        </div>
      ) : (
        // --- List View Table ---
        <div className="bg-white rounded-4xl border border-slate-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr className="text-slate-500 text-sm font-bold">
                <th className="px-6 py-4">รหัสกิจกรรม</th>
                <th className="px-6 py-4">ชื่อกิจกรรม</th>
                <th className="px-6 py-4">วันที่จัดกิจกรรม</th>
                <th className="px-6 py-4 text-center">จำนวนรับ</th>
                <th className="px-6 py-4 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {activities.map((activity) => (
                <tr key={activity.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-indigo-600">{activity.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-700 line-clamp-1">{activity.title}</div>
                    <div className="text-[10px] text-slate-400">{activity.category_name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(activity.start_date).toLocaleDateString('th-TH')}
                  </td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-slate-600">
                    {activity.current_enrolled || 0} / {activity.max_slots}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {/* <button onClick={() => router.push(`/activities/edit/${activity.id}`)} className="p-2 hover:bg-blue-50 text-blue-500 rounded-lg transition-colors">
                  <Edit3 size={18} />
                </button> */}
                      <Link
                        href={`/activities/edit/${activity.id}`}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="แก้ไขกิจกรรม"
                      >
                        <Edit size={18} />
                      </Link>

                      <button onClick={() => handleDelete(activity.id, activity.title)} className="p-2 hover:bg-red-50 text-red-400 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}










      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title="ยืนยันการลบกิจกรรม"
        message={`คุณแน่ใจหรือไม่ว่าต้องการลบกิจกรรม "${confirmDialog.activityTitle}"? การกระทำนี้ไม่สามารถย้อนกลับได้`}
        confirmText="ลบกิจกรรม"
        cancelText="ยกเลิก"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDialog({ isOpen: false, activityId: '', activityTitle: '' })}
      />

    </div>
  );
}