"use client"

import { BankAccountForm } from "@/components/forms/bank/BankAccountForm";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";

export default function AddBankTransactionPage() {
  const { user, loading, error } = useAuth(); // Custom auth hook
  const [clientReady, setClientReady] = useState(false);

  useEffect(() => {
    // Prevent hydration mismatch
    setClientReady(true);
  }, []);

  if (!clientReady || loading) {
    return <div className="p-6">Loading user data...</div>;
  }

  if (error || !user?.id) {
    return (
      <div className="p-6 text-red-600">
        Unable to load user information. Please log in again.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Bank Transaction</h1>
      <BankAccountForm userId={user.id} />
    </div>
  );
}
