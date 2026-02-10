// src/services/activityService.ts
import apiClient from './apiClient';

export interface ActivityData {
  title: string;
  description: string;
  academic_year: number;
  semester: number;
  org_id: string | number;
  category_id: string | number;
  location: string;
  max_slots: number;
  hours_total: number;
  skills: string[];
  target_faculties: number[];
  documents?: File[]; // เพิ่มฟิลด์สำหรับเก็บไฟล์เอกสารที่เลือก

  // --- ฟิลด์ใหม่ที่เพิ่มเข้ามา ---
  start_date: string;       // วันเริ่มกิจกรรม
  end_date: string;         // วันสิ้นสุดกิจกรรม
  open_reg_date: string;    // วันเริ่มรับสมัคร
  close_reg_date: string;   // วันปิดรับสมัคร
  budget_source: string;    // แหล่งงบประมาณ
  budget_requested: number; // งบประมาณที่ขอ
  budget_actual: number;    // งบประมาณที่ใช้จริง (Default: 0)
}

export interface DocumentAttachment {
  file: File;
  display_name: string;
}

const activityService = {
  // สำหรับนิสิตและเจ้าหน้าที่: ดูทั้งหมด
  getAll: async (params?: { faculty_code?: string; search?: string }) => {
    const response = await apiClient.get('/activities', { params });
    return response.data;
  },

  // สำหรับเจ้าหน้าที่: ดูเฉพาะคณะตนเอง
  getMyFaculty: async () => {
    const response = await apiClient.get('/activities/manage/my-faculty');
    return response.data;
  },

  // ดูรายละเอียดรายกิจกรรม
  getById: async (id: string) => {
    const response = await apiClient.get(`/activities/${id}`);
    return response.data;
  },

  // สำหรับเจ้าหน้าที่: สร้างกิจกรรม
  // create: async (data: ActivityData) => {
  //   console.log('data :', data)
  //   const response = await apiClient.post('/activities', data);
  //   return response.data;
  // },
  // ปรับปรุงฟังก์ชัน create ให้รับข้อมูลเป็น FormData แทน ActivityData object
  create: async (formData: FormData) => {
    const response = await apiClient.post('/activities', formData, {
      headers: {
        // สำคัญ: ต้องให้ Axios จัดการ Content-Type เองเพื่อรองรับไฟล์
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // สำหรับเจ้าหน้าที่: แก้ไขกิจกรรม
  update: async (id: string, formData: FormData) => {
    // const response = await apiClient.put(`/activities/${id}`, data);
    // return response.data;
    const response = await apiClient.put(`/activities/${id}`, formData, {
      headers: {
        // สำคัญ: ต้องให้ Axios จัดการ Content-Type เองเพื่อรองรับไฟล์
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // สำหรับเจ้าหน้าที่: ลบกิจกรรม
  delete: async (id: string) => {
    const response = await apiClient.delete(`/activities/${id}`);
    return response.data;
  },

  // ดึงข้อมูล Master Data สำหรับใส่ในฟอร์ม
  getMasterData: async () => {
    const [categories, organizers, faculties] = await Promise.all([
      apiClient.get('/master/categories'),
      apiClient.get('/master/organizers'),
      apiClient.get('/master/faculties')
    ]);
    return {
      categories: categories.data.data,
      organizers: organizers.data.data,
      faculties: faculties.data.data
    };
  }







};

export default activityService;