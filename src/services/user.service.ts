// src/services/user.service.ts

import axios, { AxiosResponse } from 'axios';
import {
  UserOut,
  UserUpdate,
  PasswordResetRequest,
  PasswordResetSubmit,
} from '@/schemas/user';
import {
  UserLimitCreate,
  UserLimitUpdate,
  UserLimitRead,
} from '@/schemas/limits';

import { API_BASE_URL } from '@/lib/constants';
import { getAccessToken } from '@/lib/authHelpers';
import getCSRFToken from '@/lib/getCSRFToken';

const BASE_URL = `${API_BASE_URL}/api/v1/user`;

export class UserService {
  static async getProfile(): Promise<UserOut> {
    const token = getAccessToken();
    try {
      const response = await axios.get(`${BASE_URL}/me`, {

        withCredentials: true

      });
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to fetch profile:', error);
      throw new Error('Unable to fetch profile');
    }
  }

  static async updateProfile(payload: UserUpdate): Promise<UserOut> {
    try {
      const response = await axios.put(`${BASE_URL}/me`, payload);
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to update profile:', error);
      throw new Error('Failed to update profile');
    }
  }

  static async requestPasswordReset(payload: PasswordResetRequest): Promise<{ message: string }> {
    try {
      const response = await axios.post(`${BASE_URL}/password-reset/request`, payload);
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to request password reset:', error);
      throw new Error('Failed to request password reset');
    }
  }

  static async submitPasswordReset(payload: PasswordResetSubmit): Promise<{ message: string }> {
    try {
      const csrfToken = getCSRFToken('csrf_token');

      const token = getAccessToken();
      const response = await axios.post(`${API_BASE_URL}/api/v1/auth/reset-password`, payload, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to submit password reset:', error);
      throw new Error('Failed to reset password');
    }
  }

  static async getKYCStatus(): Promise<{ kyc_status: string }> {
    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/kyc-status`, {

        withCredentials: true

      });
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to get KYC status:', error);
      throw new Error('Unable to retrieve KYC status');
    }
  }

  static async getUserLimits(): Promise<UserLimitRead[]> {
    try {
      const response = await axios.get(`${BASE_URL}/limits`);
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to fetch user limits:', error);
      throw new Error('Unable to fetch user limits');
    }
  }

  static async createUserLimit(payload: UserLimitCreate): Promise<UserLimitRead> {
    try {
      const response = await axios.post(`${BASE_URL}/limits`, payload);
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to create user limit:', error);
      throw new Error('Unable to create user limit');
    }
  }

  static async updateUserLimit(limitId: string, payload: UserLimitUpdate): Promise<UserLimitRead> {
    try {
      const response = await axios.put(`${BASE_URL}/limits/${limitId}`, payload);
      return response.data;
    } catch (error) {
      console.error(`[UserService] Failed to update user limit ${limitId}:`, error);
      throw new Error('Unable to update user limit');
    }
  }

  static async getAllUsers(params?: { page: number; limit: number }): Promise<UserOut[]> {
    try {
      const response = await axios.get(`${BASE_URL}/admin`, {
        params,
      });
      return response.data;
    } catch (error) {
      console.error('[UserService] Failed to fetch all users:', error);
      throw new Error('Unable to fetch users');
    }
  }

  static async updateKYCStatus(userId: string, status: 'Approved' | 'Rejected'): Promise<void> {
    try {
      await axios.post(`/api/v1/admin/users/${userId}/kyc-status`, { status });
    } catch (error) {
      console.error(`[UserService] Failed to update KYC status for user ${userId}:`, error);
      throw new Error('Failed to update KYC status');
    }
  }

  static async updateUserStatus(userId: string, isActive: boolean): Promise<void> {
    try {
      await axios.post(`/api/v1/admin/users/${userId}/status`, { is_active: isActive });
    } catch (error) {
      console.error(`[UserService] Failed to update status for user ${userId}:`, error);
      throw new Error('Failed to update user status');
    }
  }

  static async getAllBuyers(): Promise<[{ username: string }] | void> {

    try {

      const token = getAccessToken();

      const response = await axios?.get(`${BASE_URL}/get-all-buyers`, { withCredentials: true });

      return response?.data;

    } catch (error: any) {

      console.log("Failed to get the buyer list", error);

      throw error?.message;



    }

  }

  static async getAllRoles(): Promise<[{ username: string }] | void> {

    try {

      const token = getAccessToken();

      const response = await axios.get(`${BASE_URL}/get-user-role`, { withCredentials: true });
      return response?.data;

    } catch (error) {

      console.log(error);

      throw new Error(JSON.stringify(error));

    }

  }

  static async sendOTPForAadhar(aadhaar_number: string): Promise<AxiosResponse | void> {

    try {

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/send-otp`, { aadhaar_number }, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });

      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;

    }

  }

  static async verifyOTPForAadhar(otp: string, aadhaar_number: string): Promise<AxiosResponse | void> {

    try {

      const body = {

        otp,
        aadhaar_number

      }

      const token = getAccessToken();
      const csrfToken = getCSRFToken('csrf_token');


      const response = await axios.post(`${BASE_URL}/verify-otp`, body, {
        withCredentials: true, headers: {
          'X-CSRF-Token': csrfToken,
        },
      });
      return response?.data;

    } catch (error) {

      console.log(error);

      throw error;

    }

  }

}


