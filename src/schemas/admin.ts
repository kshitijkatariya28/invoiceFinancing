// src/schemas/admin.ts

export interface AdminUserCreate {
  email: string;
  full_name: string;
  role: 'admin' | 'super_admin';
  password: string;
}

export interface AdminUserUpdate {
  full_name?: string;
  role?: 'admin' | 'super_admin';
  is_active?: boolean;
}

export interface AdminUserRead {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'super_admin';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
