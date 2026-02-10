"use client";

import React, { useEffect, useState, useCallback } from 'react';
import {
  Search, Filter, LayoutGrid, List, ChevronDown, X, Loader2, Sparkles, Tag, Target
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useToastStore } from '@/store/toastStore';
import activityService from '@/services/activityService';
import StudentActivityCard from '@/components/activities/StudentActivityCard';

type ViewMode = 'card' | 'list';
type ScopeFilter = 'all' | 'my-faculty';
type SortBy = 'date' | 'name' | 'seats' | 'hours';

export default function StudentActivitiesPage() {
  const { user } = useAuthStore();
  const toast = useToastStore();

  // States
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [skillFilters, setSkillFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const [masterData, setMasterData] = useState({
    categories: [] as any[],
    faculties: [] as any[]
  });

  const skillOptions = [
    { id: 'S1', name: 'ทักษะด้านวิชาการ/วิชาชีพ', color: 'bg-blue-500' },
    { id: 'S2', name: 'ทักษะด้านกีฬา/สุขภาพ', color: 'bg-emerald-500' },
    { id: 'S3', name: 'ทักษะด้านศิลปวัฒนธรรม', color: 'bg-amber-500' },
    { id: 'S4', name: 'ทักษะด้านจิตอาสา/บำเพ็ญประโยชน์', color: 'bg-rose-500' },
    { id: 'S5', name: 'ทักษะด้านเทคโนโลยี/นวัตกรรม', color: 'bg-indigo-500' },
  ];

  // Fetch activities
  const fetchActivities = useCallback(async () => {
    setLoading(true);
    try {
      const [activitiesRes, masterRes] = await Promise.all([
        activityService.getAll(),
        activityService.getMasterData()
      ]);
      console.log("activity = ", activitiesRes.data);
      setActivities(activitiesRes.data);
      setMasterData(masterRes);
    } catch (err: any) {
      toast.error('ไม่สามารถโหลดข้อมูลกิจกรรมได้');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchActivities();
  }, []);

  // Filter and sort activities
  const filteredActivities = activities
    .filter((act) => {
      // Search filter
      if (searchTerm && !act.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Scope filter
      if (scopeFilter === 'my-faculty') {
        if (!act.target_faculties || act.target_faculties.length === 0) {
          return true; // Open to all
        }
        if (!act.target_faculties.includes(user?.faculty_code)) {
          return false;
        }
      }

      // Category filter
      if (categoryFilter !== 'all' && act.category_id.toString() !== categoryFilter) {
        return false;
      }

      // Skill filters
      if (skillFilters.length > 0) {
        if (!act.skills || !skillFilters.some((skill) => act.skills.includes(skill))) {
          return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'date':
          comparison = new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
          break;
        case 'name':
          comparison = a.title.localeCompare(b.title, 'th');
          break;
        case 'seats':
          const seatsA = a.max_slots - (a.current_enrolled || 0);
          const seatsB = b.max_slots - (b.current_enrolled || 0);
          comparison = seatsA - seatsB;
          break;
        case 'hours':
          comparison = a.hours_total - b.hours_total;
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

  // Handle registration
  const handleRegister = async (activityId: string) => {
    try {
      // TODO: Call API to register
      // await activityService.register(activityId);
      toast.success('สมัครเข้าร่วมกิจกรรมสำเร็จ!');
      fetchActivities(); // Refresh data
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'เกิดข้อผิดพลาดในการสมัคร');
    }
  };

  // Toggle skill filter
  const toggleSkillFilter = (skillId: string) => {
    setSkillFilters((prev) =>
      prev.includes(skillId) ? prev.filter((s) => s !== skillId) : [...prev, skillId]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      day: 'numeric',
      month: 'short',
      year: '2-digit'
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="text-indigo-600" size={28} />
            รายการกิจกรรม
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            ค้นหาและสมัครเข้าร่วมกิจกรรมที่คุณสนใจ
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
        {/* Row 1: Scope + Search + View Mode */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Scope Filter */}
          <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl w-fit">
            <button
              onClick={() => setScopeFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${scopeFilter === 'all'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              ทั้งหมด
            </button>
            <button
              onClick={() => setScopeFilter('my-faculty')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${scopeFilter === 'my-faculty'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              คณะของฉัน
            </button>
          </div>

          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="ค้นหากิจกรรม..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl w-fit">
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
        </div>

        {/* Row 2: Category + Sort + Count */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Category Filter */}
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border-none rounded-2xl py-2.5 pl-10 pr-10 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-indigo-100 outline-none appearance-none cursor-pointer"
            >
              <option value="all">ทุกประเภท</option>
              {masterData.categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>

          {/* Sort */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [sort, order] = e.target.value.split('-');
                setSortBy(sort as SortBy);
                setSortOrder(order as 'asc' | 'desc');
              }}
              className="bg-slate-50 border-none rounded-2xl py-2.5 pl-10 pr-10 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-indigo-100 outline-none appearance-none cursor-pointer"
            >
              <option value="date-asc">วันที่: ใกล้ถึงก่อน</option>
              <option value="date-desc">วันที่: ไกลสุดก่อน</option>
              <option value="name-asc">ชื่อ: A-Z</option>
              <option value="name-desc">ชื่อ: Z-A</option>
              <option value="seats-desc">ที่นั่งว่าง: มาก-น้อย</option>
              <option value="seats-asc">ที่นั่งว่าง: น้อย-มาก</option>
              <option value="hours-desc">ชั่วโมง: มาก-น้อย</option>
              <option value="hours-asc">ชั่วโมง: น้อย-มาก</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>

          {/* Results Count */}
          <div className="flex items-center gap-2 text-slate-500 text-sm font-medium ml-auto">
            <Target size={16} />
            <span>พบ {filteredActivities.length} กิจกรรม</span>
          </div>
        </div>

        {/* Row 3: Skills Filter */}
        {/* <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase">กรองตามทักษะ</label>
          <div className="flex flex-wrap gap-2">
            {skillOptions.map((skill) => (
              <button
                key={skill.id}
                onClick={() => toggleSkillFilter(skill.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${skillFilters.includes(skill.id)
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {skill.id} {skill.name}
              </button>
            ))}
            {skillFilters.length > 0 && (
              <button
                onClick={() => setSkillFilters([])}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-all"
              >
                <X size={12} className="inline mr-1" />
                ล้างทักษะ
              </button>
            )}
          </div>
        </div> */}

      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="animate-spin text-indigo-600" size={48} />
          <p className="text-slate-400 font-medium">กำลังโหลดกิจกรรม...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredActivities.length === 0 && (
        <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="text-slate-400" size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">ไม่พบกิจกรรม</h3>
          <p className="text-slate-500 mb-4">
            ลองเปลี่ยนเกณฑ์การค้นหาหรือกรอง หรือลองค้นหาด้วยคำอื่น
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setSkillFilters([]);
              setScopeFilter('all');
            }}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        </div>
      )}

      {/* Activities Grid/List */}
      {!loading && filteredActivities.length > 0 && (
        <>
          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredActivities.map((activity) => (
                <StudentActivityCard
                  key={activity.id}
                  data={activity}
                  onRegister={handleRegister}
                  isRegistered={false} // TODO: Check from user's registrations
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr className="text-slate-500 text-xs font-bold uppercase">
                      <th className="px-6 py-4">กิจกรรม</th>
                      <th className="px-6 py-4">วันที่</th>
                      <th className="px-6 py-4">ที่นั่ง</th>
                      <th className="px-6 py-4">ชั่วโมง</th>
                      <th className="px-6 py-4">สถานะ</th>
                      <th className="px-6 py-4 text-right">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredActivities.map((activity) => (
                      <tr key={activity.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-800 line-clamp-1">{activity.title}</div>
                          <div className="text-xs text-slate-500">{activity.category_name}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {formatDate(activity.start_date)}
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-700">
                          {activity.current_enrolled || 0}/{activity.max_slots}
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-700">
                          {activity.hours_total} ชม.
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                            เปิดรับสมัคร
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleRegister(activity.id)}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all"
                          >
                            สมัคร
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}