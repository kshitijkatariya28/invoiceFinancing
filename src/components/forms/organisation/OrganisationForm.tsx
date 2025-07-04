'use client';

import { useForm } from 'react-hook-form';
import { OrganisationCreate } from '@/schemas/organisation';
import { OrganisationService } from '@/services/organisation.service';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

interface OrganisationFormProps {
  onSuccess?: () => void;
}

export default function OrganisationForm({ onSuccess }: OrganisationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OrganisationCreate>({
    defaultValues: {
      name: '',
      description: '',
      country: '',
      registration_number: '',
      is_active: true,
    },
  });

  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const onSubmit = async (data: OrganisationCreate) => {
    setSubmissionError(null);
    try {
      await OrganisationService.createOrganisation(data);
      toast.success('Organisation created successfully');
      reset(); // reset form on success
      onSuccess?.();
    } catch (error: any) {
      const message = error?.message || 'Failed to create organisation';
      setSubmissionError(message);
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submissionError && (
        <p className="text-red-600 text-sm">{submissionError}</p>
      )}

      <div>
        <label className="block text-sm font-medium mb-1">Organisation Name *</label>
        <input
          {...register('name', { required: 'Organisation name is required' })}
          type="text"
          className="w-full border px-3 py-2 rounded"
          placeholder="e.g., Jumbo FinTech Ltd."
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
          placeholder="Brief about the organisation"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Country</label>
        <input
          {...register('country')}
          type="text"
          className="w-full border px-3 py-2 rounded"
          placeholder="e.g., India"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Registration Number</label>
        <input
          {...register('registration_number')}
          type="text"
          className="w-full border px-3 py-2 rounded"
          placeholder="e.g., CIN/LLP/Reg ID"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          {...register('is_active')}
          type="checkbox"
          className="h-4 w-4"
          defaultChecked
        />
        <label className="text-sm">Mark organisation as active</label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Create Organisation'}
      </button>
    </form>
  );
}

