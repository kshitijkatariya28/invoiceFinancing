'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { AuthService } from '@/services/auth.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { setToken } from '@/lib/authHelpers';
import { useAuth } from '@/hooks/useAuth';

const LoginSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginForm = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await AuthService.loginUser(data);
      await setToken(response.access_token, response.refresh_token);
      await refreshUser(); // update context
      router.push('/dashboard');
    } catch (error: any) {
      setErrorMsg(error?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border rounded-lg shadow bg-white dark:bg-gray-900">
      <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          {...register('email')}
          error={errors.email?.message}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader size="sm" /> : 'Login'}
        </Button>
      </form>

      {errorMsg && (
        <p className="mt-4 text-red-600 dark:text-red-400 text-sm text-center">{errorMsg}</p>
      )}

      <div className="mt-4 text-sm text-center">
        <a href="/auth/forgot-password" className="text-blue-600 dark:text-blue-400 hover:underline">
          Forgot your password?
        </a>
      </div>
    </div>
  );
}
