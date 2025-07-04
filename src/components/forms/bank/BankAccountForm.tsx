"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BankTransactionCreate } from "@/schemas/bank";
import { BankService } from "@/services/bank.service";
import { toast } from "react-hot-toast";

export function BankAccountForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BankTransactionCreate>({
    defaultValues: {
      user_id: userId,
      amount: 0,
      currency: "INR",
      bank_account_number: "",
      transaction_type: "deposit",
      reference_note: "",
    },
  });

  const onSubmit = async (data: BankTransactionCreate) => {
    try {
      setServerError(null);
      await BankService.createBankTransaction(data);
      toast.success("Bank transaction created successfully!");
      reset();
      router.push("/dashboard/wallets"); // Adjust if needed
    } catch (error: any) {
      console.error(error);
      setServerError("Failed to create bank transaction.");
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl">
      <h2 className="text-xl font-semibold">Add Bank Transaction</h2>

      {serverError && <div className="text-red-600">{serverError}</div>}

      <div>
        <label className="block font-medium mb-1">Bank Account Number</label>
        <input
          {...register("bank_account_number", { required: "Account number is required" })}
          className="input input-bordered w-full"
        />
        {errors.bank_account_number && (
          <p className="text-red-500 text-sm">{errors.bank_account_number.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Amount</label>
        <input
          type="number"
          step="0.01"
          {...register("amount", {
            required: "Amount is required",
            min: { value: 0.01, message: "Amount must be greater than 0" },
          })}
          className="input input-bordered w-full"
        />
        {errors.amount && (
          <p className="text-red-500 text-sm">{errors.amount.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Currency</label>
        <input
          {...register("currency", { required: "Currency is required" })}
          className="input input-bordered w-full"
        />
        {errors.currency && (
          <p className="text-red-500 text-sm">{errors.currency.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Transaction Type</label>
        <select
          {...register("transaction_type", { required: "Transaction type is required" })}
          className="select select-bordered w-full"
        >
          <option value="deposit">Deposit</option>
          <option value="withdrawal">Withdrawal</option>
        </select>
        {errors.transaction_type && (
          <p className="text-red-500 text-sm">{errors.transaction_type.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Reference Note (optional)</label>
        <input
          {...register("reference_note")}
          className="input input-bordered w-full"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit Transaction"}
      </button>
    </form>
  );
}

