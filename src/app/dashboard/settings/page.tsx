'use client';

import dynamic from 'next/dynamic';
import { Suspense, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

import { UserService } from '@/services/user.service';
import { UserOut } from '@/schemas/user';
import Spinner from '@/components/ui/Spinner';
import UserSettingsForm from '@/components/forms/user/UserSettingsForm';

export default function SettingsPage() {
  const [user, setUser] = useState<UserOut | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await UserService.getProfile();
        setUser(profile);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Account Settings</h1>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : user ? (
        <Suspense fallback={<Spinner />}>
          <UserSettingsForm />
        </Suspense>
      ) : (
        <div className="text-red-500 text-center">
          Unable to load settings. Please refresh or contact support.
        </div>
      )}
    </div>
  );
}
