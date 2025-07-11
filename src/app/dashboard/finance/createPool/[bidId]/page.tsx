// // pages/dashboard/finance/create-pool/[invoiceId].tsx

// 'use client';
// import { useParams, useRouter } from 'next/navigation';
// import { useForm } from 'react-hook-form';
// import { TokenizedInvoicePoolCreate } from '@/schemas/finance';
// import { FinanceService } from '@/services/finance.service';
// import { toast } from 'react-hot-toast';
// import { useAuth } from '@/hooks/useAuth';

// export default function CreatePoolPage() {
//   const { bidId } = useParams();
//   const router = useRouter();
//   const { user } = useAuth();

//   const { register, handleSubmit } = useForm<TokenizedInvoicePoolCreate>();

//   const onSubmit = async (data: TokenizedInvoicePoolCreate) => {
//     try {
//       const payload: TokenizedInvoicePoolCreate = {
//         ...data,
//         invoice_id: bidId as string,
//         listed_by: user?.id || '',
//       };
//       await FinanceService.createTokenizedInvoicePool(payload);
//       toast.success('Pool created successfully!');
//       router.push('/dashboard/finance');
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to create pool');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6">
//       <h1 className="text-xl font-bold">Create Tokenized Pool</h1>

//       <input {...register('total_tokens')} placeholder="Total Tokens" type="number" className="input input-bordered w-full" />
//       <input {...register('token_price')} placeholder="Token Price" type="number" className="input input-bordered w-full" />
//       <input {...register('expiry_date')} placeholder="Expiry Date" type="date" className="input input-bordered w-full" />
//       <input {...register('metadata_url')} placeholder="Metadata URL (optional)" className="input input-bordered w-full" />

//       <button type="submit" className="btn btn-primary w-full">Create Pool</button>
//     </form>
//   );
// }

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { FinanceService } from '@/services/finance.service';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';

// Define the payload type expected by the backend
type TokenizedInvoicePoolCreate = {
  invoice_id: string;
  listed_by: string;
  token_id: string;
  price: number;
  currency: string;
  status: string;
};

export default function CreatePoolPage() {
  const { bidId } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const { register, handleSubmit } = useForm<Omit<TokenizedInvoicePoolCreate, 'invoice_id' | 'listed_by'>>();

  const onSubmit = async (data: Omit<TokenizedInvoicePoolCreate, 'invoice_id' | 'listed_by'>) => {
    try {
      const payload: TokenizedInvoicePoolCreate = {
        ...data,
        invoice_id: bidId as string,
        listed_by: user?.id || '',
      };

      console.log("The payload i am sending is", payload)

      await FinanceService.createTokenizedInvoicePool(payload);
      toast.success('Tokenized pool created successfully!');
      router.push('/dashboard/finance');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create pool');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold">Create Tokenized Pool</h1>

      <input
        {...register('token_id')}
        placeholder="Token ID"
        className="input input-bordered w-full"
      />
      <input
        {...register('price', { valueAsNumber: true })}
        type="number"
        step="0.01"
        placeholder="Token Price"
        className="input input-bordered w-full"
      />
      <input
        {...register('currency')}
        placeholder="Currency (e.g., INR, USD)"
        className="input input-bordered w-full"
      />
      <input
        {...register('status')}
        placeholder="Status (e.g., Listed)"
        className="input input-bordered w-full"
      />

      <button type="submit" className="btn btn-primary w-full">
        Create Pool
      </button>
    </form>
  );
}
