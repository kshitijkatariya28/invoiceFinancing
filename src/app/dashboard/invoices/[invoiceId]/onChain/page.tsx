'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { InvoiceService } from '@/services/invoice.service';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function InvoiceOnchainPage() {
    // const { invoiceId } = useParams();
    const params = useParams();

    const invoiceId = params!.invoiceId;

    const [loading, setLoading] = useState(false);
    const {user} = useAuth();

    // Inputs for createOnChain
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState("");
    const [supplier, setSupplier] = useState('');
    const [buyer, setBuyer] = useState('');

    const [tab, setTab] = useState<number>(0);

    // Input for payOnChain
    const [payAmount, setPayAmount] = useState('');

    const doAction = async (action: () => Promise<{ tx_hash: string }>, label: string) => {
        setLoading(true);
        try {
            const res = await action();

            if(res){

                console.log("the response we are getting is", res);
                toast.success(`${label} Successful`);

            }

        } catch (err: any) {
            toast.error(err.message || `Failed to perform ${label}`);
        } finally {
            setLoading(false);
        }
    };

    if (!invoiceId || typeof invoiceId !== 'string') {
        return <p className="p-6">Invoice ID missing or invalid.</p>;
    }


    return (
        <div className="max-w-2xl mx-auto p-6 space-y-8">
                <h1 className="text-2xl font-bold">On‑Chain Actions for Invoice <br />
            <Link href={`/dashboard/invoices/${invoiceId}/onChain/${invoiceId}`}>
            #{invoiceId}
            </Link>
            </h1>

            <div className='flex items-center justify-center flex-row gap-5'>

                <h1 onClick={() => setTab(0)} className='cursor-pointer'>Create OnChain</h1>
                {

                    user?.role?.toLocaleLowerCase() === "buyer" 
                    &&
                    <h1 onClick={() => setTab(1)} className='cursor-pointer'>Pay OnChain</h1>

                }
                {

                    user?.role?.toLocaleLowerCase() === "buyer" 
                    &&

                    <h1 onClick={() => setTab(2)} className='cursor-pointer'>Approve OnChain</h1>

                }
                {

                    user?.role?.toLocaleLowerCase() === "supplier" 
                    &&

                    <h1 onClick={() => setTab(3)} className='cursor-pointer'>Claim OnChain</h1>

                }

                {

                    user?.role?.toLocaleLowerCase() === "admin" 
                    &&

                <h1 onClick={() => setTab(4)} className='cursor-pointer'>Emergency Withdraw</h1>
                }

            </div>

            {/* CREATE ONCHAIN */}

            {

                tab === 0
                &&
                <div className="border p-4 rounded space-y-4">
                    <h2 className="text-lg font-semibold">Create On‑Chain Invoice</h2>
                    <div>
                        <label className="block mb-1">Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="form-input w-full"
                        />
                    </div>
                    {/* <div>
                        <label className="block mb-1">Due Date (Unix timestamp)</label>
                        <input
                            type="number"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value.trim())}
                            className="form-input w-full"
                        />
                    </div> */}

                    <div>
  <label className="block mb-1">Due Date</label>
  <input
    type="datetime-local"
    onChange={(e) => {
      const input = e.target.value; // e.g., "2024-07-17T08:30"
      const timestamp = Math.floor(new Date(input).getTime() / 1000); // Convert to Unix timestamp
      setDueDate(timestamp?.toString()); // Save timestamp in state
    }}
    className="form-input w-full"
  />
</div>
                    <div>
                        <label className="block mb-1">Supplier Address</label>
                        <input
                            type="text"
                            value={supplier}
                            onChange={(e) => setSupplier(e.target.value.trim())}
                            className="form-input w-full"
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Buyer Address</label>
                        <input
                            type="text"
                            value={buyer}
                            onChange={(e) => setBuyer(e.target.value.trim())}
                            className="form-input w-full"
                        />
                    </div>
                    <Button
                        disabled={loading}
                        onClick={() =>
                            doAction(
                                () =>
                                    InvoiceService.createOnChain(
                                        invoiceId?.trim(),
                                        Number(amount),
                                        Number(dueDate),
                                        supplier,
                                        buyer
                                    ),
                                'Create On‑Chain Invoice'
                            )
                        }
                    >
                        Submit Create Transaction
                    </Button>
                </div>

            }

            {

                tab === 1
                &&
                <div className="border p-4 rounded space-y-4">
                    <h2 className="text-lg font-semibold">Pay On‑Chain Invoice</h2>
                    <div>
                        <label className="block mb-1">Payment Amount</label>
                        <input
                            type="number"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            className="form-input w-full"
                        />
                    </div>
                    <Button
                        disabled={loading}
                        onClick={() =>
                            doAction(() => InvoiceService.payOnChain(invoiceId, Number(payAmount)), 'Pay On‑Chain')
                        }
                    >
                        Submit Payment Transaction
                    </Button>
                </div>

            }

            {

                tab === 2
                &&
                <div className="border p-4 rounded">
                    <h2 className="text-lg font-semibold mb-2">Approve On‑Chain</h2>
                    <Button
                        disabled={loading}
                        onClick={() => doAction(() => InvoiceService.approveOnChain(invoiceId), 'Approve On‑Chain')}
                    >
                        Submit Approve Transaction
                    </Button>
                </div>


            }
            {

                tab === 3
                &&
                <div className="border p-4 rounded">
                    <h2 className="text-lg font-semibold mb-2">Claim On‑Chain</h2>
                    <Button
                        disabled={loading}
                        onClick={() => doAction(() => InvoiceService.claimOnChain(invoiceId), 'Claim On‑Chain')}
                    >
                        Submit Claim Transaction
                    </Button>
                </div>

            }
            {

                tab === 4
                &&
                <div className="">
                    <h2 className="text-lg font-semibold text-black mb-2">Emergency Withdraw</h2>
                    <Button
                        variant="default"
                        disabled={loading}
                        onClick={() => doAction(() => InvoiceService.emergencyWithdraw(), 'Emergency Withdraw')}
                    >
                        Emergency Withdraw
                    </Button>
                </div>

            }


        </div>
    );
}
