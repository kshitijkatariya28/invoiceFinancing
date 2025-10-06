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
import toast from 'react-hot-toast';
import Link from 'next/link';

const SignupSchema = z
  .object({
    email: z.string().email({ message: 'Valid email required' }),
    mobile_number: z.string().min(10, { message: 'Mobile number required' }),
    private_key: z.string({message: "Please Provide Private Key"}),
    password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
    role: z.string({ message: 'Please Provide Role' }),
    confirm_password: z.string(),
    upi_id: z.string({message: "Please Provide Your UPI Id"}),
    // full_name: z.string().optional(),
    username: z.string(),
    country_code: z.string().optional(),
    referral_code: z.string().optional(),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ['confirm_password'],
    message: 'Passwords do not match',
  });


const otpVerificationSchema = z.object({

  // email: z.string().email({ message: "Please Provide Valid Email" }),
  otp: z.string().length(6, { message: "Please Provide Valid OTP" })

})

type SignupForm = z.infer<typeof SignupSchema>;
type OtpVerification = z.infer<typeof otpVerificationSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { refresh } = useAuth();

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [userEmail, setUserEmail] = useState<string>("");

  const [modal, setModal] = useState<number>(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(SignupSchema),
  });

  const {
    register: otpRegister,
    handleSubmit: handleOtpSubmit,
    formState: { errors: otpErrors },
  } = useForm<OtpVerification>({
    resolver: zodResolver(otpVerificationSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await AuthService.registerUser(data);
      console.log("The response we are getting from signup is", response);
      if (!response) {

        toast?.error("Failed To Send OTP");
        return;

      }

      toast.success("Otp Has Been Sent To Your Mail");

      setUserEmail(data?.email);

      setModal(1);

    } catch (error: any) {
      setErrorMsg(error?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onOtpSubmit = async (otp: OtpVerification) => {

    try {

      const data = {

        email: userEmail,
        otp: otp.otp

      }

      const response = await AuthService.verifyOtp(data);

      console.log("The response we are getting from verify otp is", response);

      if (!response) {

        toast.error("Failed To Verify The OTP");
        return;

      }

      // setTokens(response.access_token, response.refresh_token);

      toast.success("Account Created Succesfully");

      await refresh();

      setTimeout(() => {
        
        router.push('/auth/login');

      }, 1000)

    } catch (error: any) {

      console.log(error);

      toast.error(error?.response?.data?.detail);

    }

  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white dark:bg-gray-900 rounded-lg shadow">

      {
        modal === 0
        &&

        <>
          <h1 className="text-2xl font-semibold mb-4 text-center">Create Account</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Input
                type="text"
                placeholder="Enter Your Username"
                {...register('username')}
                required
              />
              {errors.username && (
                <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>
              )}
            </div>

            <div>
              <Input
                type="email"
                placeholder="Enter Your Email"
                {...register('email')}
                required
              />
              {errors.email && (
                <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Input
                placeholder="Enter Your Mobile Number"
                {...register('mobile_number')}
                required
                type='tel'
              />
              {errors.mobile_number && (
                <p className="text-sm text-red-600 mt-1">{errors.mobile_number.message}</p>
              )}
            </div>
            <div>
              <Input
                placeholder="Enter Your Private Key"
                {...register('private_key')}
                required
                type='tel'
              />
              {errors.private_key && (
                <p className="text-sm text-red-600 mt-1">{errors.private_key.message}</p>
              )}
            </div>
            <div>
              <Input
                placeholder="Enter Your UPI ID"
                {...register('upi_id')}
                required
                type='tel'
              />
              {errors.upi_id && (
                <p className="text-sm text-red-600 mt-1">{errors.upi_id.message}</p>
              )}
            </div>

            {/* <div>
    <Input
      placeholder="IN / +91"
      {...register('country_code')}
      required
    />
    {errors.country_code && (
      <p className="text-sm text-red-600 mt-1">{errors.country_code.message}</p>
    )}
  </div> */}

            <div>
              <select
                {...register('role', { required: 'Role is required' })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                defaultValue=""
              >
                <option value="" disabled>Select Role</option>
                <option value="Supplier">Supplier</option>
                <option value="Buyer">Buyer</option>
                <option value="Financier">Financier</option>
              </select>

              {errors.role && (
                <p className="text-sm text-red-600 mt-1">{errors.role.message}</p>
              )}
            </div>
            <div>
              <Input
                placeholder="Referral Code(Optional)"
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

            <div className='flex items-center justify-center'>

              <Link href={"/auth/login"}>
                <h1>Already A User?</h1>
              </Link>

            </div>
          </form>

        </>
      }

      {

        modal === 1

        &&


        <>
          <h1 className="text-2xl font-semibold mb-4 text-center">Verify OTP</h1>

          <form onSubmit={handleOtpSubmit(onOtpSubmit)} className="space-y-4">
            <div>
              <Input
                type="text"
                placeholder="Enter Your OTP"
                {...otpRegister('otp')}
                required
              />
              {otpErrors?.otp && (
                <p className="text-sm text-red-600 mt-1">{otpErrors?.otp.message}</p>
              )}
            </div>


            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader size="sm" /> : 'Verify'}
            </Button>

          </form>

        </>

      }




      {errorMsg && (
        <p className="text-red-600 dark:text-red-400 text-center mt-4 text-sm">
          {errorMsg}
        </p>
      )}
    </div>
  );
}