// "use client"

// import { useEffect, useRef, useState } from "react"
// import { Controller, useForm } from "react-hook-form"
// import { z } from "zod"
// import { zodResolver } from "@hookform/resolvers/zod"
// import toast from "react-hot-toast"

// import {
//   PopoverForm,
//   PopoverFormButton,
//   PopoverFormCutOutLeftIcon,
//   PopoverFormCutOutRightIcon,
//   PopoverFormSuccess,
// } from "@/components/ui/popupover-form"

// import { Button } from "@/components/ui/Button"
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Check, ChevronsUpDown } from "lucide-react"
// import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command"
// import { cn } from "@/lib/utils"
// import {DisputeService} from "@/services/dispute.service";

// // ----------------------
// // Schema
// // ----------------------
// const adminDecisionSchema = z.object({
//   final_decision: z.string().min(1, "Final decision is required"),
//   admin_comments: z.string().optional(),
// })

// type AdminDecisionFormValues = z.infer<typeof adminDecisionSchema>

// export default function ResolveDispute({
//   disputeId,
// //   isOpen,
// //   onClose,
// //   onSuccess,
// }: {
//   disputeId: string
// //   isOpen: boolean
// //   onClose: () => void
// //   onSuccess: () => void
// }) {
//   const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle")
//   const [decisionOpen, setDecisionOpen] = useState<boolean>(false)
//   const [open, setOpen] = useState(false)
// //   const [isOpen, setIsOpen] = useState<boolean>(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//     control,
//   } = useForm<AdminDecisionFormValues>({
//     resolver: zodResolver(adminDecisionSchema),
//     mode: "onChange",
//   })

//   async function submit(data: AdminDecisionFormValues) {
//     setFormState("loading")
//     try {
//       const response = await DisputeService.submitDecision(disputeId, data)

//       if (!response) {
//         toast.error("Failed to resolve dispute")
//         return
//       }

//       toast.success("Dispute resolved successfully")
//       setFormState("success")

//     } catch (error: any) {
//       console.error(error)
//       toast.error(error?.message);
//     } finally {
//       setFormState("idle")
//       reset()
//       setOpen(false);
//     }
//   }

//   useEffect(() => {
//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setOpen(false)
//       }

//       if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && open && formState === "idle") {
//         handleSubmit(submit)()
//       }
//     }

//     window.addEventListener("keydown", handleKeyDown)
//     return () => window.removeEventListener("keydown", handleKeyDown)
//   }, [open, formState, handleSubmit])



//   return (
//     <div className="flex w-full">
//       <PopoverForm
//         title="Resolve Dispute"
//         open={open}
//         setOpen={setOpen}
//         width="420px"
//         height="230px"
//         showCloseButton={formState !== "success"}
//         showSuccess={formState === "success"}
//         openChild={
//           <form onSubmit={handleSubmit(submit)} className="space-y-2 overflow-y-auto h-[220px] p-3">
//             {/* Final Decision Dropdown */}
//             <Controller
//               control={control}
//               name="final_decision"
//               rules={{ required: "Final decision is required" }}
//               render={({ field }) => {
//                 const selected = field.value
//                 const triggerRef = useRef<HTMLDivElement>(null)
//                 const [triggerWidth, setTriggerWidth] = useState<number>(0)

//                 useEffect(() => {
//                   const updateWidth = () => {
//                     if (triggerRef.current) {
//                       setTriggerWidth(triggerRef.current.offsetWidth)
//                     }
//                   }
//                   updateWidth()

//                   const observer = new ResizeObserver(() => updateWidth())
//                   if (triggerRef.current) {
//                     observer.observe(triggerRef.current)
//                   }

//                   window.addEventListener("resize", updateWidth)

//                   return () => {
//                     window.removeEventListener("resize", updateWidth)
//                     observer.disconnect()
//                   }
//                 }, [])

//                 const decisionOptions = ["approve", "reject", "request_more"]

//                 return (
//                   <div className="space-y-1 w-full">
//                     <label className="form-label">Final Decision</label>
//                     <Popover open={decisionOpen} onOpenChange={setDecisionOpen}>
//                       <PopoverTrigger asChild>
//                         <div
//                           ref={triggerRef}
//                           className="relative w-full cursor-pointer"
//                           onClick={() => setDecisionOpen(true)}
//                         >
//                           <input
//                             type="text"
//                             readOnly
//                             value={selected || ""}
//                             placeholder="Select Final Decision"
//                             className={cn(
//                               "form-input w-full pr-10 text-left cursor-pointer text-sm",
//                               "border border-gray-300",
//                               "focus:outline-none focus:ring-0 focus-visible:ring-0 ring-0",
//                               !selected && "text-gray-400"
//                             )}
//                           />
//                           <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
//                         </div>
//                       </PopoverTrigger>

