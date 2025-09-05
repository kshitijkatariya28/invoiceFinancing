"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Image from "next/image";
import { Paperclip, Send } from "lucide-react";
import clsx from "clsx";
import toast from "react-hot-toast";
import { NotificationService } from "@/services/notification.service";
import { DisputeNotifications } from "@/schemas/notification";
import { useParams } from "next/navigation";

type Message = {
  id: string;
  sender: "user" | "other" | "ai";
  text?: string;
  file?: File;
  timestamp: string;
};

export default function DisputeChat() {
  // const [messages, setMessages] = useState<Message[]>([
  //   {
  //     id: "1",
  //     sender: "ai",
  //     text: "Dispute has been created. Please provide supporting documents.",
  //     timestamp: new Date().toISOString(),
  //   },
  //   {
  //     id: "2",
  //     sender: "other",
  //     text: "We have received your dispute request.",
  //     timestamp: new Date().toISOString(),
  //   },
  // ]);

  // const [messages, setMessages] = useState();

  const [newMessages, setNewMessages] = useState<DisputeNotifications[] | null>([]);
  const [file, setFile] = useState<File | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [addedCounter , setAddedCounter] = useState<string | File | null>(null);

  const params = useParams();

  const disputeId = params!.disputeId;

  useEffect(() => {
    getAllDisputeNotifications()
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [addedCounter]);

  // const handleSend = () => {
  //   if (!newMessage.trim() && !file) return;

  //   const newMsg: Message = {
  //     id: Date.now().toString(),
  //     sender: "user",
  //     text: newMessage.trim() || undefined,
  //     file: file!,
  //     timestamp: new Date().toISOString(),
  //   };

  //   setMessages((prev) => [...prev, newMsg]);
  //   setNewMessage("");
  //   setFile(null);
  // };

  const handleSend = async():Promise<void> => {

    try {
      
    } catch (error) {

      console.log(error);
      
    }

  }

  const getAllDisputeNotifications = async(): Promise<void> => {

    try {

      const response: DisputeNotifications[] = await NotificationService.getAllDisputeMessages(disputeId as string) as DisputeNotifications[];

      console.log("The response we are getting from dispute messages", response);

      setNewMessages(response);
      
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
          value={addedCounter as string}
          onChange={(e) => setAddedCounter(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button onClick={handleSend} className="flex items-center gap-1">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}



