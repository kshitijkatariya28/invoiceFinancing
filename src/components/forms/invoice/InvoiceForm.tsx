'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { InvoiceService } from '@/services/invoice.service';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

const invoiceSchema = z.object({
  supplier_id: z.string().uuid({ message: 'Supplier ID is required' }),
  buyer_id: z.string().uuid({ message: 'Buyer ID is required' }),
  amount: z.number().positive({ message: 'Amount must be positive' }),
  currency: z.string().min(1, 'Currency is required'),
  due_date: z.string().min(1, 'Due date is required'),
  description: z.string().optional(),
});

type InvoiceFormValues = z.infer<typeof invoiceSchema>;

interface InvoiceFormProps {
  defaultValues?: Partial<InvoiceFormValues>;
  onSuccess?: () => void;
}

export const InvoiceForm = ({ defaultValues, onSuccess }: InvoiceFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues,
  });

  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (data: InvoiceFormValues) => {
    setSubmitError(null);
    try {
      const response = await InvoiceService.createInvoice(data);

      console.log("the response we are getting from creating invoice is", response);
      if(response){
        
        toast.success('Invoice created successfully');
        reset();
        onSuccess?.();
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to create invoice';
      setSubmitError(message);
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="form-label">Supplier ID</label>
        <input {...register('supplier_id')} className="form-input" />
        {errors.supplier_id && <p className="form-error">{errors.supplier_id.message}</p>}
      </div>

      <div>
        <label className="form-label">Buyer ID</label>
        <input {...register('buyer_id')} className="form-input" />
        {errors.buyer_id && <p className="form-error">{errors.buyer_id.message}</p>}
      </div>

      <div>
        <label className="form-label">Amount</label>
        <input type="number" step="0.01" {...register('amount', { valueAsNumber: true })} className="form-input" />
        {errors.amount && <p className="form-error">{errors.amount.message}</p>}
      </div>

      <div>
        <label className="form-label">Currency</label>
        <input {...register('currency')} className="form-input" />
        {errors.currency && <p className="form-error">{errors.currency.message}</p>}
      </div>

      <div>
        <label className="form-label">Due Date</label>
        <input type="date" {...register('due_date')} className="form-input" />
        {errors.due_date && <p className="form-error">{errors.due_date.message}</p>}
      </div>

      <div>
        <label className="form-label">Description (Optional)</label>
        <textarea {...register('description')} className="form-textarea" />
        {errors.description && <p className="form-error">{errors.description.message}</p>}
      </div>

      {submitError && <p className="form-error">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? 'Submitting...' : 'Create Invoice'}
      </button>
    </form>
  );
};

