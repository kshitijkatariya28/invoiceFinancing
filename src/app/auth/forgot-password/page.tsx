'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserService } from '@/services/user.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';

const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
});

type ForgotPasswordForm = z.infer<typeof ForgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await UserService.requestPasswordReset(data);
      setMessage(response.message || 'Reset link sent to your email');
    } catch (err: any) {
      setError(err?.message || 'Failed to request password reset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded-lg shadow bg-white dark:bg-gray-900">
      <h1 className="text-2xl font-semibold mb-4 text-center">Forgot Password</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <Input
            type="email"
            placeholder="Enter your email"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email?.message && (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>
          )}
        </div>


        <Button type="submit" disabled={loading} className="w-full">
          {loading ? <Loader size="sm" /> : 'Send Reset Link'}
        </Button>
      </form>

      {message && (
        <div className="mt-4 text-green-600 dark:text-green-400 text-sm text-center">
          {message}
        </div>
      )}

      {error && (
        <div className="mt-4 text-red-600 dark:text-red-400 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}
