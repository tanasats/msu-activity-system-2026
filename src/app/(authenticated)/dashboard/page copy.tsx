import React from 'react';
import { Calendar, MapPin, Clock, ChevronRight, GraduationCap } from 'lucide-react';

const DashboardPage = () => {
  // สมมติข้อมูลกิจกรรมที่นิสิตลงทะเบียนไว้
  const registeredActivities = [
    {
      id: 'A001661101',
      title: 'ปฐมนิเทศนิสิตใหม่ 2566',
      date: '20 Nov 2023',
      time: '09:00 - 12:00',
      location: 'อาคารพลศึกษา',
      status: 'upcoming',
      category: 'กิจกรรมบังคับ'
    },
    {
      id: 'B002661105',
      title: 'จิตอาสาปลูกป่าเฉลิมพระเกียรติ',
      date: '12 Dec 2023',
      time: '08:00 - 16:00',
      location: 'เขื่อนอุบลรัตน์',
      status: 'pending',
      category: 'บำเพ็ญประโยชน์'
    }
  ];

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      {/* ส่วนบน: Welcome & Summary Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">สวัสดีครับ, สมชาย มหาสารคาม</h1>
          <p className="text-slate-500">วันนี้คุณมี 2 กิจกรรมที่ต้องติดตาม</p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary">
            <GraduationCap size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400">ชั่วโมงกิจกรรมสะสม</p>
            <p className="text-lg font-bold text-slate-800">85 / 100 <span className="text-xs font-normal text-slate-400">ชม.</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* ฝั่งซ้าย: Timeline กิจกรรม */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-bold text-slate-800">Timeline กิจกรรมของคุณ</h2>
              <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
                ดูทั้งหมด <ChevronRight size={16} />
              </button>
            </div>

            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {registeredActivities.map((activity, index) => (
                <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  {/* Dot icon on timeline */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 text-slate-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Calendar size={18} />
                  </div>

                  {/* Content Card */}
                  <div className="w-[calc(100%-4rem)] md:w-[45%] p-5 rounded-2xl border border-slate-50 bg-[#FBFBFE] hover:shadow-md transition-all duration-300">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                        {activity.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{activity.id}</span>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-3">{activity.title}</h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Clock size={14} /> <span>{activity.date} | {activity.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={14} /> <span>{activity.location}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                        รายละเอียด
                      </button>
                      <button className="flex-1 py-2 text-xs font-semibold bg-primary text-white rounded-xl hover:opacity-90 transition shadow-sm shadow-blue-200">
                        เช็คชื่อเข้างาน
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ฝั่งขวา: Skills & Progress (สไตล์ Zendenta) */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-6">ทักษะที่ได้รับ (Skills)</h2>
            <div className="space-y-4">
              {[
                { name: 'การปรับตัว (S1)', progress: 80 },
                { name: 'การคิดวิเคราะห์ (S2)', progress: 45 },
                { name: 'ภาวะผู้นำ (S5)', progress: 60 },
              ].map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-600">{skill.name}</span>
                    <span className="text-slate-400">{skill.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-primary h-full transition-all duration-1000" 
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;