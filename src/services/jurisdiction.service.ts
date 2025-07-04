// src/services/jurisdiction.service.ts

import axios from 'axios';
import {
  JurisdictionRuleCreate,
  JurisdictionRuleUpdate,
  JurisdictionRuleOut,
} from '@/schemas/jurisdiction';

const BASE_URL = '/api/v1/jurisdictions';

export class JurisdictionService {
  /**
   * Create a new jurisdiction rule (admin only)
   */
  static async createRule(payload: JurisdictionRuleCreate): Promise<JurisdictionRuleOut> {
    try {
      const response = await axios.post(BASE_URL, payload);
      return response.data;
    } catch (error: any) {
      console.error('[JurisdictionService] Create rule failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create jurisdiction rule');
    }
  }

  /**
   * List all jurisdiction rules with optional filters
   */
  static async listRules(params?: {
    country?: string;
    state?: string;
    rule_type?: string;
    is_active?: boolean;
  }): Promise<JurisdictionRuleOut[]> {
    try {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    } catch (error: any) {
      console.error('[JurisdictionService] List rules failed:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch jurisdiction rules');
    }
  }

  /**
   * Get a single jurisdiction rule by ID
   */
  static async getRuleById(ruleId: string): Promise<JurisdictionRuleOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${ruleId}`);
      return response.data;
    } catch (error: any) {
      console.error(`[JurisdictionService] Get rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch jurisdiction rule');
    }
  }

  /**
   * Update a jurisdiction rule (admin only)
   */
  static async updateRule(
    ruleId: string,
    payload: JurisdictionRuleUpdate
  ): Promise<JurisdictionRuleOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${ruleId}`, payload);
      return response.data;
    } catch (error: any) {
      console.error(`[JurisdictionService] Update rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update jurisdiction rule');
    }
  }

  /**
   * Delete a jurisdiction rule (admin only)
   */
  static async deleteRule(ruleId: string): Promise<void> {
    try {
      await axios.delete(`${BASE_URL}/${ruleId}`);
    } catch (error: any) {
      console.error(`[JurisdictionService] Delete rule ${ruleId} failed:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to delete jurisdiction rule');
    }
  }
}
