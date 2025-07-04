import axios from 'axios';

const API_BASE_URL = '/api/v1/ai';

export interface OCRLogCreate {
  invoice_id: string;
  file_url: string;
  source_type: string;
  raw_text?: string;
  parsed_fields?: Record<string, any>;
  validation_errors?: Record<string, any>;
  status?: string;
  attempt_count?: number;
  model_version?: string;
  processing_time_ms?: number;
  processed_by?: string;
}

export interface OCRLogUpdate extends Partial<OCRLogCreate> {}

export interface OCRLogRead extends OCRLogCreate {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface RiskScoreCreate {
  invoice_id: string;
  score: number;
  model_version?: string;
  analysis_summary?: string;
  flagged_risks?: Record<string, any>;
}

export interface RiskScoreUpdate extends Partial<RiskScoreCreate> {}

export interface RiskScoreRead extends RiskScoreCreate {
  id: string;
  created_at: string;
  updated_at: string;
}

export class AIService {
  static async createOCRLog(payload: OCRLogCreate): Promise<OCRLogRead> {
    try {
      const response = await axios.post(`${API_BASE_URL}/ocr-log`, payload);
      return response.data;
    } catch (error: any) {
      console.error('AIService.createOCRLog failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to create OCR log'
      );
    }
  }

  static async updateOCRLog(
    ocrLogId: string,
    payload: OCRLogUpdate
  ): Promise<OCRLogRead> {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/ocr-log/${ocrLogId}`,
        payload
      );
      return response.data;
    } catch (error: any) {
      console.error('AIService.updateOCRLog failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to update OCR log'
      );
    }
  }

  static async createRiskScore(payload: RiskScoreCreate): Promise<RiskScoreRead> {
    try {
      const response = await axios.post(`${API_BASE_URL}/risk-score`, payload);
      return response.data;
    } catch (error: any) {
      console.error('AIService.createRiskScore failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to create risk score'
      );
    }
  }

  static async updateRiskScore(
    riskScoreId: string,
    payload: RiskScoreUpdate
  ): Promise<RiskScoreRead> {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/risk-score/${riskScoreId}`,
        payload
      );
      return response.data;
    } catch (error: any) {
      console.error('AIService.updateRiskScore failed:', error);
      throw new Error(
        error?.response?.data?.detail || 'Failed to update risk score'
      );
    }
  }
}

