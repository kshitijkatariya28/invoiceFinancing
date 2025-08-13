// 'use client';

// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { useState } from 'react';
// import { toast } from 'react-hot-toast';
// import { DisputeService } from '@/services/dispute.service';

// const disputeSchema = z.object({
//   invoice_id: z.string().min(1, 'Invoice ID is required'),
//   reason: z.string().min(3, 'Reason must be at least 3 characters'),
//   description: z.string().optional(),
// });

// type DisputeFormValues = z.infer<typeof disputeSchema>;

// interface DisputeFormProps {
//   userId: string;
//   defaultInvoiceId?: string;
//   onSuccess?: () => void;
// }

// export default function DisputeForm({
//   userId,
//   defaultInvoiceId = '',
//   onSuccess,
// }: DisputeFormProps) {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset,
//   } = useForm<DisputeFormValues>({
//     resolver: zodResolver(disputeSchema),
//     defaultValues: {
//       invoice_id: defaultInvoiceId,
//       reason: '',
//       description: '',
//     },
//   });

//   const [submitting, setSubmitting] = useState(false);

//   const onSubmit = async (values: DisputeFormValues) => {
//     setSubmitting(true);
//     try {
//       await DisputeService.createDispute({
//         ...values,
//         user_id: userId,
//       });
//       toast.success('Dispute submitted successfully');
//       reset();
//       onSuccess?.();
//     } catch (error: any) {
//       toast.error(error?.message || 'Failed to submit dispute');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-xl">
//       <div>
//         <label htmlFor="invoice_id" className="block text-sm font-medium text-gray-700">
//           Invoice ID
//         </label>
//         <input
//           type="text"
//           id="invoice_id"
//           {...register('invoice_id')}
//           className="mt-1 block w-full border rounded-md px-3 py-2 shadow-sm focus:ring-primary focus:border-primary"
//           disabled={!!defaultInvoiceId}
//         />
//         {errors.invoice_id && <p className="text-red-500 text-sm">{errors.invoice_id.message}</p>}
//       </div>

//       <div>
//         <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
//           Reason
//         </label>
//         <input
//           type="text"
//           id="reason"
//           {...register('reason')}
//           className="mt-1 block w-full border rounded-md px-3 py-2 shadow-sm focus:ring-primary focus:border-primary"
//         />
//         {errors.reason && <p className="text-red-500 text-sm">{errors.reason.message}</p>}
//       </div>

//       <div>
//         <label htmlFor="description" className="block text-sm font-medium text-gray-700">
//           Description (Optional)
//         </label>
//         <textarea
//           id="description"
//           rows={4}
//           {...register('description')}
//           className="mt-1 block w-full border rounded-md px-3 py-2 shadow-sm focus:ring-primary focus:border-primary"
//         />
//         {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
//       </div>

//       <div>
//         <button
//           type="submit"
//           disabled={isSubmitting || submitting}
//           className="bg-primary text-white px-4 py-2 rounded-md disabled:opacity-50"
//         >
//           {submitting ? 'Submitting...' : 'Submit Dispute'}
//         </button>
//       </div>
//     </form>
//   );
// }
