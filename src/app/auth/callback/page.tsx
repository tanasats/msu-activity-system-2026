// src/app/auth/callback/page.tsx
"use client";
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie'; // นำเข้า js-cookie

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      try {
        // 1. บันทึก Token ลงใน Cookie (สำคัญเพื่อให้ Middleware อ่านได้)
        // ตั้งค่าให้หมดอายุใน 1 วัน และใช้ Security flags
        Cookies.set('auth-token', token, { 
          expires: 1, 
          secure: true, 
          sameSite: 'lax' 
        });

        const decoded: any = jwtDecode(token);
        
        // 2. บันทึกลง Zustand ตามเดิมเพื่อใช้ใน UI
        setAuth(decoded, token);

        router.push('/dashboard');
      } catch (err) {
        console.error("Auth Error:", err);
        router.push('/login?error=invalid_token');
      }
    }
  }, [searchParams, setAuth, router]);

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-slate-600 font-medium">กำลังตรวจสอบสิทธิ์การเข้าถึง...</p>
    </div>
  );
}