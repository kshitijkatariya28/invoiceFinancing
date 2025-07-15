'use client';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { NFTInvoiceTokenService, MintTokenPayload } from '@/services/nftInvoiceToken.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-hot-toast';

export default function MintTokenPage() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<MintTokenPayload>();

  const onSubmit = async (data: MintTokenPayload) => {
    try {
      const res = await NFTInvoiceTokenService.mint(data);
      toast.success(`Minted! Token ID: ${res.token_id}`);
      router.push(`/dashboard/nftInvoiceToken/${res.token_id}`);
    } catch (e: any) {
      toast.error(e.message || 'Mint failed');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Mint NFT Token</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>To Address</label>
          <Input {...register('to', { required: true })} />
        </div>
        <div>
          <label>Invoice ID</label>
          <Input {...register('invoice_id', { required: true })} />
        </div>
        <div>
          <label>Name</label>
          <Input {...register('name', { required: true })} />
        </div>
        <div>
          <label>Description</label>
          <Input {...register('description', { required: true })} />
        </div>
        <div>
          <label>Amount</label>
          <Input type="number" {...register('amount', { required: true })} />
        </div>
        <div>
          <label>Due Date (Timestamp)</label>
          <Input type="number" {...register('due_date', { required: true })} />
        </div>
        <Button type="submit">Mint Token</Button>
      </form>
    </div>
  );
}
