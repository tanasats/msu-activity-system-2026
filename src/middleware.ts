// src/middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. ดึง Token จาก Cookie (แนะนำให้เก็บ Token ใน Cookie เพื่อให้ Middleware อ่านได้)
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;

  // 2. กำหนดเงื่อนไข: ถ้าจะเข้าหน้าในกลุ่ม Dashboard แต่ไม่มี Token
  if (!token && (pathname.startsWith('/dashboard') || pathname.startsWith('/activities'))) {
    // ส่งกลับไปหน้า Login
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. ป้องกันการเข้าหน้า Login ซ้ำถ้ามี Token อยู่แล้ว
  if (token && pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// 4. กำหนดขอบเขต (Matcher) ว่าจะให้ Middleware ทำงานที่ Path ไหนบ้าง
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/activities/:path*',
    '/login',
    '/profile/:path*',
  ],
};