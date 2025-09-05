'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { InvoiceService } from '@/services/invoice.service';
import { toast } from 'react-hot-toast';

export default function ViewOnchainInvoice() {
  // const { id:invoiceId } = useParams();
  const params = useParams();

  const invoiceId = params!.id;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOnchain() {
      if (!invoiceId || typeof invoiceId !== 'string') return;
      try {
        const res = await InvoiceService.fetchOnChain(invoiceId);

        console.log("The response we are getting from fetch on chain", res)
        setData(res.invoice);
      } catch (err: any) {
        toast.error(err.message || 'Failed to fetch on-chain data');
      } finally {
        setLoading(false);
      }
    }
    fetchOnchain();
  }, [invoiceId]);

  if (loading) return <p className="p-6">Loading on-chain data...</p>;
  if (!data) return <p className="p-6">No on-chain data available.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">On‑Chain Invoice Details</h1>

      <div className="border rounded bg-white p-4 shadow space-y-2">
        <Detail label="Invoice ID" value={invoiceId as string} />
        <Detail label="Amount" value={data.amount?.toString() || '-'} />
        {/* <Detail label="Currency" value={data.currency || '-'} /> */}
        <Detail label="Due Date" value={formatDate(data.due_date)} />
        {/* <Detail label="Issue Date" value={formatDate(data.issue_date)} /> */}
        <Detail label="Buyer" value={data.buyer || '-'} />
        <Detail label="Supplier" value={data.supplier || '-'} />
        {/* <Detail label="Financer" value={data.financer || '-'} /> */}
        {/* <Detail label="Is Paid" value={String(data.is_paid)} /> */}
        {/* <Detail label="Is Approved" value={String(data.is_approved)} /> */}
        {/* <Detail label="Is Claimed" value={String(data.is_claimed)} /> */}
        {/* <Detail label="Is Tokenized" value={String(data.is_tokenized)} /> */}
        {/* <Detail label="Token Address" value={data.token_address || '-'} /> */}
        {/* <Detail label="Blockchain Tx Hash" value={data.tx_hash || '-'} /> */}
        {/* Add any more fields as needed */}
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="font-medium text-gray-600 w-40">{label}</div>
      <div className="text-gray-800 break-words">{value}</div>
    </div>
  );
}

function formatDate(timestamp: string | number | null | undefined) {
  if (!timestamp) return '-';
  try {
    const date = typeof timestamp === 'number' ? new Date(timestamp * 1000) : new Date(timestamp);
    return date.toLocaleString();
  } catch {
    return '-';
  }
}
