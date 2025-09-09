'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { InvoiceFinance } from '@/schemas/finance';
import Link from 'next/link';

export default function InvoiceFinancesPage() {
  // const { invoiceId } = useParams();
  const params = useParams();

  const invoiceId = params!.invoiceId;

  const [finances, setFinances] = useState<InvoiceFinance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFinanceDetails = async (): Promise<void> => {
      try {
        const finance = await FinanceService.getFinancesByInvoiceId(invoiceId as string);
        console.log("The finance we are getting are", finance);
        setFinances(finance);
      } catch (error) {
        console.error(error);
        toast.error('Failed to load finance');
      } finally {
        setLoading(false);
      }
    };

    fetchFinanceDetails();
  }, [invoiceId]);

  if (loading) return <div className="mt-10 text-center"><Loader /></div>;
  if (finances.length === 0) return <p className="p-6 text-center">No Finance found for this invoice.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Finance for Invoice #{invoiceId}</h1>

      {finances?.map((finance) => (
        <div
          key={finance.id}
          className="border border-gray-200 rounded p-4 shadow-sm bg-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-sm">
            <Field label="Advance %" value={finance.advance_pct} />
            <Field label="Interest Rate" value={finance.interest_rate} />
            <Field label="Tenure" value={`${finance.tenure} days`} />
            <Field label="Collateral Type" value={finance.collateral_type} />
            {/* <Field label="Amount Offered" value={finance.amount_offered?.slice(0, finance?.amount_offered?.indexOf(".") + 3)} /> */}
            <Field label="Amount Offered" value={`${finance.amount_offered} ${finance?.invoice_currency ?? ""}`}/>
            {/* <Field label="Expected Return" value={finance.expected_return?.slice(0, finance?.expected_return?.indexOf(".") + 3)} /> */}
            <Field label="Expected Return" value={`${finance.expected_return} ${finance?.invoice_currency ?? ""}`} />
            <Field label="Disbursement Mode" value={finance.disbursement_mode} />
            <Field label="Vault Wallet" value={`${finance.vault_wallet?.slice(0, 7)}...${finance.vault_wallet?.slice(37)}`} />
            <Field label="Status" value={finance.status} />
            <Field label="Bid Type" value={finance.bid_type} />
            <Field label="Bid Expiry" value={new Date(finance.bid_expiry).toLocaleDateString()} />
            <Field label="Financier" value={finance?.financier_name ?? finance.financier_id} />
            <Field label="Submitted At" value={new Date(finance.submitted_at).toLocaleString()} />
            {finance?.accepted_at && <Field label="Accepted At" value={new Date(finance.accepted_at).toLocaleString()} />}
            {finance?.rejected_at && <Field label="Rejected At" value={new Date(finance.rejected_at).toLocaleString()} />}
            {finance?.notes && <Field label="Notes" value={finance.notes} />}
            {finance?.tx_hash && <Field label="TX Hash" value={finance.tx_hash} />}
          </div>
        {

          finance?.status?.toLowerCase() === "pending"

          &&

            <div className="mt-4 text-right">
            <Link href={`/dashboard/invoices/${invoiceId}/invoiceFinance/getAllFinances/getAllBids/${finance?.id}`}>
              <Button size="sm" variant="default">All Bids</Button>
            </Link>
          </div>

        }
        
        </div>
      ))}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-gray-500 text-xs">{label}</span>
      <span className="font-medium">{value || '—'}</span>
    </div>
  );
}
