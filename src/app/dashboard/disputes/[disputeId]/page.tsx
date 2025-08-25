// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams } from 'next/navigation';
// import { DisputeOut, DisputeUpdate } from '@/schemas/dispute';
// import { DisputeService } from '@/services/dispute.service';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';
// import { useForm } from 'react-hook-form';
// import { Loader } from '@/components/ui/Loader';
// import Link from 'next/link';

// export default function DisputeDetailPage() {
//   const { disputeId } = useParams();
//   const [dispute, setDispute] = useState<DisputeOut | null>(null);
//   const [editing, setEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const { register, handleSubmit, reset } = useForm<DisputeUpdate>();

//   useEffect(() => {
//     DisputeService.getDisputeById(disputeId as string)
//       .then(data => {
//         setDispute(data);
//         console.log("The dispute we are getting is", data)
//         reset({
//           resolution_note: data.resolution_note,
//           resolved_by: data.resolved_by,
//           status: data.status,
//         });
//       })
//       .catch(err => toast.error(err.message))
//       .finally(() => setLoading(false));
//   }, [disputeId, reset]);

//   const onSubmit = async (data: DisputeUpdate) => {
//     try {
//       const updated = await DisputeService.updateDispute(disputeId as string, data);
//       setDispute(updated);
//       toast.success('Dispute updated');
//       setEditing(false);
//     } catch (err: any) {
//       toast.error(err.message);
//     }
//   };

//   if (loading) return <Loader />;
//   if (!dispute) return <p className="text-center">Dispute not found</p>;

//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <Link href={`/dashboard/disputes/${dispute.id}/onChain`}>

//         <h1 className="text-2xl font-bold mb-4">Dispute #{dispute.id}</h1>
//       </Link>

//       {!editing ? (
//         <>
//           <Detail label="Invoice ID" value={dispute.invoice_id} />
//           <Detail label="Raised By ID" value={dispute.raised_by} />
//           <Detail label="Against Party" value={dispute.against_party} />
//           <Detail label="Reason" value={dispute.reason} />
//           {dispute.resolution_note && <Detail label="Resolution Note" value={dispute.resolution_note as string} />}
//           <Detail label="Status" value={dispute.status} />
//           <Detail label="Created At" value={new Date(dispute.created_at).toLocaleString()} />
//           <Detail label="Updated At" value={new Date(dispute.updated_at).toLocaleString()} />

//           <div className="mt-6">
//             <Button onClick={() => setEditing(true)}>Edit</Button>
//           </div>
//         </>
//       ) : (
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div>
//             <label>Resolved By</label>
//             <Input {...register('resolved_by', { required: true })} />
//           </div>

//           <div>
//             <label>Resolution Note</label>
//             <Input {...register('resolution_note', { required: true })} />
//           </div>

//           {/* <div>
//             <label>Status</label>
//             <Input {...register('status', { required: true })} />
//           </div> */}

//           <div>
//             <label>Status</label>
//             <select {...register('status', { required: true })}>
//               <option value="Pending">Pending</option>
//               <option value="Resolved">Resolved</option>
//               <option value="Rejected">Rejected</option>
//             </select>
//           </div>


//           <div className="flex gap-4">
//             <Button type="submit">Save</Button>
//             <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
//           </div>
//         </form>
//       )}
//     </div>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex justify-between border-b py-2">
//       <span className="font-medium">{label}</span>
//       <span>{value}</span>
//     </div>
//   );
// }


"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Image from "next/image";
import { Paperclip, Send } from "lucide-react";
import clsx from "clsx";
import toast from "react-hot-toast";
import { NotificationService } from "@/services/notification.service";
import { DisputeNotifications } from "@/schemas/notification";
import { useParams } from "next/navigation";
import { DisputeService } from "@/services/dispute.service";

import debounce from 'lodash/debounce';


export default function DisputeChat() {

  const {disputeId}: {disputeId: string} = useParams();

  const [newMessages, setNewMessages] = useState<DisputeNotifications[] | null>([]);
  const [file, setFile] = useState<File | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [addedCounter , setAddedCounter] = useState<string | null>(null);
  const [inputValue , setInputValue] = useState<string>();

  useEffect(() => {
    getAllDisputeNotifications()
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [addedCounter]);


  const handleSend = async():Promise<void> => {

    try {

      const formData = new FormData();

      formData.append("file", file as File);
      formData.append("message", addedCounter ?? "")

      const response = await DisputeService.submitCounterEvidence(disputeId, formData);
      
      console.log("The response we are getting from adding counter", response);

      if(!response){

        toast.error("Failed To Add Counter Evidence");
        return;

      }

      toast.success("Counter Added Sucessfully");
      
    } catch (error: any) {

      console.log(error);

      toast.error(error.message);

    }finally{

        setAddedCounter("");
        setFile(null);

    }

  }

  const getAllDisputeNotifications = async(): Promise<void> => {

    try {

      const response: DisputeNotifications[] = await NotificationService.getAllDisputeMessages(disputeId) as DisputeNotifications[];

      console.log("The response we are getting from dispute messages", response);

      setNewMessages(response?.reverse());
      
    } catch (error: any) {

      console.log(error);

      toast.error(error?.message);

    }

  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {

      const file = e.target.files[0];
      setFile(file);

      console.log("the file we are getting is", file)
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const text = e.target.value;
  setInputValue(text);        // update input immediately
  debounceMessage(text);      // update counter after 700ms
};
  
  const debounceMessage = useCallback(debounce(
    (text: string) => {

    setAddedCounter(text);

  }, 700), [] 

)

  return (
    <div className="flex flex-col h-[80vh] max-h-[80vh] border rounded-lg bg-white">
      {/* Chat Header */}
      <div className="px-4 py-3 border-b font-semibold text-lg">
        Dispute Updates
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {(newMessages ?? []).map((msg: DisputeNotifications) => (
          <div
            key={msg.id}
            className={clsx("flex", {
              "justify-end": msg.role === "user",
              "justify-start": msg.role !== "user",
            })}
          >
            <div
              className={clsx(
                "max-w-[75%] rounded-lg p-3 shadow-sm text-sm",
                msg.role === "user" && "bg-blue-500 text-white",
                msg.role === "other" && "bg-gray-200 text-gray-900",
                msg.role === "ai" && "bg-green-100 text-gray-800 italic"
              )}
            >
              {msg.message && <p>{msg.message}</p>}
              {msg.file && (
                <div className="mt-2">
                  {msg.file?.type?.startsWith("image") ? (
                    <Image
                      src={URL.createObjectURL(msg.file)}
                      alt="Uploaded"
                      width={200}
                      height={200}
                      className="rounded"
                    />
                  ) : (
                    <iframe
                      src={URL.createObjectURL(msg.file)}
                      // target="_blank"
                      className="underline text-blue-600"
                    />
                  )}
                </div>
              )}
              <div className="mt-1 text-xs opacity-70">
                {new Date(msg.created_at).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* File preview */}
      {file && (
        <div className="px-4 py-2 border-t bg-gray-100 flex items-center justify-between">
          <span className="text-sm truncate">{file.name}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFile(null)}
            className="text-red-500"
          >
            Remove
          </Button>
        </div>
      )}

      {/* Message Input */}
      <div className="flex items-center gap-2 p-3 border-t bg-white">
        <label className="cursor-pointer p-2 rounded hover:bg-gray-100">
          <Paperclip className="w-5 h-5 text-gray-500" />
          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
        <Input
          placeholder="Type your message..."
          value={inputValue as string}
          onChange={handleChange}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button onClick={handleSend} className="flex items-center gap-1">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}



