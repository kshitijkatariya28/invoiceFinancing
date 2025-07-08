// src/services/auth.service.ts

import axios, { AxiosResponse } from 'axios';
import { TokenResponse } from '@/schemas/auth';
import {
  LoginRequest,
  OTPLoginRequest,
  Web3LoginRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyOtp
} from '@/schemas/auth';

import { API_BASE_URL } from '@/lib/constants';

import { UserRegister } from '@/schemas/user';
import { getAccessToken } from '@/lib/authHelpers';

const BASE_URL = `${API_BASE_URL}/api/v1/auth`;

export class AuthService {
  // static async registerUser(payload: UserRegister): Promise<TokenResponse> {
  static async registerUser(payload: UserRegister): Promise<AxiosResponse> {

    console.log("The base url is", BASE_URL);
    const response = await axios.post(`${BASE_URL}/register`, payload);
    return response?.data;
  }

  static async loginUser(payload: LoginRequest): Promise<TokenResponse> {
    const response = await axios.post(`${BASE_URL}/login`, payload);
    return response.data;
  }

  static async verifyOtp(payload: VerifyOtp): Promise<TokenResponse> {
    const token = getAccessToken();
    const response = await axios.post(`${BASE_URL}/verify-otp`, payload, {headers: {"Authorization": `Bearer ${token}`}});
    return response.data;
  }

  static async loginAdmin(payload: LoginRequest): Promise<TokenResponse> {
    const response = await axios.post(`${BASE_URL}/admin/login`, payload);
    return response.data;
  }

  static async loginWithOtp(payload: OTPLoginRequest): Promise<TokenResponse> {
    const response = await axios.post(`${BASE_URL}/login/otp`, payload);
    return response.data;
  }

  static async loginWithWeb3(payload: Web3LoginRequest): Promise<TokenResponse> {
    const response = await axios.post(`${BASE_URL}/login/web3`, payload);
    return response.data;
  }

  static async forgotPassword(payload: ForgotPasswordRequest): Promise<{ message: string }> {
    const response = await axios.post(`${BASE_URL}/forgot-password`, payload);
    return response.data;
  }

  static async resetPassword(payload: ResetPasswordRequest): Promise<{ message: string }> {
    const response = await axios.post(`${BASE_URL}/reset-password`, payload);
    return response.data;
  }
}
