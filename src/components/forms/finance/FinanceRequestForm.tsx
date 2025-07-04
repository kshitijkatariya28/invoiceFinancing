"use client";

import { useForm } from "react-hook-form";
import { FinanceBidCreate } from "@/schemas/finance";
import { FinanceService } from "@/services/finance.service";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Props {
  invoiceId: string;
  financierId: string;
}

export function FinanceRequestForm({ invoiceId, financierId }: Props) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FinanceBidCreate>({
    defaultValues: {
      invoice_id: invoiceId,
      financier_id: financierId,
      bid_amount: 0,
      interest_rate: 0,
      tenor_days: 30,
      comments: "",
    },
  });

  const onSubmit = async (data: FinanceBidCreate) => {
    try {
      setServerError(null);
      await FinanceService.createFinanceBid(data);
      toast.success("Finance bid submitted successfully!");
      reset();
      router.push("/dashboard/finance"); // Adjust route if needed
    } catch (error: any) {
      console.error("Finance bid creation failed:", error);
      const msg = error?.message || "Failed to submit finance bid.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-semibold">Submit Finance Bid</h2>

      {serverError && <div className="text-red-600">{serverError}</div>}

      <div>
        <label className="block font-medium mb-1">Bid Amount</label>
        <input
          type="number"
          step="0.01"
          {...register("bid_amount", {
            required: "Bid amount is required",
            min: { value: 1, message: "Must be greater than 0" },
          })}
          className="input input-bordered w-full"
        />
        {errors.bid_amount && (
          <p className="text-red-500 text-sm">{errors.bid_amount.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Interest Rate (%)</label>
        <input
          type="number"
          step="0.01"
          {...register("interest_rate", {
            required: "Interest rate is required",
            min: { value: 0.01, message: "Must be greater than 0" },
          })}
          className="input input-bordered w-full"
        />
        {errors.interest_rate && (
          <p className="text-red-500 text-sm">{errors.interest_rate.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Tenor (Days)</label>
        <input
          type="number"
          {...register("tenor_days", {
            required: "Tenor is required",
            min: { value: 1, message: "Must be at least 1 day" },
          })}
          className="input input-bordered w-full"
        />
        {errors.tenor_days && (
          <p className="text-red-500 text-sm">{errors.tenor_days.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Comments (optional)</label>
        <textarea
          {...register("comments")}
          className="textarea textarea-bordered w-full"
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit Bid"}
      </button>
    </form>
  );
}

