"use client";
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  // ถ้า Login อยู่แล้ว ให้เด้งไป Dashboard เลย
  useEffect(() => {
    if (user) router.push('/dashboard');
  }, [user, router]);

  const handleLogin = () => {
    // ยิงไปที่ Backend Route ที่เราเขียนไว้
    window.location.href = "http://localhost:5000/api/v1/auth/google";
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-10 border border-slate-50">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg shadow-blue-200">
            M
          </div>
          <h1 className="text-2xl font-bold text-slate-800">MSU Activity System</h1>
          <p className="text-slate-500 mt-2 text-sm">เข้าใช้งานด้วยอีเมลมหาวิทยาลัยมหาสารคาม</p>
        </div>

        <button 
          onClick={handleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3.5 rounded-2xl font-semibold text-slate-700 hover:bg-slate-50 hover:border-blue-300 transition-all active:scale-95 shadow-sm"
        >
          <img src="images/google.svg" width="20" alt="google" />
          Login with Google
        </button>

        <p className="text-center text-[11px] text-slate-400 mt-8 leading-relaxed">
          โดยการเข้าสู่ระบบ คุณยอมรับเงื่อนไขการใช้งาน <br/> และนโยบายความเป็นส่วนตัวของมหาวิทยาลัย
        </p>
      </div>
    </div>
  );
}