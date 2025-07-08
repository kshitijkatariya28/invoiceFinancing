'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserService } from '@/services/user.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import toast from 'react-hot-toast';
import { AuthService } from '@/services/auth.service';

import { useRouter } from 'next/navigation';

const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
});
const ResetPasswordSchema = z.object({
  token: z.string({ message: 'Please enter a valid token' }),
  new_password: z.string().min(8, { message: "Please Enter A Valid New Password" })
});

type ForgotPasswordForm = z.infer<typeof ForgotPasswordSchema>;
type ResetPasswordForm = z.infer<typeof ResetPasswordSchema>;

export default function ForgotPasswordPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [modal, setModal] = useState<number>(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(ForgotPasswordSchema),
  });
  const {
    register: registerReset,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(ResetPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await AuthService.forgotPassword(data);

      if (response?.message) {

        toast.success("Token Has Been sent to your mail");

        setMessage(response.message || 'Reset link sent to your email');
        setModal(1);

      }

    } catch (err: any) {
      setError(err?.message || 'Failed to request password reset');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerification = async (data: ResetPasswordForm): Promise<void> => {

    try {

      if (!data) {

        toast?.error("Please Provide All Data");
        return;

      }

      setLoading(true)
      setMessage(null);
      setError(null);

      const params = {

        token: data?.token?.toString(),
        new_password: data?.new_password

      }

      console.log("The params we are sending are", params);

      const response = await UserService?.submitPasswordReset(params);

      console.log("The response we are getting after successful password reset is", response);

      if(!response){

        toast.error("Failed To Verify The Token");
        return;

      }

      toast.success("Password Reset Successfully");

      router.push("/auth/login")

    } catch (error: any) {

      console.log(error);
      setError(error?.message || 'Failed to request password reset');


    }finally{

        setLoading(false);

    }




  }

  return (
    <div className="max-w-md mx-auto p-6 rounded-lg shadow bg-white dark:bg-gray-900">

      {

        modal === 0
        &&
        <>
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

        </>

      }

      {

        modal === 1 &&

        <>

          <h1 className="text-2xl font-semibold mb-4 text-center">Reset Password</h1>

          <form onSubmit={handleResetSubmit(handleOTPVerification)} className="space-y-4">
            <div className="space-y-1">
              <Input
                type="text"
                placeholder="Enter Token"
                aria-invalid={!!resetErrors.token}
                {...registerReset('token')}
              />
              {resetErrors.token?.message && (
                <p className="text-sm text-red-600 dark:text-red-400">{resetErrors.token.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <Input
                type="text"
                placeholder="Enter New Password"
                aria-invalid={!!resetErrors.new_password}
                {...registerReset('new_password')}
              />
              {resetErrors.new_password?.message && (
                <p className="text-sm text-red-600 dark:text-red-400">{resetErrors.new_password.message}</p>
              )}
            </div>


            <Button type="submit" disabled={loading} className="w-full">
              {loading ? <Loader size="sm" /> : 'Reset Password'}
            </Button>
          </form>


        </>


      }



    </div>


  );
}
