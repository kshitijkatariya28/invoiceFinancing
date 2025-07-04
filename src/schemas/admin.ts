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

export interface AdminDashboardMetrics {
  total_users: number;
  pending_kyc: number;
  active_contracts: number;
  total_volume: number;
  disputes_open: number;
  failed_transactions: number;
}

