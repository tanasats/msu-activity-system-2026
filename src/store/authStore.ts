// /src/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';

interface User {
  id: string;
  email: string;
  full_name: string;
  profile_img: string | null;
  //user_type: 'STUDENT' | 'STAFF' | 'ADMIN' | 'EXECUTIVE';
  student_id: string | null;
  faculty_code: string | null;
  faculty_name: string | null; 
  role_id: number;
  role_name: 'STUDENT' | 'STAFF' | 'ADMIN' | 'EXECUTIVE';
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => {
        Cookies.remove('auth-token');
        set({ user: null, token: null });
        localStorage.removeItem('auth-storage');
        window.location.href = '/login';
      },
    }),
    { name: 'auth-storage' }
  )
);