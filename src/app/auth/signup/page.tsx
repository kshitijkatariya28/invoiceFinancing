'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { AuthService } from '@/services/auth.service';
import { setTokens } from '@/lib/authHelpers';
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
  const { refresh } = useAuth();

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
      await setTokens(response.access_token, response.refresh_token);
      await refresh();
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
  <div>
    <Input
      type="text"
      placeholder="Enter Your Full Name"
      {...register('full_name')}
    />
    {errors.full_name && (
      <p className="text-sm text-red-600 mt-1">{errors.full_name.message}</p>
    )}
  </div>

  <div>
    <Input
      type="email"
      placeholder="Enter Your Email"
      {...register('email')}
    />
    {errors.email && (
      <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
    )}
  </div>

  <div>
    <Input
      placeholder="Enter Your Mobile Number"
      {...register('mobile_number')}
    />
    {errors.mobile_number && (
      <p className="text-sm text-red-600 mt-1">{errors.mobile_number.message}</p>
    )}
  </div>

  <div>
    <Input
      placeholder="IN / +91"
      {...register('country_code')}
    />
    {errors.country_code && (
      <p className="text-sm text-red-600 mt-1">{errors.country_code.message}</p>
    )}
  </div>

  <div>
    <Input
      placeholder="Optional"
      {...register('referral_code')}
    />
    {errors.referral_code && (
      <p className="text-sm text-red-600 mt-1">{errors.referral_code.message}</p>
    )}
  </div>

  <div>
    <Input
      type="password"
      placeholder="Enter Your Password"
      {...register('password')}
    />
    {errors.password && (
      <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
    )}
  </div>

  <div>
    <Input
      type="password"
      placeholder="Enter Confirm Password"
      {...register('confirm_password')}
    />
    {errors.confirm_password && (
      <p className="text-sm text-red-600 mt-1">{errors.confirm_password.message}</p>
    )}
  </div>

  <Button type="submit" className="w-full" disabled={loading}>
    {loading ? <Loader size="sm" /> : 'Sign Up'}
  </Button>
</form>


      {errorMsg && (
        <p className="text-red-600 dark:text-red-400 text-center mt-4 text-sm">
          {errorMsg}
        </p>
      )}
    </div>
  );
}