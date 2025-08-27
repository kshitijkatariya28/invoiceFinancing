// 'use client';

// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { InvoiceService } from '@/services/invoice.service';
// import { InvoiceOut } from '@/schemas/invoice';
// import { toast } from 'react-hot-toast';
// import { useAuth } from '@/hooks/useAuth';

// export default function Page() {
//   const [invoices, setInvoices] = useState<InvoiceOut[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const {user} = useAuth();

//   useEffect(() => {
//     const fetchInvoices = async () => {
//       try {

//         setLoading(true);
//         const data = await InvoiceService.listInvoices();

//         if(data){

//           console.log("The data we are getting from list invoices is", data);

//           console.log("the user role is", user?.role?.toLowerCase())
//           setInvoices(data);

//         }else{

//           toast.error("Failed To Load Invoices");
//           return;

//         }
//       } catch (err: any) {

//         console.log("The error we are getting from list invoices is", err);

//         const msg = err?.message || 'Failed to load invoices';
//         setError(msg);
//         toast.error(msg);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchInvoices();
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-6">
//       <div className="flex justify-between items-center mb-4">
//         <h1 className="text-2xl font-semibold">Invoices</h1>

//         {

//           (user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin")

//           &&

//           (<Link href="/dashboard/invoices/createInvoice" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
//           <span className='text-white font-semibold'>
//             + New Invoice
//           </span>
//         </Link>)

//         }
//       </div>

//       {loading && <p>Loading invoices...</p>}
//       {error && <p className="text-red-600">{error}</p>}
//       {!loading && !error && invoices.length === 0 && (
//         <p className="text-gray-500">No invoices found.</p>
//       )}

//       {!loading && !error && invoices.length > 0 && (
//         <div className="overflow-x-auto border rounded shadow-sm">
//           <table className="min-w-full text-sm text-left table-auto">
//             <thead className="bg-gray-100 text-gray-700">
//               <tr>
//                 <th className="px-4 py-2">ID</th>
//                 <th className="px-4 py-2">Amount</th>
//                 <th className="px-4 py-2">Currency</th>
//                 <th className="px-4 py-2">Due Date</th>
//                 <th className="px-4 py-2">Buyer</th>
//                 <th className="px-4 py-2">Invoice-No.</th>
//                 <th className="px-4 py-2">Status</th>
//                 <th className="px-4 py-2">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {invoices?.map((invoice) => (
//                 <tr key={invoice.id} className="border-t hover:bg-gray-50">
//                   {/* <td className="px-4 py-2">{invoice.id.slice(0, 6)}...</td> */}
//                   <td className="px-4 py-2">{invoice.id}</td>
//                   <td className="px-4 py-2">{invoice.amount}</td>
//                   <td className="px-4 py-2">{invoice.currency}</td>
//                   <td className="px-4 py-2">{new Date(invoice.due_date).toLocaleDateString()}</td>
//                   <td className="px-4 py-2">{invoice.buyer_name}</td>
//                   <td className="px-4 py-2">{invoice.invoice_number}</td>
//                   <td className="px-4 py-2">{invoice.status}</td>
//                   <td className="px-4 py-2">
//                     <Link
//                       href={`/dashboard/invoices/${invoice.id}`}
//                       className="text-blue-600 hover:underline"
//                     >
//                       View
//                     </Link>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }





'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { InvoiceService } from '@/services/invoice.service';
import { InvoiceOut } from '@/schemas/invoice';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/Input';

