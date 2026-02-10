// src/components/activities/ActivityCard.tsx
import React from 'react';
import { Calendar, MapPin, Users, Award } from 'lucide-react';

interface ActivityCardPropsccc {
  activity: {
    id: string;
    title: string;
    date: string;
    location: string;
    faculty_name: string;
    current_participants: number;
    max_participants: number;
    skills: string[]; // เช่น ['S1', 'S3']
    image: string;
  };
}

export const xxxxActivityCard = ({ activity }: ActivityCardPropsccc) => (
  <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all group">
    {/* Image Section */}
    <div className="relative h-48 overflow-hidden">
      <img 
        src={activity.image || '/api/placeholder/400/200'} 
        alt={activity.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute top-4 right-4 flex gap-1">
        {activity.skills.map(skill => (
          <span key={skill} className="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-indigo-600 shadow-sm">
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* Content Section */}
    <div className="p-6">
      <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-2">{activity.faculty_name}</p>
      <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-1">{activity.title}</h3>
      
      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Calendar size={16} /> <span>{activity.date}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <MapPin size={16} /> <span className="line-clamp-1">{activity.location}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Users size={16} /> <span>{activity.current_participants}/{activity.max_participants} คน</span>
        </div>
      </div>

      <button className="w-full py-3 bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-600 font-bold rounded-xl transition-all text-sm">
        ดูรายละเอียด
      </button>
    </div>
  </div>
);