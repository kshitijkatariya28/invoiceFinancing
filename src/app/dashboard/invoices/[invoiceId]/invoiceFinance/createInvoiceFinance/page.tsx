"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { FinanceRequestForm } from "@/components/forms/finance/FinanceRequestForm";
import { useAuth } from "@/hooks/useAuth";
import { Loader } from "@/components/ui/Loader";
import { toast } from "react-hot-toast";


export default function FinanceRequestPage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading: authLoading, error: authError } = useAuth();
  const [invoiceId, setInvoiceId] = useState<string | null>(null);
  const [clientReady, setClientReady] = useState(false);

  // useEffect(() => {
  //   const idFromQuery = params.financeId as string;

  //   console.log("Id from Query is", idFromQuery)

  //   if (idFromQuery) {
  //     setInvoiceId(idFromQuery);
  //   } else {
  //     toast.error("Missing invoice ID in URL");
  //   }
  //   setClientReady(true);
  // }, []);

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader />
      </div>
    );
  }

  if (authError || !user?.id) {
    return (
      <div className="p-6 text-red-600 text-center">
        Authentication failed. Please log in again.
        <button
          onClick={() => router.push("/auth/login")}
          className="btn btn-secondary mt-4"
        >
          Go to Login
        </button>
      </div>
    );
  }

  // if (!invoiceId) {
  //   return (
  //     <div className="p-6 text-center text-gray-500">
  //       Invalid or missing invoice. Please access via a valid invoice request link.
  //     </div>
  //   );
  // }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* <h1 className="text-2xl font-bold mb-4">Submit Finance Bid</h1> */}
      {/* <FinanceRequestForm invoiceId={invoiceId} financierId={user.id} /> */}
      <FinanceRequestForm />
    </div>
  );
}
