"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Loader } from "@/components/ui/Loader";
import { FinanceBidOut, TokenizedInvoicePoolOut } from "@/schemas/finance";
import { FinanceService } from "@/services/finance.service";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";

export default function FinanceDashboardPage() {
  const { user, loading: authLoading, error: authError } = useAuth();

  const [bids, setBids] = useState<FinanceBidOut[]>([]);
  const [pools, setPools] = useState<TokenizedInvoicePoolOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFinanceData = async () => {
      if (!user?.id) return;

      try {
        const [bidsRes, poolsRes] = await Promise.all([
        // const [bidsRes] = await Promise.all([
          FinanceService.listFinanceBids(),
          FinanceService.listTokenizedInvoicePools(),
          // FinanceService.listFinanceBids({ invoice_id: user.id }),
          // FinanceService.listTokenizedInvoicePools({ invoice_id: user.id }),
        ]);

        console.log("The response from list bids is", bidsRes);
        console.log("The response from pools bids is", poolsRes);

        setBids(bidsRes);
        setPools(poolsRes);

        console.log("The user is", user);
      } catch (err: any) {
        console.error("Failed to load finance data:", err);
        setLoadError("Failed to load finance dashboard.");
        toast.error("Error loading finance dashboard");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading && user?.id) {
      fetchFinanceData();
    }
  }, [authLoading, user]);

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (authError || loadError) {
    return (
      <div className="p-6 text-red-600 text-center">
        {loadError || "Authentication error. Please log in again."}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Finance Dashboard</h1>
      </div>

      <section className="mb-8">
        <div className="flex justify-between">
        <h2 className="text-xl font-semibold mb-4">Your Finance Bids</h2>
        <Link href={"/dashboard/finance/createFinance"}>
            <Button className="text-xl font-semibold mb-4">Create Finance Bid</Button>
        </Link>

        </div>
        {bids.length === 0 ? (
          <p className="text-gray-500">You have not submitted any bids yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bids.map((bid) => (

                <div key={bid.id} className="border p-4 rounded-md shadow-sm">
               <Link href={`/dashboard/finance/onChain/${bid.invoice_id}`}>

                  <h3 className="font-semibold mb-1">Invoice #{bid.invoice_id}</h3>
               </Link> 

                  <Link href={`/dashboard/finance/bid/${bid?.id}`}><h3 className="font-semibold mb-1">Bid #{bid.id}</h3></Link>
                  <p className="text-sm text-gray-600">
                    <strong>Amount:</strong> ₹{bid?.amount_offered?.toLocaleString()} |{" "}
                    <strong>Rate:</strong> {bid?.interest_rate}% |{" "}
                    <strong>Tenor:</strong> {bid?.tenure} days
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Status: {bid.status}</p>
                  {bid.status?.toLowerCase() === 'pending' && (
                    <Link href={`/dashboard/finance/createFinance/${bid.invoice_id}`}>
                      <Button className="h-[1.9rem] w-[8rem] text-[12px] mt-3">
                        + Submit Finance Bid
                      </Button>
                    </Link>
                  )}

{/* {bid.status?.toLowerCase() === 'accepted' && ( */}
                {bid.status?.toLowerCase() === 'pending' && (
                    <Link href={`/dashboard/finance/createPool/${bid.invoice_id}`}>
                      <Button className="h-[1.9rem] w-[8rem] text-[12px] mt-3">
                        + Create Pool
                      </Button>
                    </Link>
                  )}

                </div>

            ))}
          </div>
        )}
      </section>

      {
      pools?.length > 0 

      &&
       <section>
        <h2 className="text-xl font-semibold mb-4">Your Tokenized Pools</h2>
        {pools.length === 0 ? (
          <p className="text-gray-500">No tokenized invoice pools created yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pools.map((pool) => (
              <div key={pool.id} className="border p-4 rounded-md shadow-sm">
                  <h3 className="font-semibold mb-1">Invoice #{pool.invoice_id}</h3>
                <Link href={`/dashboard/finance/pool/${pool?.id}`}><h3 className="font-semibold mb-1">Pool #{pool.id}</h3></Link>
                <p className="text-sm text-gray-600">
                  <strong>Total Tokens:</strong> {pool.total_tokens} @ ₹{pool.price} <br />
                  <strong>Status:</strong> {pool.status}
                </p>
                {/* <p className="text-xs text-gray-400 mt-1">
                  Expires on: {new Date(pool.expiry_date).toLocaleDateString()}
                </p> */}
              </div>
            ))}
          </div>
        )}
      </section>

      }
     
    </div>
  );
}
