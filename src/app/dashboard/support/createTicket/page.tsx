'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { SupportService } from '@/services/support.service';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface FormValues {
  category: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  assigned_to?: string;
}

export default function CreateSupportTicketPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await SupportService.createTicket(data);

      console.log("The response we are getting from create ticket is", response);
      toast.success('Ticket created');
      router.push('/dashboard/support');
    } catch (err: any) {
      toast.error(err.message || 'Error creating ticket');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">New Support Ticket</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Category</label>
          <Input {...register('category', { required: true })} />
        </div>
        <div>
          <label>Description</label>
          <Input {...register('description', { required: true })} />
        </div>
        <div>
          <label>Priority</label>
          <select {...register('priority', { required: true })} className="select select-bordered w-full">
            <option value="Low">Low</option>
            <option value="Medium" selected>
              Medium
            </option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label>Assigned To (optional)</label>
          <Input {...register('assigned_to')} />
        </div>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Ticket'}
        </Button>
      </form>
    </div>
  );
}
