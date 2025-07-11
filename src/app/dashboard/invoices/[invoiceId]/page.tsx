// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { InvoiceService } from '@/services/invoice.service';
// import { InvoiceOut } from '@/schemas/invoice';
// import { toast } from 'react-hot-toast';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';

// export default function InvoiceDetailPage() {
//   const { invoiceId } = useParams();
//   const router = useRouter();

//   const [invoice, setInvoice] = useState<InvoiceOut | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [editing, setEditing] = useState(false);

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isConfirming, setIsConfirming] = useState(false);
//   const [isMarkingPaid, setIsMarkingPaid] = useState(false);
//   const [isTokenizing, setIsTokenizing] = useState(false);
//   const [isMarkingFunded, setIsMarkingFunded] = useState(false);

//   const [formData, setFormData] = useState({
//     amount: '',
//     currency: '',
//     due_date: '',
//     description: '',
//   });

//   useEffect(() => {
//     const fetchInvoice = async () => {
//       try {
//         if (typeof invoiceId === 'string') {
//           const data = await InvoiceService.getInvoiceById(invoiceId);

//           console.log("The invoice we are getting is",data);
//           setInvoice(data);
//           setFormData({
//             amount: String(data.amount),
//             currency: data.currency,
//             due_date: data.due_date.split('T')[0],
//             description: data.description || '',
//           });
//         } else {
//           throw new Error('Invalid invoice ID');
//         }
//       } catch (err: any) {
//         const msg = err?.message || 'Failed to fetch invoice';
//         setError(msg);
//         toast.error(msg);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchInvoice();
//   }, [invoiceId]);

//   const handleDelete = async () => {
//     if (!invoice) return;
//     if (!confirm('Are you sure you want to delete this invoice?')) return;

//     try {
//       await InvoiceService.deleteInvoice(invoice.id);
//       toast.success('Invoice deleted');
//       router.push('/dashboard/invoices');
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to delete invoice');
//     }
//   };

//   const handleUpdate = async () => {
//     if (!invoice) return;

//     try {
//       const payload = {
//         amount: parseFloat(formData.amount),
//         currency: formData.currency,
//         due_date: formData.due_date,
//         description: formData.description,
//       };

//       const updated = await InvoiceService.updateInvoice(invoice.id, payload);
//       setInvoice(updated);
//       setEditing(false);
//       toast.success('Invoice updated');
//     } catch (err: any) {
//       toast.error(err?.message || 'Failed to update invoice');
//     }
//   };

//   const handleTransition = async (action: 'submit' | 'confirm' | 'mark-paid') => {
//     if (!invoice) return;

//     try {

//       if(action === "submit"){

//         setIsSubmitting(true);

//       }else if(action === "confirm"){

//         setIsConfirming(true);

//       }else if(action === "mark-paid"){

//         setIsMarkingPaid(true)

//       }

//       const updated = await InvoiceService.transitionStatus(invoice.id, action);
//       setInvoice(updated);
//       toast.success(`Invoice ${action.replace('-', ' ')} successful`);
//     } catch (err: any) {
//       toast.error(err.message || `Failed to ${action} invoice`);
//     } finally {

//       if(action === "submit"){

//         setIsSubmitting(false);
//       }else if(action === "confirm"){

//         setIsConfirming(false);

//       }else if(action === "mark-paid"){

//         setIsMarkingPaid(false);

//       }
//     }
//   };

//   const handleTokenize = async(): Promise<void> => {

//     try {

//       setIsTokenizing(true);

//       const response = await InvoiceService?.tokenizeInvoice(invoice?.id!);

//       console.log("The response getting from tokenizing is", response);

//       if(!response){

//         toast.error("Failed To Tokenize The Invoice");
//         return;

//       }

//       setInvoice(response)

//       toast.success("Invoice Tokenized Successfully");
      
//     } catch (error: any) {

//       console.log("The error we are getting is", error);
//       toast.error(error?.message)
      
//     }finally{

//       setIsTokenizing(false);

//     }

//   }
//   const handleMarkingFunded = async(): Promise<void> => {

//     try {

//       setIsMarkingFunded(true);

//       const response = await InvoiceService?.markInvoiceFunded(invoice?.id!);

//       console.log("The response getting from financing is", response);

//       if(!response){

//         toast.error("Failed To Financed The Invoice");
//         return;

//       }

//       toast.success("Invoice financed Successfully");

