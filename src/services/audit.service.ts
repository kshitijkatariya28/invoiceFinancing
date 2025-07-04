// src/services/audit.service.ts

import { AuditLogOut } from '@/schemas/audit';

export class AuditService {
  static async listAuditLogs(): Promise<AuditLogOut[]> {
    // Simulated fetch - replace this with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            user_email: 'john@example.com',
            action: 'login',
            ip_address: '192.168.1.1',
            user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            user_email: 'jane@example.com',
            action: 'update_profile',
            ip_address: '192.168.1.2',
            user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
            created_at: new Date().toISOString(),
          },
        ]);
      }, 1000); // simulate network delay
    });
  }
}
