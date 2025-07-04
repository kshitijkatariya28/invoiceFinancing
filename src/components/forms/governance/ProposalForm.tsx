"use client";

import { useForm } from "react-hook-form";
import { GovernanceProposalCreate } from "@/schemas/governance";
import { GovernanceService } from "@/services/governance.service";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  creatorId: string;
}

export function ProposalForm({ creatorId }: Props) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<GovernanceProposalCreate>({
    defaultValues: {
      title: "",
      description: "",
      creator_id: creatorId,
      deadline: "",
    },
  });

  const onSubmit = async (data: GovernanceProposalCreate) => {
    try {
      setServerError(null);
      await GovernanceService.createProposal(data);
      toast.success("Proposal submitted successfully");
      reset();
      router.push("/dashboard/governance");
    } catch (err: any) {
      const message = err?.message || "Failed to submit proposal";
      toast.error(message);
      setServerError(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-semibold">Submit a New Proposal</h2>

      {serverError && (
        <p className="text-red-600 bg-red-50 p-2 rounded-md">{serverError}</p>
      )}

      <div>
        <label className="block font-medium mb-1">Title</label>
        <input
          {...register("title", { required: "Title is required" })}
          className="input input-bordered w-full"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea
          {...register("description", { required: "Description is required" })}
          className="textarea textarea-bordered w-full"
          rows={4}
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-1">Deadline</label>
        <input
          type="datetime-local"
          {...register("deadline", { required: "Deadline is required" })}
          className="input input-bordered w-full"
        />
        {errors.deadline && (
          <p className="text-red-500 text-sm mt-1">{errors.deadline.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit Proposal"}
      </button>
    </form>
  );
}

