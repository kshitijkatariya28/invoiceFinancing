'use client';

import { useEffect, useState } from 'react';
import { useForm, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';

import {Input} from '@/components/ui/Input';
import {Button} from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';

import { UserService } from '@/services/user.service';
import { UserOut } from '@/schemas/user';

const profileSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  mobile_number: z
    .string()
    .regex(/^\+\d{10,15}$/, 'Enter a valid mobile number with country code')
    .optional(),
  country_code: z.string().length(2, 'Country code must be 2 characters').optional(),
});

const passwordResetRequestSchema = z.object({
  email: z.string().email('Invalid email'),
});

const passwordResetSubmitSchema = z
  .object({
    email: z.string().email('Invalid email'),
    otp: z.string().min(4, 'OTP is too short'),
    new_password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm_password: z.string(),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    path: ['confirm_password'],
    message: 'Passwords do not match',
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordRequestData = z.infer<typeof passwordResetRequestSchema>;
type PasswordSubmitData = z.infer<typeof passwordResetSubmitSchema>;

export default function UserSettingsForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  const {
    register: registerReq,
    handleSubmit: handleSubmitReq,
    formState: { errors: errorsReq, isSubmitting: isSubmittingReq },
    reset: resetReq,
  } = useForm<PasswordRequestData>({
    resolver: zodResolver(passwordResetRequestSchema),
  });

  const {
    register: registerSubmit,
    handleSubmit: handleSubmitSubmit,
    formState: { errors: errorsSubmit, isSubmitting: isSubmittingSubmit },
    reset: resetSubmit,
  } = useForm<PasswordSubmitData>({
    resolver: zodResolver(passwordResetSubmitSchema),
  });

  const [emailForReset, setEmailForReset] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile: UserOut = await UserService.getProfile();
        reset({
          full_name: profile.full_name || '',
          mobile_number: profile.mobile_number,
          country_code: profile.country_code,
        });
        setEmailForReset(profile.email);
        resetReq({ email: profile.email });
        resetSubmit({ email: profile.email, otp: '', new_password: '', confirm_password: '' });
      } catch (err: any) {
        toast.error(err.message || 'Failed to load profile');
      }
    };

    fetchProfile();
  }, [reset, resetReq, resetSubmit]);

  const onProfileSubmit = async (data: ProfileFormData) => {
    try {
      await UserService.updateProfile(data);
      toast.success('Profile updated successfully');
    } catch (err: any) {
      toast.error(err.message || 'Profile update failed');
    }
  };

  const onPasswordResetRequest = async (data: PasswordRequestData) => {
    try {
      await UserService.requestPasswordReset(data);
      toast.success('OTP sent to your email');
    } catch (err: any) {
      toast.error(err.message || 'Failed to send OTP');
    }
  };

  const onPasswordResetSubmit = async (data: PasswordSubmitData) => {
    try {
      await UserService.submitPasswordReset(data);
      toast.success('Password reset successfully');
      resetSubmit({ email: emailForReset, otp: '', new_password: '', confirm_password: '' });
    } catch (err: any) {
      toast.error(err.message || 'Failed to reset password');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Profile Update */}
      <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-5">
        <h2 className="text-lg font-semibold">Update Profile</h2>

        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <Input {...register('full_name')} />
          {errors.full_name && <p className="text-red-500 text-sm">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Mobile Number</label>
          <Input {...register('mobile_number')} />
          {errors.mobile_number && <p className="text-red-500 text-sm">{errors.mobile_number.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Country Code</label>
          <Input {...register('country_code')} />
          {errors.country_code && <p className="text-red-500 text-sm">{errors.country_code.message}</p>}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader size="sm" /> : 'Save Changes'}
        </Button>
      </form>

      {/* Password Reset */}
      <div className="space-y-8">
        <form onSubmit={handleSubmitReq(onPasswordResetRequest)} className="space-y-4">
          <h2 className="text-lg font-semibold">Request Password Reset</h2>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <Input {...registerReq('email')} />
            {errorsReq.email && <p className="text-red-500 text-sm">{errorsReq.email.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmittingReq}>
            {isSubmittingReq ? <Loader size="sm" /> : 'Send OTP'}
          </Button>
        </form>

        <form onSubmit={handleSubmitSubmit(onPasswordResetSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold">Submit New Password</h2>

          <div>
            <label className="block text-sm font-medium">OTP</label>
            <Input {...registerSubmit('otp')} />
            {errorsSubmit.otp && <p className="text-red-500 text-sm">{errorsSubmit.otp.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">New Password</label>
            <Input type="password" {...registerSubmit('new_password')} />
            {errorsSubmit.new_password && <p className="text-red-500 text-sm">{errorsSubmit.new_password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Confirm Password</label>
            <Input type="password" {...registerSubmit('confirm_password')} />
            {errorsSubmit.confirm_password && <p className="text-red-500 text-sm">{errorsSubmit.confirm_password.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmittingSubmit}>
            {isSubmittingSubmit ? <Loader size="sm" /> : 'Reset Password'}
          </Button>
        </form>
      </div>
    </div>
  );
}
