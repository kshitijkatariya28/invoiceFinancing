'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { InvoiceService } from '@/services/invoice.service';
import { InvoiceOut } from '@/schemas/invoice';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';

export default function Page() {
  const [invoices, setInvoices] = useState<InvoiceOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {user} = useAuth();

  useEffect(() => {
    const fetchInvoices = async () => {
      try {

        setLoading(true);
        const data = await InvoiceService.listInvoices();

        if(data){

          console.log("The data we are getting from list invoices is", data);

          console.log("the user role is", user?.role?.toLowerCase())
          setInvoices(data);

        }else{

          toast.error("Failed To Load Invoices");
          return;

        }
      } catch (err: any) {

        console.log("The error we are getting from list invoices is", err);

        const msg = err?.message || 'Failed to load invoices';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Invoices</h1>

        {

          (user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin")

          &&

          (<Link href="/dashboard/invoices/createInvoice" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          <span className='text-white font-semibold'>
            + New Invoice
          </span>
        </Link>)

        }
      </div>

      {loading && <p>Loading invoices...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && invoices.length === 0 && (
        <p className="text-gray-500">No invoices found.</p>
      )}

      {!loading && !error && invoices.length > 0 && (
        <div className="overflow-x-auto border rounded shadow-sm">
          <table className="min-w-full text-sm text-left table-auto">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Currency</th>
                <th className="px-4 py-2">Due Date</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices?.map((invoice) => (
                <tr key={invoice.id} className="border-t hover:bg-gray-50">
                  {/* <td className="px-4 py-2">{invoice.id.slice(0, 6)}...</td> */}
                  <td className="px-4 py-2">{invoice.id}</td>
                  <td className="px-4 py-2">{invoice.amount}</td>
                  <td className="px-4 py-2">{invoice.currency}</td>
                  <td className="px-4 py-2">{new Date(invoice.due_date).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{invoice.status}</td>
                  <td className="px-4 py-2">
                    <Link
                      href={`/dashboard/invoices/${invoice.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


