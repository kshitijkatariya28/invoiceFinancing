// src/services/admin.service.ts

import axios from 'axios';
import {
  AdminUserCreate,
  AdminUserUpdate,
  AdminUserRead,
} from '@/schemas/admin';

const BASE_URL = '/api/v1/admin';

export class AdminService {
  static async createAdminUser(payload: AdminUserCreate): Promise<AdminUserRead> {
    const response = await axios.post(BASE_URL, payload);
    return response.data;
  }

  static async listAdminUsers(): Promise<AdminUserRead[]> {
    const response = await axios.get(BASE_URL);
    return response.data;
  }

  static async getAdminByEmail(email: string): Promise<AdminUserRead> {
    const response = await axios.get(`${BASE_URL}/by-email/${email}`);
    return response.data;
  }

  static async updateAdminUser(adminId: string, payload: AdminUserUpdate): Promise<AdminUserRead> {
    const response = await axios.put(`${BASE_URL}/${adminId}`, payload);
    return response.data;
  }
}
