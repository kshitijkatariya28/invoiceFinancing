// src/schemas/audit.ts

export interface AuditLogOut {
  id: string;
  user_email?: string;
  action: string;
  ip_address?: string;
  user_agent?: string;
  created_at: string; // ISO string
}
