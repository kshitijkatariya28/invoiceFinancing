'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import { AcceptBid, FinanceBidBasic } from '@/schemas/finance';
import { Button } from '@/components/ui/Button';

import { useAuth } from '@/hooks/useAuth';

import { useRouter } from 'next/navigation';

export default function BidsByFinancePage() {
  const { financeId } = useParams();
  const router = useRouter();
  const {user} = useAuth();
  const [bids, setBids] = useState<FinanceBidBasic[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBidAccepting, setIsBidAccepting] = useState<boolean>(false);

  useEffect(() => {
    const fetchBids = async () => {
      try {
        const data = await FinanceService.getBidsByFinanceId(financeId as string);

        console.log("The data we are getting from bids by finance is", data);
        setBids(data);
      } catch (error: any) {
        console.error(error);
        toast.error(error.message || 'Failed to fetch bids');
      } finally {
        setLoading(false);
      }
    };

    if (financeId) {
      fetchBids();
    }
  }, [financeId]);

  const handleBidSubmit = async (bid: AcceptBid): Promise<void> => {

    setIsBidAccepting(true);

    try {

      const body = {

        finance_id: bid?.finance_id,
        amount: bid?.amount,
        supplier_id: user?.id,
        financier_id: bid?.financier_id


      }

      const response = await FinanceService.acceptBid(body);

      console.log("The response we are getting from accepting bid is", response);

      if(!response){

        toast.error("Failed to Claim The Bid");
        return;

      }

      toast.success("Bid has been accepted successfully")

      setTimeout(() => {

          router.push("/dashboard/invoices")

      }, 1000)

    } catch (error: any) {

      console.error(error);
      toast.error(error.message || 'Failed to accept bid');

    } finally {
      setLoading(false);
      setIsBidAccepting(false);
    }

  }

  if (loading) return <div className="mt-10 text-center"><Loader /></div>;
  if (bids.length === 0) return <p className="p-6 text-center">No bids found for this finance record.</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Bids for Finance #{financeId}</h1>

      {bids.map((bid) => (
        <div
          key={bid.id}
          className="border border-gray-200 bg-white p-4 rounded shadow-sm"
        >
          <div className="text-sm space-y-2">
            <div>
              <span className="text-gray-500 text-xs">Bid ID</span>
              <div className="font-medium">{bid.id}</div>
            </div>
            <div>
              <span className="text-gray-500 text-xs">Financier</span>
              <div className="font-medium">{bid.financier_name}</div>
            </div>
            <div>
              <span className="text-gray-500 text-xs">Amount</span>
              <div className="font-medium">{bid.amount}</div>
            </div>
            <div>
              <span className="text-gray-500 text-xs">Description</span>
              <div className="font-medium">{bid.description}</div>
            </div>
            <div>

              <Button disabled={isBidAccepting} onClick={() => handleBidSubmit(bid)} size={"sm"} variant={"default"}>{isBidAccepting ? "Accepting Bid" : "Accept Bid"}</Button>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
