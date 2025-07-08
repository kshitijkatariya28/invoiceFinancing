// src/schemas/auth.ts

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in?: number;
}

export type LoginMethod = 'email_password' | 'otp' | 'web3';

export interface LoginRequest {
  login_method?: LoginMethod;
  email_or_mobile: string;
  password: string;
}

export interface OTPLoginRequest {
  mobile_number: string;
  otp: string;
}

export interface Web3LoginRequest {
  wallet_address: string;
  signature: string;
  message: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  new_password: string;
}

export interface VerifyOtp{

  email: string;
  otp: string;

}
