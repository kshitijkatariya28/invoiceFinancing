// src/schemas/user.ts

// ------------------------
// Registration Schema
// ------------------------

export interface UserRegister {
  email: string;                      // Must be a valid email
  mobile_number: string;             // E.164 format recommended
  password: string;                  // Min 8 characters recommended
  confirm_password: string;          // Must match password
  full_name?: string;                // Optional full name
  username: string;   
  private_key: string;             
  referral_code?: string;            // Optional referral code
  country_code?: string;             // ISO Alpha-2 or E.164 prefix
}

// ------------------------
// Authenticated User Read Model
// Returned from /me endpoint
// ------------------------

export interface UserOut {
  id: string;
  email: string;
  mobile_number: string;
  full_name?: string;
  role: string;
  kyc_status: 'pending' | 'verified' | 'rejected';
  country_code?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  wallet_address: string;
  username: string;
}

// ------------------------
// Profile Update Schema
// Used in PUT /user/me
// ------------------------

export interface UserUpdate {
  full_name?: string;
  mobile_number?: string;
  country_code?: string;
}

// ------------------------
// Password Reset Request
// Used in POST /user/password-reset/request
// ------------------------

export interface PasswordResetRequest {
  email: string;
}

// ------------------------
// Password Reset Submit
// Used in POST /user/password-reset/submit
// ------------------------

export interface PasswordResetSubmit {
  // email: string;
  token?: string;
  new_password: string;
}
