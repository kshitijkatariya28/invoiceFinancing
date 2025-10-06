// src/services/jurisdiction.service.ts

import axios from 'axios';
import {
  JurisdictionRuleCreate,
  JurisdictionRuleUpdate,
  JurisdictionRuleOut,
} from '@/schemas/jurisdiction';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/jurisdictions`;

export class JurisdictionService {

  static async createRule(payload: JurisdictionRuleCreate): Promise<JurisdictionRuleOut> {
    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('[JurisdictionService] Create rule failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create jurisdiction rule');
    }
  }


  static async listRules(params?: {
    country?: string;
    state?: string;
    rule_type?: string;
    is_active?: boolean;
  }): Promise<JurisdictionRuleOut[]> {
    try {
      const token = getAccessToken();

      const response = await axios.get(BASE_URL, { withCredentials: true, params });
      return response.data;
    } catch (error: any) {
      console.error('[JurisdictionService] List rules failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch jurisdiction rules');
    }
  }


  static async getRuleById(ruleId: string): Promise<JurisdictionRuleOut> {
    try {
      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/${ruleId}`, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.error(`[JurisdictionService] Get rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch jurisdiction rule');
    }
  }

  static async updateRule(
    ruleId: string,
    payload: JurisdictionRuleUpdate
  ): Promise<JurisdictionRuleOut> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.put(`${BASE_URL}/${ruleId}`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error: any) {
      console.error(`[JurisdictionService] Update rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update jurisdiction rule');
    }
  }


  static async deleteRule(ruleId: string): Promise<void> {
    try {
      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      await axios.delete(`${BASE_URL}/${ruleId}`, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
    } catch (error: any) {
      console.error(`[JurisdictionService] Delete rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete jurisdiction rule');
    }
  }
}
