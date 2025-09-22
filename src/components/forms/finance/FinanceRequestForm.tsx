"use client";

import { Button } from "@/components/ui/Button";
import { FinanceBidCreate } from "@/schemas/finance";
import { FinanceService } from "@/services/finance.service";
import { InvoiceService } from "@/services/invoice.service";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

// export function FinanceRequestForm({ invoiceId, financierId }: Props) {
export function FinanceRequestForm() {

  // const { invoiceId }: { invoiceId: string } = useParams();

  const params = useParams();

  const invoiceId = params!.invoiceId as string;

  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const [amount, setAmount] = useState<string | null>("");
  const [numOfFractions, setNumOfFractions] = useState<number | null>(null);
  const [totalFractions, setTotalFractions] = useState<number | null>(null);
  const [remainingFractions, setRemainingFractions] = useState<number | null>(null);
  const [baseAmount, setBaseAmount] = useState<number | null>(null)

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
      numberOfFractions: 0,
      advance_pct: 0,
      expected_return: 0,
      collateral_type: "",
      disbursement_mode: "",
      // vault_wallet: "",
      status: "Pending",
      bid_type: "Manual",
      bid_expiry: new Date().toISOString(),
    },
  });

  const fetchInvoice = async () => {
    try {
      if (typeof invoiceId === 'string') {
        const data = await InvoiceService.getInvoiceById(invoiceId);

        console.log("Single invoice data getting from finance is", data);

        setAmount(data?.amount?.toString());
        setBaseAmount(data?.amount)

        if (data?.total_fractions && +data?.total_fractions > 0) {

          setTotalFractions(+data?.total_fractions!);

        }

        if(data?.total_fractions){

          setRemainingFractions(+data?.total_fractions! - data?.finance_fractions!);

        }

      }
    } catch (err: any) {
      const msg = err?.message || 'Failed to fetch invoice';

      console.log("getting error in fetching invoice", msg);
      // setError(msg);
      // toast.error(msg);
    } finally {
      // setLoading(false);
    }
  };

  const onSubmit = async (data: FinanceBidCreate) => {
    console.log("The payload we are sending is", data);

    try {
      setServerError(null);

      let payload;
      if (data.numberOfFractions === 0 || data?.numberOfFractions === null) {
        payload = {
          // invoice_id: data.invoice_id,
          invoice_id: invoiceId,
          // amount_offered: Number(data?.amount_offered),
          amount_offered: Number(amount),
          interest_rate: Number(data?.interest_rate),
          tenure: Number(data?.tenure),
          notes: data?.notes,
          // numberOfFractions: Number(data?.numberOfFractions),
          advance_pct: Number(data?.advance_pct),
          // expected_return: Number(data?.expected_return),
          expected_return: Number(amount),
          // collateral_type: data?.collateral_type,
          collateral_type: "string",
          disbursement_mode: data?.disbursement_mode,
          // vault_wallet: data?.vault_wallet,
          status: data?.status,
          bid_type: data?.bid_type,
          bid_expiry: data?.bid_expiry,
        };

      } else {
        payload = {
          // invoice_id: data.invoice_id,
          invoice_id: invoiceId,
          // amount_offered: Number(data?.amount_offered),
          amount_offered: Number(amount),
          interest_rate: Number(data?.interest_rate),
          tenure: Number(data?.tenure),
          notes: data?.notes,
          numberOfFractions: Number(data?.numberOfFractions),
          advance_pct: Number(data?.advance_pct),
          // expected_return: Number(data?.expected_return),
          expected_return: Number(amount),
          // collateral_type: data?.collateral_type,
          collateral_type: "string",
          disbursement_mode: data?.disbursement_mode,
          // vault_wallet: data?.vault_wallet,
          status: data?.status,
          bid_type: data?.bid_type,
          bid_expiry: data?.bid_expiry,


        }
      }


      console.log("The payload we are sending is", payload);

      const response = await FinanceService.createFinanceBid(payload);
      console.log("The response we are getting from creating finance bid is", response);
      toast.success("Finance submitted successfully!");
      reset();
      router.push("/dashboard/invoices");
    } catch (error: any) {
      console.error("Finance bid creation failed:", error);
      const msg = error?.message || "Failed to submit finance bid.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  const calculatePayingBidAmount = async () => {

    try {

      if (localStorage?.getItem(`Fractionise-${invoiceId}`) === "fractionised") {

        if (baseAmount && totalFractions && numOfFractions) {


          console.log('amount:', baseAmount);
          console.log('totalFractions:', totalFractions);
          console.log('numOfFractions:', numOfFractions);


          const calculatedAmount = ((baseAmount! / +totalFractions!) * numOfFractions!);

          console.log("The calculated amount we are getting is", calculatedAmount);

          setAmount(calculatedAmount.toString())

        }



      } else {

        setAmount(amount?.toString() as string);

      }

    } catch (error) {

      console.log(error);

    }

  }


  useEffect(() => {

    fetchInvoice();

  }, [invoiceId])

  useEffect(() => {

    calculatePayingBidAmount()


  }, [numOfFractions])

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
            validate: (value) => {

              return value <= +amount! || `Bid amount must be less than or equal to invoice amount (${amount})`
            }
          })}
          className="input input-bordered w-full"
        />
        {errors.amount_offered && (
          <p className="text-red-500 text-sm">{errors.amount_offered.message}</p>
        )}


        {/* <input
          type="number"
          readOnly
          value={amount ?? 0}
          className="input input-bordered w-full"

        />

        {errors.amount_offered && (
          <p className="text-red-500 text-sm">{errors.amount_offered.message}</p>
        )} */}
      </div>

      {/* <div>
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
      </div> */}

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
        <label className="block font-medium mb-1">Tenure (Days)</label>
        <input
          type="number"
          {...register("tenure", {
            required: "Tenure is required",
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
          {...register("expected_return", 
            { 
              required: "Expected return is required",
              min: {value: 1, message: "Expected Return Should be atleast 1"},
              validate: (value) => {

                return value <= +amount! || `Expected amount must be less than or equal to invoice amount (${amount})`

              }
            }
          
          )}
          className="input input-bordered w-full"
        />

        {errors.expected_return && (
          <p className="text-red-500 text-sm">{errors.expected_return.message}</p>
        )}

        {/* <input

          type="number"
          readOnly
          value={amount ?? 0}
          className="input input-bordered w-full"

        /> */}

      </div>

      {/* <div>
        <label className="block font-medium mb-1">Collateral Type</label>
        <input
          type="text"
          {...register("collateral_type", { required: "Collateral type is required" })}
          className="input input-bordered w-full"
        />
      </div> */}

      {/* <div>
        <label className="block font-medium mb-1">Disbursement Mode</label>
        <input
          type="text"
          {...register("disbursement_mode", { required: "Disbursement mode is required" })}
          className="input input-bordered w-full"
        />
      </div> */}

      <div>
        <label className="block font-medium mb-1">Disbursement Mode</label>
        <select
          {...register("disbursement_mode", {
            required: "Disbursement mode is required",
          })}
          defaultValue=""
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled>
            Select payment method
          </option>
          <option value="crypto">Crypto</option>
          <option value="fiat">Fiat</option>
        </select>
      </div>


      {

        localStorage?.getItem(`Fractionise-${invoiceId}`) === "fractionised"

        &&

        <div>

          <label className="block font-medium mb-1">Number Of Fractions</label>
          <input
            type="number"
            {...register("numberOfFractions", { 
              required: "Number Of Fractions are required",
              validate: (value) => {

                return value! <= remainingFractions! || `Number Of Fractions Cannot be more than remaining fractions (${remainingFractions})`;

              }
            })}
            className="input input-bordered w-full"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumOfFractions(+e?.target?.value)}
          />

            {

              errors?.numberOfFractions &&
              <p className="text-red-500 text-sm">{errors?.numberOfFractions?.message}</p>

            }

        </div>

      }

      {/* <div>
        <label className="block font-medium mb-1">Vault Wallet</label>
        <input
          type="text"
          {...register("vault_wallet", { required: "Vault wallet is required" })}
          className="input input-bordered w-full"
        />
      </div> */}

      <div>
        <label className="block font-medium mb-1">Bid Expiry</label>
        <input
          type="date"
          {...register("bid_expiry", { required: "Bid expiry is required" })}
          className="input input-bordered w-full"
        />
      </div>

      {/* <div>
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
      </div> */}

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
        {isSubmitting ? "Submitting..." : "Submit Finance Bid Request"}
      </Button>
    </form>
  );
}