//                       <PopoverContent
//                         side="bottom"
//                         align="start"
//                         sideOffset={4}
//                         className="inner-popover p-0 shadow-md rounded-md overflow-hidden z-50"
//                         style={{
//                           width: triggerWidth || "100%",
//                           maxHeight: "240px",
//                         }}
//                       >
//                         <Command className="w-full ring-0 focus:ring-0 outline-none">
//                           <CommandInput
//                             placeholder="Search decision..."
//                             className="px-3 py-2 w-full text-sm bg-white border-none outline-none shadow-none"
//                           />
//                           <CommandEmpty className="p-2 text-center text-sm text-gray-500">
//                             No decision found.
//                           </CommandEmpty>
//                           <CommandGroup className="overflow-y-auto h-[100px]">
//                             {decisionOptions.map((option, index) => (
//                               <CommandItem
//                                 key={index}
//                                 value={option}
//                                 onSelect={(currentValue) => {
//                                   field.onChange(currentValue)
//                                   setDecisionOpen(false)
//                                 }}
//                                 className={cn(
//                                   "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
//                                   selected === option ? "bg-blue-100" : ""
//                                 )}
//                               >
//                                 <Check
//                                   className={cn(
//                                     "mr-2 h-4 w-4 text-blue-600",
//                                     selected === option ? "opacity-100" : "opacity-0"
//                                   )}
//                                 />
//                                 {option}
//                               </CommandItem>
//                             ))}
//                           </CommandGroup>
//                         </Command>
//                       </PopoverContent>
//                     </Popover>

//                     {errors.final_decision && (
//                       <p className="form-error mt-1 text-red-500">{errors.final_decision.message}</p>
//                     )}
//                   </div>
//                 )
//               }}
//             />

//             <textarea
//               {...register("admin_comments")}
//               placeholder="Optional admin comments"
//               className="h-20 w-full resize-none rounded-lg p-3 text-sm outline-none border"
//             />


//             <div className="relative flex h-12 items-center p-[10px]">
//               <div className="absolute left-0 top-0 -translate-x-[1.5px] -translate-y-1/2">
//                 <PopoverFormCutOutLeftIcon />
//               </div>
//               <div className="absolute right-0 top-0 translate-x-[1.5px] -translate-y-1/2 rotate-180">
//                 <PopoverFormCutOutRightIcon />
//               </div>
//               <div className="absolute right-36 mb-4">
//                 <PopoverFormButton loading={formState === "loading"} text="Submit" type="submit" />
//               </div>
//             </div>
//           </form>
//         }
//         successChild={
//           <PopoverFormSuccess
//             title="Decision Submitted"
//             description="The dispute has been resolved successfully!"
//           />
//         }
//       />
//     </div>
//   )
// }


'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/Button';
import { DisputeService } from '@/services/dispute.service';

const schema = z.object({
  final_decision: z.string().min(1, 'Final decision is required'),
  admin_comments: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ResolveDispute({ disputeId }: { disputeId: string }) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    try {
      const result = await DisputeService.submitDecision(disputeId, data);

      if (!result) {
        toast.error('Failed to resolve dispute');
        return;
      }

      toast.success('Dispute resolved successfully');
      setOpen(false);
      reset();
    } catch (error: any) {
      toast.error(error?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        Resolve
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Resolve Dispute</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Final Decision Dropdown */}
            <div>
              <label className="block text-sm font-medium">Final Decision</label>
              <Controller
                control={control}
                name="final_decision"
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full border rounded px-3 py-2 text-sm mt-1"
                    disabled={submitting}
                  >
                    <option value="">Select...</option>
                    <option value="approve">Approve</option>
                    <option value="reject">Reject</option>
                    <option value="request_more">Request More Info</option>
                  </select>
                )}
              />
              {errors.final_decision && (
                <p className="text-sm text-red-500 mt-1">{errors.final_decision.message}</p>
              )}
            </div>

            {/* Admin Comments */}
            <div>
              <label className="block text-sm font-medium">Admin Comments (Optional)</label>
              <textarea
                {...register('admin_comments')}
                className="w-full border rounded px-3 py-2 text-sm mt-1"
                rows={4}
                disabled={submitting}
              />
            </div>

            <DialogFooter className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                Submit
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
