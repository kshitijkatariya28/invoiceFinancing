'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { InvoiceService } from '@/services/invoice.service';
import { InvoiceOut } from '@/schemas/invoice';
import { toast } from 'react-hot-toast';

export default function InvoiceDetailPage() {
  const { invoiceId } = useParams();
  const [invoice, setInvoice] = useState<InvoiceOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        if (typeof invoiceId === 'string') {
          const data = await InvoiceService.getInvoiceById(invoiceId);

          console.log("The data we are getting from getInvoice By id is", data)

          setInvoice(data);
        } else {
          throw new Error('Invalid invoice ID');
        }
      } catch (err: any) {
        const msg = err?.message || 'Failed to fetch invoice';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [invoiceId]);

  if (loading) return <p className="text-center mt-8">Loading invoice...</p>;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
  if (!invoice) return <p className="text-center mt-8">Invoice not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">Invoice Details</h1>

      <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
        <Detail label="Invoice ID" value={invoice.id} />
        <Detail label="Supplier ID" value={invoice.supplier_id} />
        <Detail label="Buyer ID" value={invoice.buyer_id} />
        <Detail label="Amount" value={`${invoice.amount} ${invoice.currency}`} />
        <Detail label="Due Date" value={new Date(invoice.due_date).toLocaleDateString()} />
        <Detail label="Status" value={invoice.status} />
        {invoice.description && <Detail label="Description" value={invoice.description} />}
        <Detail label="Created At" value={new Date(invoice.created_at).toLocaleString()} />
        <Detail label="Updated At" value={new Date(invoice.updated_at).toLocaleString()} />
      </div>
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