export default function Page() {
  const [invoices, setInvoices] = useState<InvoiceOut[]>([]);
  const [filteredInvoices, setFilteredInvoices] = useState<InvoiceOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { user } = useAuth();

  // filter states
  const [idFilter, setIdFilter] = useState('');
  const [amountFilter, setAmountFilter] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<string | null>(null);
  const [dueDateFilter, setDueDateFilter] = useState('');
  const [buyerFilter, setBuyerFilter] = useState<string | null>(null);
  const [invoiceNoFilter, setInvoiceNoFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        const data = await InvoiceService.listInvoices();

        console.log("All Invoices are", data)

        if (data) {
          setInvoices(data);
          setFilteredInvoices(data);
        } else {
          toast.error('Failed To Load Invoices');
          return;
        }
      } catch (err: any) {
        const msg = err?.message || 'Failed to load invoices';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  // filtering logic
  useEffect(() => {
    let result = [...invoices];

    if (idFilter.trim()) {
      result = result.filter((inv) => inv.id.includes(idFilter.trim()));
    }
    if (amountFilter.trim()) {
      result = result.filter((inv) => inv.amount.toString() === amountFilter.trim());
    }
    if (currencyFilter) {
      result = result.filter((inv) => inv.currency === currencyFilter);
    }
    if (dueDateFilter.trim()) {
      result = result.filter(
        (inv) =>
          new Date(inv.due_date).toLocaleDateString() ===
          new Date(dueDateFilter).toLocaleDateString()
      );
    }
    if (buyerFilter) {
      result = result.filter((inv) => inv.buyer_name === buyerFilter);
    }
    if (invoiceNoFilter.trim()) {
      result = result.filter((inv) => inv.invoice_number.includes(invoiceNoFilter.trim()));
    }
    if (statusFilter) {
      result = result.filter((inv) => inv.status === statusFilter);
    }

    setFilteredInvoices(result);
  }, [
    idFilter,
    amountFilter,
    currencyFilter,
    dueDateFilter,
    buyerFilter,
    invoiceNoFilter,
    statusFilter,
    invoices,
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Invoices</h1>
        {(user?.role?.toLowerCase() === 'supplier' ||
          user?.role?.toLowerCase() === 'admin') && (
            <Link
              href="/dashboard/invoices/createInvoice"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              <span className="text-white font-semibold">+ New Invoice</span>
            </Link>
          )}
      </div>

      {/* Filters Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">ID</label>
          <Input
            value={idFilter}
            onChange={(e) => setIdFilter(e.target.value)}
            placeholder="Filter by ID"
          />
        </div>
        {/* <div>
          <label className="block text-sm font-medium mb-1">Amount</label>
          <Input
            value={amountFilter}
            onChange={(e) => setAmountFilter(e.target.value)}
            placeholder="Exact Amount"
          />
        </div> */}
        <FilterCombobox
          label="Currency"
          options={[...new Set(invoices.map((inv) => inv.currency))]}
          value={currencyFilter}
          onChange={setCurrencyFilter}
          
        />
        <div>
          <label className="block text-sm font-medium mb-1">Due Date</label>
          <Input
            type="date"
            value={dueDateFilter}
            onChange={(e) => setDueDateFilter(e.target.value)}
          />
        </div>
        <FilterCombobox
          label="Buyer"
          options={[...new Set(invoices.map((inv) => inv.buyer_name))]}
          value={buyerFilter}
          onChange={setBuyerFilter}
        />
        <div>
          <label className="block text-sm font-medium mb-1">Invoice No.</label>
          <Input
            value={invoiceNoFilter}
            onChange={(e) => setInvoiceNoFilter(e.target.value)}
            placeholder="Filter by Invoice No."
          />
        </div>
        <FilterCombobox
          label="Status"
          options={[...new Set(invoices.map((inv) => inv.status))]}
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {loading && <p>Loading invoices...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && filteredInvoices.length === 0 && (
        <p className="text-gray-500">No invoices found.</p>
      )}

      {!loading && !error && filteredInvoices.length > 0 && (
        <div className="overflow-x-auto border rounded shadow-sm">
          <table className="min-w-full text-sm text-left table-auto">

            
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Currency</th>
                <th className="px-4 py-2">Due Date</th>
                <th className="px-4 py-2">Buyer</th>
                <th className="px-4 py-2">Invoice-No.</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>


            {/* <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">
                  <Input
                    value={idFilter}
                    onChange={(e) => setIdFilter(e.target.value)}
                    placeholder="ID"
                    className="w-full text-xs"
                  />
                </th>
                <th className="px-4 py-2">
                  <Input
                    value={amountFilter}
                    onChange={(e) => setAmountFilter(e.target.value)}
                    placeholder="Amount"
                    className="w-full text-xs"
                  />
                </th>
                <th className="px-4 py-2">
                  <FilterCombobox
                    label=""
                    options={[...new Set(invoices.map((inv) => inv.currency))]}
                    value={currencyFilter}
                    onChange={setCurrencyFilter}
                  />
                </th>
                <th className="px-4 py-2">
                  <Input
                    type="date"
                    value={dueDateFilter}
                    onChange={(e) => setDueDateFilter(e.target.value)}
                    className="w-full text-xs"
                  />
                </th>
                <th className="px-4 py-2">
                  <FilterCombobox
                    label=""
                    options={[...new Set(invoices.map((inv) => inv.buyer_name))]}
                    value={buyerFilter}
                    onChange={setBuyerFilter}
                  />
                </th>
                <th className="px-4 py-2">
                  <Input
                    value={invoiceNoFilter}
                    onChange={(e) => setInvoiceNoFilter(e.target.value)}
                    placeholder="Invoice No."
                    className="w-full text-xs"
                  />
                </th>
                <th className="px-4 py-2">
                  <FilterCombobox
                    label=""
                    options={[...new Set(invoices.map((inv) => inv.status))]}
                    value={statusFilter}
                    onChange={setStatusFilter}
                  />
                </th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead> */}

            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{invoice.id}</td>
                  <td className="px-4 py-2">{invoice.amount}</td>
                  <td className="px-4 py-2">{invoice.currency}</td>
                  <td className="px-4 py-2">
                    {new Date(invoice.due_date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">{invoice.buyer_name}</td>
                  <td className="px-4 py-2">{invoice.invoice_number}</td>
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

/* -------- Reusable Filter Combobox Component -------- */
function FilterCombobox({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: (string | undefined)[];
  value: string | null;
  onChange: (val: string | null) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            className={cn(
              'w-40 flex justify-between items-center border px-3 py-2 rounded text-sm',
              'bg-white hover:bg-gray-50'
            )}
          >
            {value || `Select ${label}`}
            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-40 p-0">
          <Command>
            <CommandInput placeholder={`Search ${label}...`} />
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map(
                (opt, i) =>
                  opt && (
                    <CommandItem
                      key={i}
                      value={opt}
                      onSelect={() => {
                        onChange(opt === value ? null : opt);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          'mr-2 h-4 w-4',
                          value === opt ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                      {opt}
                    </CommandItem>
                  )
              )}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}


