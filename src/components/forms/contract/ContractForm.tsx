"use client";

import { useForm } from "react-hook-form";
import { ContractCreate } from "@/schemas/contract";
import { ContractService } from "@/services/contract.service";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ContractForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContractCreate>({
    defaultValues: {
      title: "",
      description: "",
      start_date: "",
      end_date: "",
      status: "draft",
    },
  });

  const onSubmit = async (data: ContractCreate) => {
    try {
      setServerError(null);
      await ContractService.createContract(data);
      toast.success("Contract created successfully!");
      reset();
      router.push("/dashboard/contracts"); // Adjust path if needed
    } catch (error: any) {
      setServerError("Failed to create contract.");
      toast.error("Something went wrong. Please try again.");
      console.error("ContractForm Error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-semibold">Create Contract</h2>

      {serverError && <p className="text-red-600">{serverError}</p>}

      <div>
        <label className="block font-medium mb-1">Title</label>
        <input
          {...register("title", { required: "Title is required" })}
          className="input input-bordered w-full"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block font-medium mb-1">Description (optional)</label>
        <textarea
          {...register("description")}
          className="textarea textarea-bordered w-full"
          rows={4}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium mb-1">Start Date</label>
          <input
            type="date"
            {...register("start_date", { required: "Start date is required" })}
            className="input input-bordered w-full"
          />
          {errors.start_date && (
            <p className="text-red-500 text-sm">{errors.start_date.message}</p>
          )}
        </div>

        <div>
          <label className="block font-medium mb-1">End Date</label>
          <input
            type="date"
            {...register("end_date", { required: "End date is required" })}
            className="input input-bordered w-full"
          />
          {errors.end_date && (
            <p className="text-red-500 text-sm">{errors.end_date.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block font-medium mb-1">Status</label>
        <select
          {...register("status", { required: "Status is required" })}
          className="select select-bordered w-full"
        >
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="terminated">Terminated</option>
        </select>
        {errors.status && <p className="text-red-500 text-sm">{errors.status.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? "Submitting..." : "Create Contract"}
      </button>
    </form>
  );
}
