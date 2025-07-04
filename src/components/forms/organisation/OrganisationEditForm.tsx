'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { OrganisationUpdate, OrganisationOut } from '@/schemas/organisation';
import { OrganisationService } from '@/services/organisation.service';
import { toast } from 'react-hot-toast';

interface OrganisationEditFormProps {
  orgId: string;
  onSuccess?: () => void;
}

export default function OrganisationEditForm({
  orgId,
  onSuccess,
}: OrganisationEditFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrganisationUpdate>();

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrganisation() {
      try {
        const data: OrganisationOut = await OrganisationService.getOrganisationById(orgId);
        reset({
          name: data.name,
          description: data.description || '',
          country: data.country || '',
          registration_number: data.registration_number || '',
          is_active: data.is_active,
        });
        setLoading(false);
      } catch (error: any) {
        console.error('Fetch failed:', error);
        setFetchError(error?.message || 'Failed to load organisation data');
        setLoading(false);
      }
    }

    fetchOrganisation();
  }, [orgId, reset]);

  const onSubmit = async (payload: OrganisationUpdate) => {
    setSubmitError(null);
    try {
      await OrganisationService.updateOrganisation(orgId, payload);
      toast.success('Organisation updated successfully');
      onSuccess?.();
    } catch (error: any) {
      const message = error?.message || 'Failed to update organisation';
      setSubmitError(message);
      toast.error(message);
    }
  };

  if (loading) return <p>Loading organisation...</p>;
  if (fetchError) return <p className="text-red-600">{fetchError}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <p className="text-red-600 text-sm">{submitError}</p>
      )}

      <div>
        <label className="block text-sm font-medium mb-1">Organisation Name *</label>
        <input
          {...register('name', { required: 'Organisation name is required' })}
          type="text"
          className="w-full border px-3 py-2 rounded"
        />
        {errors.name && (
          <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          {...register('description')}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Country</label>
        <input
          {...register('country')}
          type="text"
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Registration Number</label>
        <input
          {...register('registration_number')}
          type="text"
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          {...register('is_active')}
          type="checkbox"
          className="h-4 w-4"
        />
        <label className="text-sm">Mark as active</label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Updating...' : 'Update Organisation'}
      </button>
    </form>
  );
}
