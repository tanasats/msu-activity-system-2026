"use client";

import React from 'react';
import { Calendar, MapPin, Users, Edit3, Trash2, Clock, Tag } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ActivityCardProps {
  data: any;
  onDelete: (id: string) => void;
}

export default function ActivityCard({ data, onDelete }: ActivityCardProps) {
  const router = useRouter();

  // Helper สำหรับแปลงวันที่
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      day: 'numeric',
      month: 'short',
      year: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      {/* 1. Image Section (16:9) */}
      <div className="aspect-video relative overflow-hidden bg-slate-100">
        <img
          src={data.cover_image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${data.cover_image}` : '/api/placeholder/400/225'}
          alt={data.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black shadow-sm flex items-center gap-1.5">
            <Tag size={12} />
            {data.category_name || 'ทั่วไป'}
          </span>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="p-6 space-y-4">
        <div>
          <div className="flex justify-between items-start gap-2 mb-1">
            <span className="text-[10px] font-bold text-indigo-500 font-mono tracking-tighter bg-indigo-50 px-2 py-0.5 rounded-md">
              {data.id}
            </span>
            <span className="text-[10px] font-bold text-slate-400">
               ปี {data.academic_year}/{data.semester}
            </span>
          </div>
          <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {data.title}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 text-slate-500">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
              <Calendar size={14} />
            </div>
            <span className="text-[11px] font-medium">{formatDate(data.start_date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
              <Users size={14} />
            </div>
            <span className="text-[11px] font-bold text-slate-700">
              {data.current_enrolled || 0}/{data.max_slots}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-500">
          <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
            <MapPin size={14} />
          </div>
          <span className="text-[11px] font-medium line-clamp-1">{data.location}</span>
        </div>

        {/* 3. Action Buttons */}
        <div className="pt-4 flex gap-2 border-t border-slate-50">
          <button
            onClick={() => router.push(`/activities/edit/${data.id}`)}
            className="flex-1 bg-slate-50 hover:bg-blue-50 text-slate-400 hover:text-blue-600 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs font-bold"
          >
            <Edit3 size={16} />
            แก้ไข
          </button>
          <button
            onClick={() => onDelete(data.id)}
            className="p-2.5 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}