'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { SupportService } from '@/services/support.service';
import { SupportTicketCreate } from '@/schemas/support';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

const supportSchema = z.object({
  user_id: z.string().uuid(),
  category: z.enum(['kyc_issue', 'dispute', 'technical', 'other']),
  subject: z.string().min(3, 'Subject is required'),
  description: z.string().min(10, 'Description is too short'),
});

type SupportFormData = z.infer<typeof supportSchema>;

interface SupportFormProps {
  userId: string;
  onSuccess?: () => void;
}

export default function SupportForm({ userId, onSuccess }: SupportFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SupportFormData>({
    resolver: zodResolver(supportSchema),
    defaultValues: {
      user_id: userId,
      category: 'other',
    },
  });

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const onSubmit = async (data: SupportFormData) => {
    setSubmitError(null);
    setSuccessMessage(null);
    try {
      await SupportService.createTicket(data);
      setSuccessMessage('Support ticket submitted successfully.');
      reset({ ...data, subject: '', description: '' });
      onSuccess?.();
    } catch (error: any) {
      setSubmitError(error?.message || 'Failed to submit support ticket');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && <p className="text-red-500">{submitError}</p>}
      {successMessage && <p className="text-green-600">{successMessage}</p>}

      <div>
        <label className="block text-sm font-medium mb-1">Category</label>
        <select
          {...register('category')}
          className="w-full border rounded px-3 py-2"
        >
          <option value="kyc_issue">KYC Issue</option>
          <option value="dispute">Dispute</option>
          <option value="technical">Technical</option>
          <option value="other">Other</option>
        </select>
        {errors.category && (
          <p className="text-red-500 text-sm">{errors.category.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Subject</label>
        <input
          type="text"
          {...register('subject')}
          className="w-full border rounded px-3 py-2"
          placeholder="Issue subject"
        />
        {errors.subject && (
          <p className="text-red-500 text-sm">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          {...register('description')}
          rows={5}
          className="w-full border rounded px-3 py-2"
          placeholder="Explain the issue in detail"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
      </button>
    </form>
  );
}

