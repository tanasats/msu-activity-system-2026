"use client";
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { jwtDecode } from 'jwt-decode'; // อย่าลืม npm install jwt-decode

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      try {
        // ถอดรหัส JWT (ใน Backend เราใส่ id, role, user_type ไว้)
        const decoded: any = jwtDecode(token);
        
        // บันทึกลง Zustand
        setAuth(decoded, token);
        
        // ส่งไปหน้า Dashboard
        router.push('/dashboard');
      } catch (error) {
        console.error("Invalid token", error);
        router.push('/?error=invalid_token');
      }
    }
  }, [searchParams, setAuth, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 font-medium">กำลังยืนยันตัวตนผ่าน Google...</p>
      </div>
    </div>
  );
}