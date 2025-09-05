'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TokenizedInvoicePoolOut, TokenizedInvoicePoolUpdate } from '@/schemas/finance';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function PoolDetailPage() {
  // const { poolId } = useParams();
  const params = useParams();

  const poolId = params!.poolId
  const router = useRouter();

  const [pool, setPool] = useState<TokenizedInvoicePoolOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<TokenizedInvoicePoolUpdate>({
    price: 0,
    status: "" as "listed" | "filled" | "expired" | undefined,
  });

  useEffect(() => {
    const fetchPool = async () => {
      try {
        if (typeof poolId === 'string') {
          const data = await FinanceService.getTokenizedInvoicePoolById(poolId);
          console.log("The data we are getting from pool is", data)
          setPool(data);

          setFormData({
            price: data.price,
            status: data.status as 'listed' | 'filled' | 'expired',

          });
        } else {
          throw new Error('Invalid Pool ID');
        }
      } catch (err: any) {
        setError(err?.message || 'Failed to fetch pool details');
        toast.error(err?.message || 'Failed to fetch pool details');
      } finally {
        setLoading(false);
      }
    };

    fetchPool();
  }, [poolId]);

  const handleUpdate = async () => {
    if (!pool) return;

    try {
      const updated = await FinanceService.updateTokenizedInvoicePool(pool.id, formData);
      setPool(updated);
      setEditing(false);
      toast.success('Pool updated successfully');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update pool');
    }
  };

  if (loading) return <p className="text-center mt-8">Loading pool...</p>;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
  if (!pool) return <p className="text-center mt-8">Pool not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">Tokenized Pool Details</h1>

      {!editing ? (
        <>
          <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
            <Detail label="Pool ID" value={pool.id} />
            <Detail label="Invoice ID" value={pool.invoice_id} />
            <Detail label="Listed By" value={pool.listed_by} />
            {/* <Detail label="Total Tokens" value={pool.total_tokens.toString()} /> */}
            <Detail label="Token Price" value={`₹${pool.price}`} />
            <Detail label="Status" value={pool.status} />
            <Detail label="Created At" value={new Date(pool.created_at).toLocaleString()} />
            <Detail label="Token Id" value={pool?.token_id} />
            {/* <Detail label="Expiry Date" value={new Date(pool.expiry_date).toLocaleDateString()} /> */}
            {pool.metadata_url && <Detail label="Metadata URL" value={pool.metadata_url} />}
          </div>

          <div className="mt-6 flex gap-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-4 bg-white border rounded-md p-4 shadow">
            {/* <Input
              type="number"
              value={formData.total_tokens}
              onChange={(e) => setFormData({ ...formData, total_tokens: parseInt(e.target.value) })}
              placeholder="Total Tokens"
            /> */}
            {/* <Input
              type="date"
              value={formData.expiry_date}
              onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
              placeholder="Expiry Date"
              />
              <Input
              value={formData.metadata_url || ''}
              onChange={(e) => setFormData({ ...formData, metadata_url: e.target.value })}
              placeholder="Metadata URL"
              /> */}

           <label className="block font-semibold">Price</label>

              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                placeholder="Token Price"
              />
            <div>
           <label className="block font-semibold">Status</label>
           <select onChange={(e) => setFormData({ ...formData, status: e.target.value as "listed" | "filled" | "expired" | undefined})} className="input input-bordered w-full">
             <option value="listed">Listed</option>
             <option value="filled">Filled</option>
             <option value="expired">Expired</option>
           </select>
        </div>


            <div className="flex gap-4 mt-4">
              <Button onClick={handleUpdate}>Save</Button>
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="font-medium text-gray-600 w-40">{label}</div>
      <div className="text-gray-800">{value}</div>
    </div>
  );
}
