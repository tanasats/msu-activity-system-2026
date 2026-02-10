import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie'; // นำเข้า js-cookie

interface User {
  id: string;
  email: string;
  full_name: string;
  profile_img: string;
  user_type: 'STUDENT' | 'STAFF';
  role: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set) => ({
//       user: null,
//       token: null,
//       setAuth: (user, token) => set({ user, token }),
//       logout: () => {
//         set({ user: null, token: null });
//         localStorage.removeItem('auth-storage');
//       },
//     }),
//     { name: 'auth-storage' }
//   )
// );

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => {
        // 1. ลบ Cookie เพื่อให้ Middleware เตะผู้ใช้ออก
        Cookies.remove('auth-token');
        
        // 2. ลบข้อมูลใน Store และ LocalStorage
        set({ user: null, token: null });
        localStorage.removeItem('auth-storage');
        
        // 3. ส่งไปหน้า Login
        window.location.href = '/login';
      },
    }),
    { name: 'auth-storage' }
  )
);