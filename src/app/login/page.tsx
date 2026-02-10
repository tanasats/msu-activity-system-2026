"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, GraduationCap } from 'lucide-react';

// แยกส่วน UI ออกมาเพื่อใช้ภายใต้ Suspense (Next.js Requirement)
const LoginContent = () => {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  // Mapping ข้อความ Error ให้เป็นภาษาไทย
  const errorMessages: Record<string, string> = {
    'no_user': 'ไม่พบข้อมูลผู้ใช้จาก Google กรุณาลองใหม่อีกครั้ง',
    'server_error': 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ ไม่สามารถเข้าสู่ระบบได้ในขณะนี้',
    'invalid_token': 'Token ไม่ถูกต้อง หรือหมดอายุแล้ว',
    'access_denied': 'คุณไม่มีสิทธิ์เข้าถึงระบบนี้',
    'invalid_domain': 'กรุณาเข้าใช้งานด้วย email ของมหาวิทยาลัยมหาสารคาม'
  };

  const handleLogin = () => {
    // ส่งผู้ใช้ไปยัง Backend Google Auth
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl shadow-indigo-100/50 p-8 md:p-12 border border-slate-50">
        
        {/* Logo & Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-indigo-200">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">เข้าสู่ระบบ</h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">MSU Activity Tracking System</p>
        </div>

        {/* --- Error Alert Section --- */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-red-600 font-medium">
              {errorMessages[error] || 'เกิดข้อผิดพลาดบางอย่าง กรุณาลองใหม่อีกครั้ง'}
            </p>
          </div>
        )}

        {/* Login Button */}
        <button 
          onClick={handleLogin}
          className="w-full flex items-center justify-center gap-4 bg-white border-2 border-slate-100 py-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-100 transition-all group"
        >
          <img src="images/google.svg" alt="Google" className="w-8 h-8" />
          <span>เข้าใช้งานด้วย Google Account</span>
        </button>

        <p className="text-center  text-slate-400 mt-10 leading-relaxed">
          สงวนสิทธิ์เฉพาะนิสิตและบุคลากร <br /> มหาวิทยาลัยมหาสารคาม (@msu.ac.th) เท่านั้น
        </p>
      </div>
    </div>
  );
};

// Main Page Component
export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}