//       setInvoice(response);
      
//     } catch (error: any) {

//       console.log("The error we are getting is", error);
//       toast.error(error?.message)
      
//     }finally{

//       setIsMarkingFunded(false);

//     }

//   }

//   if (loading) return <p className="text-center mt-8">Loading invoice...</p>;
//   if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
//   if (!invoice) return <p className="text-center mt-8">Invoice not found.</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-6">
//       <h1 className="text-2xl font-semibold mb-4">Invoice Details</h1>

//       {!editing ? (
//         <>
//           <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
//             <Detail label="Invoice ID" value={invoice.id} />
//             <Detail label="Supplier ID" value={invoice.supplier_id} />
//             <Detail label="Buyer ID" value={invoice.buyer_id} />
//             <Detail label="Financer ID" value={invoice.financier_id} />
//             <Detail label="Amount" value={`${invoice.amount} ${invoice.currency}`} />
//             <Detail label="Due Date" value={new Date(invoice.due_date).toLocaleDateString()} />
//             <Detail label="Status" value={invoice?.status} />
//             {invoice.description && <Detail label="Description" value={invoice.description} />}
//             <Detail label="Created At" value={new Date(invoice.created_at).toLocaleString()} />
//             <Detail label="Updated At" value={new Date(invoice.updated_at).toLocaleString()} />
//           </div>

//           <div className="mt-6 flex flex-wrap gap-4">
//             <Button onClick={() => setEditing(true)}>Edit</Button>
//             <Button variant="destructive" onClick={handleDelete}>Delete</Button>
//             <Button disabled={isSubmitting} onClick={() => handleTransition('submit')}>Submit</Button>
//             <Button disabled={isConfirming} onClick={() => handleTransition('confirm')}>Confirm</Button>
//             <Button disabled={isMarkingPaid} onClick={() => handleTransition('mark-paid')}>Mark as Paid</Button>
//             <Button disabled={isTokenizing} onClick={() => handleTokenize()}>Tokenize</Button>
//             <Button disabled={isMarkingFunded} onClick={() => handleMarkingFunded()}>Mark Funded</Button>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="space-y-4 bg-white border rounded-md p-4 shadow">
//             <Input
//               type="number"
//               value={formData.amount}
//               onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
//               placeholder="Amount"
//             />
//             <Input
//               value={formData.currency}
//               onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
//               placeholder="Currency"
//             />
//             <Input
//               type="date"
//               value={formData.due_date}
//               onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
//               placeholder="Due Date"
//             />
//             <Input
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               placeholder="Description"
//             />

