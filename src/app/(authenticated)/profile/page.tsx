"use client";
import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { 
  User, 
  Mail, 
  IdCard, 
  Building2, 
  Shield, 
  Calendar,
  Clock,
  Award,
  Edit
} from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuthStore();

  // Mock data สำหรับสถิติ (จะต้องดึงจาก API จริงในอนาคต)
  const stats = {
    activitiesJoined: 12,
    totalHours: 54.5,
    targetHours: 60,
    conductScore: 100,
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-800">ข้อมูลส่วนตัว</h1>
        <p className="text-slate-500 text-sm">จัดการและดูข้อมูลส่วนตัวของคุณ</p>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Header with gradient background */}
        <div className="h-32 bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 relative">
          <div className="absolute -bottom-16 left-8">
            <div className="w-32 h-32 rounded-3xl bg-white shadow-lg border-4 border-white overflow-hidden">
              {user.profile_img ? (
                <img 
                  src={user.profile_img} 
                  alt={user.full_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                  <User size={48} className="text-white" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-20 px-8 pb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-1">{user.full_name}</h2>
              <p className="text-sm text-slate-500 flex items-center gap-2">
                <Shield size={14} />
                {user.role_name === 'STUDENT' && 'นิสิต'}
                {user.role_name === 'STAFF' && 'เจ้าหน้าที่'}
                {user.role_name === 'ADMIN' && 'ผู้ดูแลระบบ'}
                {user.role_name === 'EXECUTIVE' && 'ผู้บริหาร'}
              </p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all font-medium">
              <Edit size={18} />
              แก้ไขข้อมูล
            </button>
          </div>

          {/* Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/50">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                <Mail size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-500 mb-1">อีเมล</p>
                <p className="text-sm font-medium text-slate-800 break-all">{user.email}</p>
              </div>
            </div>

            {/* Student ID */}
            {user.student_id && (
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/50">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                  <IdCard size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-1">รหัสนิสิต</p>
                  <p className="text-sm font-medium text-slate-800">{user.student_id}</p>
                </div>
              </div>
            )}

            {/* Faculty */}
            {user.faculty_name && (
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/50 md:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Building2 size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-1">คณะ</p>
                  <p className="text-sm font-medium text-slate-800">{user.faculty_name}</p>
                  {user.faculty_code && (
                    <p className="text-xs text-slate-400 mt-1">รหัสคณะ: {user.faculty_code}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Statistics - Only for Students */}
      {user.role_name === 'STUDENT' && (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8">
          <h3 className="text-lg font-bold text-slate-800 mb-6">สถิติกิจกรรม</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Activities Joined */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                  <Calendar size={20} />
                </div>
                <p className="text-sm font-medium text-slate-600">กิจกรรมที่เข้าร่วม</p>
              </div>
              <p className="text-3xl font-bold text-slate-800">{stats.activitiesJoined}</p>
              <p className="text-xs text-slate-500 mt-1">รายการ</p>
            </div>

            {/* Total Hours */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white">
                  <Clock size={20} />
                </div>
                <p className="text-sm font-medium text-slate-600">ชั่วโมงสะสม</p>
              </div>
              <p className="text-3xl font-bold text-slate-800">{stats.totalHours}</p>
              <p className="text-xs text-slate-500 mt-1">จาก {stats.targetHours} ชั่วโมง</p>
            </div>

            {/* Conduct Score */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                  <Award size={20} />
                </div>
                <p className="text-sm font-medium text-slate-600">คะแนนความประพฤติ</p>
              </div>
              <p className="text-3xl font-bold text-slate-800">{stats.conductScore}</p>
              <p className="text-xs text-slate-500 mt-1">คะแนน</p>
            </div>

            {/* Progress */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/50 border border-amber-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-white">
                  <Award size={20} />
                </div>
                <p className="text-sm font-medium text-slate-600">ความคืบหน้า</p>
              </div>
              <p className="text-3xl font-bold text-slate-800">
                {Math.round((stats.totalHours / stats.targetHours) * 100)}%
              </p>
              <p className="text-xs text-slate-500 mt-1">ของเป้าหมาย</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-600">ความคืบหน้าโดยรวม</p>
              <p className="text-sm font-bold text-indigo-600">
                {stats.totalHours} / {stats.targetHours} ชั่วโมง
              </p>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((stats.totalHours / stats.targetHours) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
