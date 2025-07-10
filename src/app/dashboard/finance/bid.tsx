"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { FinanceBidOut } from "@/schemas/finance";
import { FinanceService } from "@/services/finance.service";
import { Loader } from "@/components/ui/Loader";
import { toast } from "react-hot-toast";

export default function BidListPage() {
  const { user, loading: authLoading, error: authError } = useAuth();
  const [bids, setBids] = useState<FinanceBidOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBids = async () => {
      if (!user?.id) return;

      try {
        const data = await FinanceService.listFinanceBids({ financier_id: user.id });
        setBids(data);
      } catch (err: any) {
        console.error("Failed to fetch finance bids:", err);
        toast.error("Error loading bids");
        setError("Failed to load bids. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading && user?.id) {
      fetchBids();
    }
  }, [user, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (authError || error) {
    return (
      <div className="p-6 text-red-600 text-center">
        {error || "Unable to load bids. Please try again later."}
      </div>
    );
  }

  if (bids.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        You haven&apos;t submitted any bids yet.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Finance Bids</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {bids.map((bid) => (
          <div
            key={bid.id}
            className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold mb-1">Bid for Invoice #{bid.invoice_id}</h2>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Status:</strong> {bid.status}
            </p>
            <p className="text-sm">
              <strong>Bid Amount:</strong> ₹{bid.amount_offered.toLocaleString()}
            </p>
            <p className="text-sm">
              <strong>Interest Rate:</strong> {bid.interest_rate}%
            </p>
            <p className="text-sm">
              <strong>Tenor:</strong> {bid.tenor_days} days
            </p>
            {bid.comments && (
              <p className="text-sm mt-1">
                <strong>Comments:</strong> {bid.comments}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              Submitted on {new Date(bid.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

