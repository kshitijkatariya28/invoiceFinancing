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

  const [finance, setFinance] = useState<FinanceBidOut[]>([]);
  const [pools, setPools] = useState<TokenizedInvoicePoolOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFinanceData = async () => {
      if (!user?.id) return;

      try {
        const [financeRes, poolsRes] = await Promise.all([
        // const [bidsRes] = await Promise.all([
          FinanceService.listFinanceBids(),
          FinanceService.listTokenizedInvoicePools(),
          // FinanceService.listFinanceBids({ invoice_id: user.id }),
          // FinanceService.listTokenizedInvoicePools({ invoice_id: user.id }),
        ]);

        console.log("The response from list finances is", financeRes);
        console.log("The response from pools bids is", poolsRes);

        setFinance(financeRes);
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
        <h2 className="text-xl font-semibold mb-4">All Finances Available For Bids</h2>
        {/* <Link href={"/dashboard/finance/createFinance"}>
            <Button className="text-xl font-semibold mb-4">Create Finance Bid</Button>
        </Link> */}

        </div>
        {finance.length === 0 ? (
          <p className="text-gray-500">There are no finances yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {finance.map((finance) => (

                <div key={finance.id} className="border p-4 rounded-md shadow-sm">
               {/* <Link href={`/dashboard/finance/onChain/${finance.invoice_id}`}> */}

                  <h3 className="font-semibold mb-1">Invoice Id #{finance.invoice_id}</h3>
               {/* </Link>  */}

                  {/* <Link href={`/dashboard/finance/bid/${finance?.id}`}> */}
                  <h3 className="font-semibold mb-1">Finance Id #{finance.id}</h3>
                  {/* </Link> */}
                  <p className="text-sm text-gray-600">
                    <strong>Supplier:</strong> {finance?.supplier_name?.toString()} |{" "}
                    <strong>Buyeramount
: 
128128
created_at
: 
"2025-09-02T12:28:24.521627Z"
currency
: 
"INR"
invoice_id
: 
"ce8b03a3-1872-4a75-9c24-93b8e639316d"
key_id
: 
"rzp_test_RBWRbp93HBQ3Co"
order_id
: 
"order_RCjVvXgX0YAe18"
payment_id
: 
"cf6baf6a-a4ac-4287-b29a-901ea2040fa4"
payment_status
: 
"created"
payment_url
: 
null
qr_code
: 
null
[[Prototype]]
: 
Object:</strong> {finance?.buyer_name?.toString()} |{" "}
                    <strong>Amount:</strong> ₹{finance?.amount_offered?.toLocaleString()} |{" "}
                    <strong>Rate:</strong> {finance?.interest_rate}% |{" "}
                    <strong>Tenure:</strong> {finance?.tenure} days
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Status: {finance.status}</p>
                  {finance.status?.toLowerCase() === 'pending' && (
                    <Link href={`/dashboard/finance/bid/createBid/${finance?.id}`}>
                      <Button className="h-[1.9rem] w-[8rem] text-[12px] mt-3">
                        + Submit Finance Bid
                      </Button>
                    </Link>
                  )}

{/* {bid.status?.toLowerCase() === 'accepted' && ( */}
                {/* {bid.status?.toLowerCase() === 'pending' && (
                    <Link href={`/dashboard/finance/createPool/${bid.invoice_id}`}>
                      <Button className="h-[1.9rem] w-[8rem] text-[12px] mt-3">
                        + Create Pool
                      </Button>
                    </Link>
                  )} */}

                </div>

            ))}
          </div>
        )}
      </section>

      {/* {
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

              </div>
            ))}
          </div>
        )}
      </section>

      } */}
     
    </div>
  );
}
