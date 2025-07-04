// File: src/services/audit.service.ts

import axios from 'axios';
import { AuditLogOut } from '@/schemas/audit';

const BASE_URL = '/api/v1/admin/audit';

export class AuditService {
  static async listAuditLogs(): Promise<AuditLogOut[]> {
    const response = await axios.get(BASE_URL);
    return response.data;
  }
}