//             <div className="flex gap-4 mt-4">
//               <Button onClick={handleUpdate}>Save</Button>
//               <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex flex-col sm:flex-row">
//       <div className="font-medium text-gray-600 w-40">{label}</div>
//       <div className="text-gray-800">{value}</div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { InvoiceService } from '@/services/invoice.service';
import { InvoiceOut } from '@/schemas/invoice';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function InvoiceDetailPage() {
  const { invoiceId } = useParams();
  const router = useRouter();

  const [invoice, setInvoice] = useState<InvoiceOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isMarkingPaid, setIsMarkingPaid] = useState(false);
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [isMarkingFunded, setIsMarkingFunded] = useState(false);

  const [formData, setFormData] = useState({
    amount: '',
    due_date: '',
    description: '',
    payment_terms: '',
    delivery_proof_link: '',
    invoice_number: '',
  });

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        if (typeof invoiceId === 'string') {
          const data = await InvoiceService.getInvoiceById(invoiceId);
          setInvoice(data);
          setFormData({
            amount: String(data.amount),
            due_date: data.due_date.split('T')[0],
            description: data.description || '',
            payment_terms: data.payment_terms || '',
            delivery_proof_link: data.delivery_proof_link || '',
            invoice_number: data.invoice_number || '',
          });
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

  const handleDelete = async () => {
    if (!invoice) return;
    if (!confirm('Are you sure you want to delete this invoice?')) return;

    try {
      await InvoiceService.deleteInvoice(invoice.id);
      toast.success('Invoice deleted');
      router.push('/dashboard/invoices');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete invoice');
    }
  };

  const handleUpdate = async () => {
    if (!invoice) return;

    try {
      const payload = {
        amount: parseFloat(formData.amount),
        due_date: formData.due_date,
        description: formData.description,
        payment_terms: formData.payment_terms,
        delivery_proof_link: formData.delivery_proof_link,
        invoice_number: formData.invoice_number,
      };

      const updated = await InvoiceService.updateInvoice(invoice.id, payload);
      setInvoice(updated);
      setEditing(false);
      toast.success('Invoice updated');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update invoice');
    }
  };

  const handleTransition = async (action: 'submit' | 'confirm' | 'mark-paid') => {
    if (!invoice) return;

    try {
      if (action === "submit") setIsSubmitting(true);
      else if (action === "confirm") setIsConfirming(true);
      else if (action === "mark-paid") setIsMarkingPaid(true);

      const updated = await InvoiceService.transitionStatus(invoice.id, action);
      setInvoice(updated);
      toast.success(`Invoice ${action.replace('-', ' ')} successful`);
    } catch (err: any) {
      toast.error(err.message || `Failed to ${action} invoice`);
    } finally {
      if (action === "submit") setIsSubmitting(false);
      else if (action === "confirm") setIsConfirming(false);
      else if (action === "mark-paid") setIsMarkingPaid(false);
    }
  };

  const handleTokenize = async () => {
    try {
      setIsTokenizing(true);
      const response = await InvoiceService.tokenizeInvoice(invoice?.id!);
      if (!response) {
        toast.error("Failed To Tokenize The Invoice");
        return;
      }
      setInvoice(response);
      toast.success("Invoice Tokenized Successfully");
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsTokenizing(false);
    }
  };

  const handleMarkingFunded = async () => {
    try {
      setIsMarkingFunded(true);
      const response = await InvoiceService.markInvoiceFunded(invoice?.id!);
      if (!response) {
        toast.error("Failed To Mark Invoice as Funded");
        return;
      }
      setInvoice(response);
      toast.success("Invoice Financed Successfully");
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsMarkingFunded(false);
    }
  };

  if (loading) return <p className="text-center mt-8">Loading invoice...</p>;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
  if (!invoice) return <p className="text-center mt-8">Invoice not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">Invoice Details</h1>

      {!editing ? (
        <>
          <div className="grid gap-4 border rounded-md p-4 bg-white shadow">
            <Detail label="Invoice ID" value={invoice.id} />
            <Detail label="Supplier ID" value={invoice.supplier_id} />
            <Detail label="Buyer ID" value={invoice.buyer_id} />
            <Detail label="Financer ID" value={invoice.financier_id} />
            <Detail label="Amount" value={`${invoice.amount} ${invoice.currency}`} />
            <Detail label="Due Date" value={new Date(invoice.due_date).toLocaleDateString()} />
            <Detail label="Status" value={invoice?.status} />
            <Detail label="Invoice Number" value={invoice.invoice_number || '-'} />
            <Detail label="Payment Terms" value={invoice.payment_terms || '-'} />
            <Detail label="Delivery Proof Link" value={invoice.delivery_proof_link || '-'} />
            {invoice.description && <Detail label="Description" value={invoice.description} />}
            <Detail label="Created At" value={new Date(invoice.created_at).toLocaleString()} />
            <Detail label="Updated At" value={new Date(invoice.updated_at).toLocaleString()} />
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
            <Button disabled={isSubmitting} onClick={() => handleTransition('submit')}>Submit</Button>
            <Button disabled={isConfirming} onClick={() => handleTransition('confirm')}>Confirm</Button>
            <Button disabled={isMarkingPaid} onClick={() => handleTransition('mark-paid')}>Mark as Paid</Button>
            <Button disabled={isTokenizing} onClick={handleTokenize}>Tokenize</Button>
            <Button disabled={isMarkingFunded} onClick={handleMarkingFunded}>Mark Funded</Button>
          </div>
        </>
      ) : (
        <div className="space-y-4 bg-white border rounded-md p-4 shadow">
          <Input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="Amount"
          />
          <Input
            type="date"
            value={formData.due_date}
            onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
            placeholder="Due Date"
          />
          <Input
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description"
          />
          <Input
            value={formData.payment_terms}
            onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
            placeholder="Payment Terms"
          />
          <Input
            value={formData.delivery_proof_link}
            onChange={(e) => setFormData({ ...formData, delivery_proof_link: e.target.value })}
            placeholder="Delivery Proof Link"
          />
          <Input
            value={formData.invoice_number}
            onChange={(e) => setFormData({ ...formData, invoice_number: e.target.value })}
            placeholder="Invoice Number"
          />
          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </div>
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
