// "use client";

// import { useForm } from "react-hook-form";
// import { FinanceBidCreate } from "@/schemas/finance";
// import { FinanceService } from "@/services/finance.service";
// import { useState } from "react";
// import { toast } from "react-hot-toast";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/Button";

// // interface Props {
// //   // invoiceId: string;
// //   financierId: string;
// // }

// // export function FinanceRequestForm({ invoiceId, financierId }: Props) {
// export function FinanceRequestForm() {
//   const router = useRouter();
//   const [serverError, setServerError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset,
//   } = useForm<FinanceBidCreate>({
//     defaultValues: {
//       invoice_id: "",
//       // financier_id: financierId,
//       amount_offered: 0,
//       interest_rate: 0,
//       tenure: 30,
//       notes: "",
//     },
//   });

//   const onSubmit = async (data: FinanceBidCreate) => {

//     console.log("The payload we are sending is", data)

//     try {
//       setServerError(null);

//       const payload = {

//       invoice_id: data.invoice_id,
//       // financier_id: financierId,
//       amount_offered: Number(data?.amount_offered),
//       interest_rate: Number(data?.interest_rate),
//       tenure: Number(data?.tenure),
//       notes: data?.notes,

//       }

//     console.log("The payload we are sending is", payload)


//       const response = await FinanceService.createFinanceBid(payload);
//       console.log("The response we are getting from creating finance bid is", response)
//       toast.success("Finance bid submitted successfully!");
//       reset();
//       router.push("/dashboard/finance"); // Adjust route if needed
//     } catch (error: any) {
//       console.error("Finance bid creation failed:", error);
//       const msg = error?.message || "Failed to submit finance bid.";
//       setServerError(msg);
//       toast.error(msg);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
//       <h2 className="text-xl font-semibold">Submit Finance Bid</h2>

//       {serverError && <div className="text-red-600">{serverError}</div>}

//       <div>
//         <label className="block font-medium mb-1">Bid Amount</label>
//         <input
//           type="number"
//           step="0.01"
//           {...register("amount_offered", {
//             required: "Bid amount is required",
//             min: { value: 1, message: "Must be greater than 0" },
//           })}
//           className="input input-bordered w-full"
//         />
//         {errors.amount_offered && (
//           <p className="text-red-500 text-sm">{errors.amount_offered.message}</p>
//         )}
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Invoice Id</label>
//         <input
//           type="text"

//           {...register("invoice_id", {
//             required: "invoice_id is required",
//           })}
//           className="input input-bordered w-full"
//         />
//         {errors.invoice_id && (
//           <p className="text-red-500 text-sm">{errors.invoice_id.message}</p>
//         )}
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Interest Rate (%)</label>
//         <input
//           type="number"
//           step="0.01"
//           {...register("interest_rate", {
//             required: "Interest rate is required",
//             min: { value: 0.01, message: "Must be greater than 0" },
//           })}
//           className="input input-bordered w-full"
//         />
//         {errors.interest_rate && (
//           <p className="text-red-500 text-sm">{errors.interest_rate.message}</p>
//         )}
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Tenor (Days)</label>
//         <input
//           type="number"
//           {...register("tenure", {
//             required: "Tenor is required",
//             min: { value: 1, message: "Must be at least 1 day" },
//           })}
//           className="input input-bordered w-full"
//         />
//         {errors.tenure && (
//           <p className="text-red-500 text-sm">{errors.tenure.message}</p>
//         )}
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Notes (optional)</label>
//         <textarea
//           {...register("notes")}
//           className="textarea textarea-bordered w-full"
//           rows={3}
//         />
//       </div>

//       <Button
//         type="submit"
//         disabled={isSubmitting}
//         className="btn btn-primary w-full"
//       >
//         {isSubmitting ? "Submitting..." : "Submit Bid"}
//       </Button>
//     </form>
//   );
// }



"use client";

import { useForm } from "react-hook-form";
import { FinanceBidCreate } from "@/schemas/finance";
import { FinanceService } from "@/services/finance.service";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

// export function FinanceRequestForm({ invoiceId, financierId }: Props) {
export function FinanceRequestForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FinanceBidCreate>({
    defaultValues: {
      invoice_id: "",
      amount_offered: 0,
      interest_rate: 0,
      tenure: 30,
      notes: "",
      advance_pct: 0,
      expected_return: 0,
      collateral_type: "",
      disbursement_mode: "",
      vault_wallet: "",
      status: "Pending",
      bid_type: "Manual",
      bid_expiry: new Date().toISOString(),
    },
  });

  const onSubmit = async (data: FinanceBidCreate) => {
    console.log("The payload we are sending is", data);

    try {
      setServerError(null);

      const payload = {
        invoice_id: data.invoice_id,
        amount_offered: Number(data?.amount_offered),
        interest_rate: Number(data?.interest_rate),
        tenure: Number(data?.tenure),
        notes: data?.notes,
        advance_pct: Number(data?.advance_pct),
        expected_return: Number(data?.expected_return),
        collateral_type: data?.collateral_type,
        disbursement_mode: data?.disbursement_mode,
        vault_wallet: data?.vault_wallet,
        status: data?.status,
        bid_type: data?.bid_type,
        bid_expiry: data?.bid_expiry,
      };

      console.log("The payload we are sending is", payload);

      const response = await FinanceService.createFinanceBid(payload);
      console.log("The response we are getting from creating finance bid is", response);
      toast.success("Finance bid submitted successfully!");
      reset();
      router.push("/dashboard/finance");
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
          {...register("amount_offered", {
            required: "Bid amount is required",
            min: { value: 1, message: "Must be greater than 0" },
          })}
          className="input input-bordered w-full"
        />
        {errors.amount_offered && (
          <p className="text-red-500 text-sm">{errors.amount_offered.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Invoice Id</label>
        <input
          type="text"
          {...register("invoice_id", {
            required: "invoice_id is required",
          })}
          className="input input-bordered w-full"
        />
        {errors.invoice_id && (
          <p className="text-red-500 text-sm">{errors.invoice_id.message}</p>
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
          {...register("tenure", {
            required: "Tenor is required",
            min: { value: 1, message: "Must be at least 1 day" },
          })}
          className="input input-bordered w-full"
        />
        {errors.tenure && (
          <p className="text-red-500 text-sm">{errors.tenure.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Advance Percentage</label>
        <input
          type="number"
          {...register("advance_pct", { required: "Advance percentage is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Expected Return</label>
        <input
          type="number"
          {...register("expected_return", { required: "Expected return is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Collateral Type</label>
        <input
          type="text"
          {...register("collateral_type", { required: "Collateral type is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Disbursement Mode</label>
        <input
          type="text"
          {...register("disbursement_mode", { required: "Disbursement mode is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Vault Wallet</label>
        <input
          type="text"
          {...register("vault_wallet", { required: "Vault wallet is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Bid Expiry</label>
        <input
          type="date"
          {...register("bid_expiry", { required: "Bid expiry is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Status</label>
        <input
          type="text"
          {...register("status", { required: "Status is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Bid Type</label>
        <input
          type="text"
          {...register("bid_type", { required: "Bid type is required" })}
          className="input input-bordered w-full"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Notes (optional)</label>
        <textarea
          {...register("notes")}
          className="textarea textarea-bordered w-full"
          rows={3}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit Bid"}
      </Button>
    </form>
  );
}
