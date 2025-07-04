// src/services/conversion.service.ts

import axios from 'axios';
import {
  ConversionCreate,
  ConversionUpdate,
  ConversionOut,
} from '@/schemas/conversion';

const BASE_URL = '/api/v1/conversions';

export class ConversionService {
  static async createConversion(payload: ConversionCreate): Promise<ConversionOut> {
    try {
      const response = await axios.post(BASE_URL, payload);
      return response.data;
    } catch (error) {
      console.error('[ConversionService] Failed to create conversion:', error);
      throw new Error('Failed to create conversion');
    }
  }

  static async getConversion(conversionId: string): Promise<ConversionOut> {
    try {
      const response = await axios.get(`${BASE_URL}/${conversionId}`);
      return response.data;
    } catch (error) {
      console.error(`[ConversionService] Failed to retrieve conversion ${conversionId}:`, error);
      throw new Error('Failed to retrieve conversion');
    }
  }

  static async updateConversion(
    conversionId: string,
    payload: ConversionUpdate
  ): Promise<ConversionOut> {
    try {
      const response = await axios.put(`${BASE_URL}/${conversionId}`, payload);
      return response.data;
    } catch (error) {
      console.error(`[ConversionService] Failed to update conversion ${conversionId}:`, error);
      throw new Error('Failed to update conversion');
    }
  }

  static async processConversion(conversionId: string): Promise<ConversionOut> {
    try {
      const response = await axios.post(`${BASE_URL}/${conversionId}/process`);
      return response.data;
    } catch (error) {
      console.error(`[ConversionService] Failed to process conversion ${conversionId}:`, error);
      throw new Error('Failed to process conversion');
    }
  }
}
