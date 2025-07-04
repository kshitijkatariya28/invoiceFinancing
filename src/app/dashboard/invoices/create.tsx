'use client';

import { useRouter } from 'next/navigation';
import { InvoiceForm } from '@/components/forms/invoice/InvoiceForm';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function CreateInvoicePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSuccess = () => {
    toast.success('Invoice created!');
    router.push('/dashboard/invoices');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">Create New Invoice</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <InvoiceForm
        onSuccess={handleSuccess}
      />
    </div>
  );
}
