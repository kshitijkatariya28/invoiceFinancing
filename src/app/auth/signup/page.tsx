'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { AuthService } from '@/services/auth.service';
import { setToken } from '@/lib/authHelpers';
import { useAuth } from '@/hooks/useAuth';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';

const SignupSchema = z
  .object({
    email: z.string().email({ message: 'Valid email required' }),
    mobile_number: z.string().min(10, { message: 'Mobile number required' }),
    password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
    confirm_password: z.string(),
    full_name: z.string().optional(),
    country_code: z.string().optional(),
    referral_code: z.string().optional(),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ['confirm_password'],
    message: 'Passwords do not match',
  });

type SignupForm = z.infer<typeof SignupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(SignupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await AuthService.registerUser(data);
      await setToken(response.access_token, response.refresh_token);
      await refreshUser();
      router.push('/dashboard');
    } catch (error: any) {
      setErrorMsg(error?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-4 text-center">Create Account</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Jane Doe"
          {...register('full_name')}
        />

        <Input
          label="Email"
          type="email"
          placeholder="jane@example.com"
          {...register('email')}
          error={errors.email?.message}
        />

        <Input
          label="Mobile Number"
          placeholder="+91XXXXXXXXXX"
          {...register('mobile_number')}
          error={errors.mobile_number?.message}
        />

        <Input
          label="Country Code"
          placeholder="IN / +91"
          {...register('country_code')}
        />

        <Input
          label="Referral Code"
          placeholder="Optional"
          {...register('referral_code')}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          {...register('confirm_password')}
          error={errors.confirm_password?.message}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader size="sm" /> : 'Sign Up'}
        </Button>
      </form>

      {errorMsg && (
        <p className="text-red-600 dark:text-red-400 text-center mt-4 text-sm">
