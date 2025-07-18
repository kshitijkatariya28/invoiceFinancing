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
import { setTokens } from '@/lib/authHelpers';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

const LoginSchema = z.object({
  email_or_mobile: z.string().email({ message: 'Enter a valid email_or_mobile' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginForm = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { refresh } = useAuth();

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
      // const response = await AuthService.loginAdmin(data);

      console.log("The repsonse we are getting from login response is", response);

      if(!response){

        toast?.error("Failed To Login, Please Try Again");
        return;

      }
      setTokens(response.access_token, response.refresh_token);

      toast.success("Logged In Succesfully")

      setTimeout(async() => {


        await refresh(); // update context
        router.push('/dashboard');
      }, 1000)
      } catch (error: any) {

      console.log("The error we are getting in login is", error);
      if(error.message.includes("400")){

        setErrorMsg('Invalid Email Or Password');

      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border rounded-lg shadow bg-white dark:bg-gray-900">
      <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
       <div className="space-y-1">
  <Input
    type="email"
    placeholder="Enter your email_or_mobile"
    aria-invalid={!!errors.email_or_mobile}
    {...register('email_or_mobile')}
  />
  {errors.email_or_mobile?.message && (
    <p className="text-sm text-red-600 dark:text-red-400">{errors.email_or_mobile.message}</p>
  )}
</div>


        <div className="space-y-1">
  <Input
    type="text"
    placeholder="Enter your Password"
    aria-invalid={!!errors.email_or_mobile}
    {...register('password')}
  />
  {errors.email_or_mobile?.message && (
    <p className="text-sm text-red-600 dark:text-red-400">{errors.password?.message}</p>
  )}
</div>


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
      <div className="mt-4 text-sm text-center">
        <a href="/auth/signup" className="text-blue-600 dark:text-blue-400 hover:underline">
          Not Registered?
        </a>
      </div>
    </div>
  );
}
