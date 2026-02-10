"use client";

import React from 'react';
import { Calendar, MapPin, Users, Clock, Tag, Flame, Sparkles, AlertCircle } from 'lucide-react';

interface StudentActivityCardProps {
    data: any;
    onRegister: (id: string) => void;
    isRegistered?: boolean;
}

export default function StudentActivityCard({ data, onRegister, isRegistered = false }: StudentActivityCardProps) {
    // Helper functions
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('th-TH', {
            day: 'numeric',
            month: 'short',
            year: '2-digit'
        });
    };

    const getSeatsLeft = () => {
        return data.max_slots - (data.current_enrolled || 0);
    };

    const getSeatsPercentage = () => {
        return ((data.current_enrolled || 0) / data.max_slots) * 100;
    };

    const isAlmostFull = () => getSeatsLeft() <= 5 && getSeatsLeft() > 0;
    const isFull = () => getSeatsLeft() <= 0;
    const isNew = () => {
        const openDate = new Date(data.open_reg_date);
        const now = new Date();
        const diffDays = (now.getTime() - openDate.getTime()) / (1000 * 3600 * 24);
        return diffDays <= 7;
    };
    const isClosingSoon = () => {
        const closeDate = new Date(data.close_reg_date);
        const now = new Date();
        const diffDays = (closeDate.getTime() - now.getTime()) / (1000 * 3600 * 24);
        return diffDays <= 3 && diffDays > 0;
    };

    const isRegistrationOpen = () => {
        const now = new Date();
        const openDate = new Date(data.open_reg_date);
        const closeDate = new Date(data.close_reg_date);
        return now >= openDate && now <= closeDate;
    };

    const canRegister = () => {
        return isRegistrationOpen() && !isFull() && !isRegistered;
    };

    return (
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            {/* Image Section */}
            <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                <img
                    src={data.cover_image ? `${process.env.NEXT_PUBLIC_API_URL}${data.cover_image}` : '/api/placeholder/400/225'}
                    alt={data.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {/* Category Badge */}
                    <span className="bg-white/95 backdrop-blur-md text-indigo-600 px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm flex items-center gap-1.5 w-fit">
                        <Tag size={12} />
                        {data.category_name || 'ทั่วไป'}
                    </span>

                    {/* Status Badges */}
                    {isNew() && (
                        <span className="bg-emerald-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm flex items-center gap-1.5 w-fit animate-pulse">
                            <Sparkles size={12} />
                            ใหม่
                        </span>
                    )}

                    {isAlmostFull() && !isFull() && (
                        <span className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm flex items-center gap-1.5 w-fit animate-pulse">
                            <Flame size={12} />
                            ที่นั่งใกล้เต็ม
                        </span>
                    )}

                    {isClosingSoon() && (
                        <span className="bg-amber-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm flex items-center gap-1.5 w-fit">
                            <AlertCircle size={12} />
                            ใกล้ปิดรับสมัคร
                        </span>
                    )}
                </div>

                {/* Registration Status */}
                <div className="absolute top-3 right-3">
                    {isRegistered ? (
                        <span className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm">
                            ✓ ลงทะเบียนแล้ว
                        </span>
                    ) : isFull() ? (
                        <span className="bg-slate-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm">
                            เต็มแล้ว
                        </span>
                    ) : !isRegistrationOpen() ? (
                        <span className="bg-red-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm">
                            ปิดรับสมัคร
                        </span>
                    ) : (
                        <span className="bg-green-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-sm">
                            เปิดรับสมัคร
                        </span>
                    )}
                </div>
            </div>

            {/* Content Section */}
            <div className="p-5 space-y-4">
                {/* Title */}
                <div>
                    <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-[10px] font-bold text-indigo-500 font-mono tracking-tighter bg-indigo-50 px-2 py-0.5 rounded-md">
                            {data.id}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">
                            ปี {data.academic_year}/{data.semester}
                        </span>
                    </div>
                    <h3 className="font-bold text-slate-800 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-snug">
                        {data.title}
                    </h3>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-2">
                    {/* Date */}
                    <div className="flex items-center gap-2 text-slate-500">
                        <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
                            <Calendar size={14} />
                        </div>
                        <span className="text-sm font-bold text-slate-700">{formatDate(data.start_date)}</span>
                    </div>

                    {/* Hours */}
                    <div className="flex items-center gap-2 text-slate-500">
                        <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
                            <Clock size={14} />
                        </div>
                        <span className="text-sm font-bold text-slate-700">{data.hours_total} ชม.</span>
                    </div>

                    {/* Location */}
                    <div className="col-span-2 flex items-center gap-2 text-slate-500">
                        <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
                            <MapPin size={14} />
                        </div>
                        <span className="text-sm font-bold text-slate-700 line-clamp-1">{data.location}</span>
                    </div>
                </div>

                {/* Seats Progress */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-[12px] font-medium text-slate-700">ที่นั่ง</span>
                        <span className="font-bold text-slate-700">
                            {data.current_enrolled || 0}/{data.max_slots}
                        </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-500 ${getSeatsPercentage() >= 90
                                ? 'bg-red-500'
                                : getSeatsPercentage() >= 70
                                    ? 'bg-amber-500'
                                    : 'bg-indigo-500'
                                }`}
                            style={{ width: `${Math.min(getSeatsPercentage(), 100)}%` }}
                        />
                    </div>
                </div>

                {/* Skills */}
                {/* {data.skills && data.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {data.skills.map((skill: string) => (
                            <span
                                key={skill}
                                className="text-[9px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-lg"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                )} */}
                {/* target_faculties */}
                {data.target_faculties && data.target_faculties.length > 0 && (
                    <div>
                        <div className="text-[12px] text-slate-700 pb-1">เปิดรับเฉพาะ</div>
                        <div className="flex flex-wrap gap-1.5">
                            {data.target_faculties.map((fac: any) => (
                                <span
                                    key={fac.id}
                                    className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-lg"
                                >
                                    {fac.name}
                                </span>
                            ))}
                        </div>

                    </div>
                )}

                {/* {data.target_faculties ?( 
                    <>
                    { data.target_faculties.length > 0 && (
                    <>
                    เปิดรับเฉพาะ
                    <div className="flex flex-wrap gap-1.5">
                        {data.target_faculties.map((fac: string) => (
                            <span
                                key={fac.id}
                                className="text-[9px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-lg"
                            >
                                {fac.name}
                            </span>
                        ))}
                    </div>
                    </>
                )}
                    </>
                ):(
                    <div>สำหรับทุกคณะ</div>
                )} */}

                {/* Register Button */}
                <button
                    onClick={() => onRegister(data.id)}
                    disabled={!canRegister()}
                    className={`w-full py-3 rounded-2xl font-bold text-sm transition-all ${isRegistered
                        ? 'bg-blue-50 text-blue-600 cursor-default'
                        : canRegister()
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-100'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                >
                    {isRegistered
                        ? '✓ ลงทะเบียนแล้ว'
                        : isFull()
                            ? 'เต็มแล้ว'
                            : !isRegistrationOpen()
                                ? 'ปิดรับสมัคร'
                                : `สมัครเข้าร่วม (เหลือ ${getSeatsLeft()} ที่)`}
                </button>
            </div>
        </div>
    );
}
