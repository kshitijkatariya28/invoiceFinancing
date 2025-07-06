// src/services/organisation.service.ts

import axios from 'axios';
import {
  OrganisationCreate,
  OrganisationUpdate,
  OrganisationOut,
} from '@/schemas/organisation';

const BASE_URL = '/api/v1/organisation';

export class OrganisationService {
  /**
   * Create a new organisation
   */
  static async createOrganisation(payload: OrganisationCreate): Promise<OrganisationOut> {
    try {
      const response = await axios.post(BASE_URL, payload);
      return response.data;
    } catch (error: any) {
      console.error('[OrganisationService] Failed to create organisation:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to create organisation');
    }
  }

  /**
   * List all organisations with pagination
   */
  static async listOrganisations(params?: {
    skip?: number;
    limit?: number;
  }): Promise<OrganisationOut[]> {
    try {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    } catch (error: any) {
      console.error('[OrganisationService] Failed to list organisations:', error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch organisations');
    }
  }

  /**
   * Get a specific organisation by ID
   */
  static async getOrganisationById(orgId: string): Promise<OrganisationOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${orgId}`);
      return response.data;
    } catch (error: any) {
      console.error(`[OrganisationService] Failed to get organisation ${orgId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to fetch organisation');
    }
  }

  /**
   * Update an existing organisation
   */
  static async updateOrganisation(
    orgId: string,
    payload: OrganisationUpdate
  ): Promise<OrganisationOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${orgId}`, payload);
      return response.data;
    } catch (error: any) {
      console.error(`[OrganisationService] Failed to update organisation ${orgId}:`, error);
      throw new Error(error?.response?.data?.detail || 'Failed to update organisation');
    }
  }

  /**
   * Delete an organisation
   */
  static async deleteOrganisation(orgId: string): Promise<{ detail: string } | void> {
    try {
      const response = await axios.delete(`${BASE_URL}/${orgId}`);
      return response.data;

    }catch(error){

      console.log(error);

    }

  }

}