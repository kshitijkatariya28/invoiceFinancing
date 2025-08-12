"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Image from "next/image";
import { Paperclip, Send } from "lucide-react";
import clsx from "clsx";

type Message = {
  id: string;
  sender: "user" | "other" | "ai";
  text?: string;
  file?: File;
  timestamp: string;
};

export default function DisputeChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Dispute has been created. Please provide supporting documents.",
      timestamp: new Date().toISOString(),
    },
    {
      id: "2",
      sender: "other",
      text: "We have received your dispute request.",
      timestamp: new Date().toISOString(),
    },
  ]);

  const [newMessage, setNewMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim() && !file) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: newMessage.trim() || undefined,
      file: file!,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setNewMessage("");
    setFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {

      let file = e.target.files[0];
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
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={clsx("flex", {
              "justify-end": msg.sender === "user",
              "justify-start": msg.sender !== "user",
            })}
          >
            <div
              className={clsx(
                "max-w-[75%] rounded-lg p-3 shadow-sm text-sm",
                msg.sender === "user" && "bg-blue-500 text-white",
                msg.sender === "other" && "bg-gray-200 text-gray-900",
                msg.sender === "ai" && "bg-green-100 text-gray-800 italic"
              )}
            >
              {msg.text && <p>{msg.text}</p>}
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
                {new Date(msg.timestamp).toLocaleTimeString()}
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
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button onClick={handleSend} className="flex items-center gap-1">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}



// "use client"

// import React, { useRef, useState } from "react"
// import { Paperclip, Send, FileText } from "lucide-react"
// import Image from "next/image"

// type Message = {
//   id: number
//   sender: "user" | "other" | "ai"
//   text?: string
//   file?: File
//   fileUrl?: string
// }

// export default function DisputeChat() {
//   const [messages, setMessages] = useState<Message[]>([
//     { id: 1, sender: "ai", text: "Dispute raised against Invoice #INV12345." },
//     { id: 2, sender: "other", text: "I believe the invoice is incorrect. Please check." },
//   ])
//   const [newMessage, setNewMessage] = useState("")
//   const [file, setFile] = useState<File | null>(null)
//   const fileInputRef = useRef<HTMLInputElement>(null)
//   const chatEndRef = useRef<HTMLDivElement>(null)

//   const handleSend = () => {
//     if (!newMessage && !file) return

//     const fileUrl = file ? URL.createObjectURL(file) : null
//     const newMsg: Message = {
//       id: Date.now(),
//       sender: "user",
//       text: newMessage || undefined,
//       file: file!,
//       fileUrl: fileUrl!,
//     }

//     setMessages((prev) => [...prev, newMsg])
//     setNewMessage("")
//     setFile(null)

//     setTimeout(() => {
//       chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
//     }, 50)
//   }

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0] || null
//     setFile(selectedFile)
//   }

//   const renderFilePreview = (msg: Message) => {
//     if (!msg.file || !msg.fileUrl) return null

//     const fileType = msg.file.type

//     if (fileType.startsWith("image/")) {
//       return (
//         <Image
//           src={msg.fileUrl}
//           alt={msg.file.name}
//           width={200}
//           height={200}
//           className="rounded-lg mt-1"
//         />
//       )
//     }

//     return (
//       <div className="flex items-center gap-2 bg-white/20 p-2 rounded-lg mt-1">
//         <FileText size={18} />
//         <span className="text-sm truncate max-w-[150px]">{msg.file.name}</span>
//       </div>
//     )
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-100">
//       {/* Chat Header */}
//       <div className="p-4 bg-white shadow flex items-center justify-between">
//         <h2 className="text-lg font-semibold">Dispute Chat</h2>
//         <span className="text-sm text-gray-500">Invoice #INV12345</span>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={`flex flex-col ${
//               msg.sender === "user"
//                 ? "items-end"
//                 : msg.sender === "ai"
//                 ? "items-center"
//                 : "items-start"
//             }`}
//           >
//             <div
//               className={`max-w-xs md:max-w-sm p-3 rounded-lg text-sm ${
//                 msg.sender === "user"
//                   ? "bg-blue-500 text-white"
//                   : msg.sender === "ai"
//                   ? "bg-gray-300 text-gray-800"
//                   : "bg-gray-200 text-gray-900"
//               }`}
//             >
//               {msg.text}
//               {renderFilePreview(msg)}
//             </div>
//           </div>
//         ))}
//         <div ref={chatEndRef} />
//       </div>

//       {/* Composer */}
//       <div className="p-3 bg-white border-t flex items-center gap-2">
//         <button
//           type="button"
//           onClick={() => fileInputRef.current?.click()}
//           className="p-2 rounded-full hover:bg-gray-200 transition"
//         >
//           <Paperclip size={20} />
//         </button>
//         <input
//           type="file"
//           ref={fileInputRef}
//           className="hidden"
//           onChange={handleFileChange}
//         />
//         <input
//           type="text"
//           placeholder="Type a message..."
//           value={newMessage}
//           onChange={(e) => setNewMessage(e.target.value)}
//           className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button
//           onClick={handleSend}
//           className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition"
//         >
//           <Send size={20} />
//         </button>
//       </div>
//     </div>
//   )
// }



// "use client";

// import { useState, useRef } from "react";
// import Image from "next/image";
// import { Button } from "@/components/ui/Button";
// import { Input } from "@/components/ui/Input";
// import { cn } from "@/lib/utils";

// type Message = {
//   id: string;
//   sender: "user" | "ai" | "system";
//   text?: string;
//   fileUrl?: string;
//   fileType?: string;
//   timestamp: string;
// };

// export default function DisputeChat() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [file, setFile] = useState<File | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const handleSend = () => {
//     if (!newMessage.trim() && !file) return;

//     const fileUrl = file ? URL.createObjectURL(file) : undefined;
//     const fileType = file ? file.type : undefined;

//     const newMsg: Message = {
//       id: Date.now().toString(),
//       sender: "user",
//       text: newMessage.trim() || undefined,
//       fileUrl,
//       fileType,
//       timestamp: new Date().toISOString(),
//     };

//     setMessages((prev) => [...prev, newMsg]);
//     setNewMessage("");
//     setFile(null);
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setFile(e.target.files[0]);
//     }
//   };

//   return (
//     <div className="flex flex-col h-[100vh] bg-white border rounded-md">
//       {/* Chat Header */}
//       <div className="p-4 border-b font-semibold text-lg bg-gray-50">
//         Dispute Chat
//       </div>

//       {/* Chat Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={cn(
//               "flex flex-col max-w-[75%] p-3 rounded-lg",
//               msg.sender === "user"
//                 ? "bg-blue-500 text-white self-end"
//                 : msg.sender === "ai"
//                 ? "bg-green-500 text-white self-start"
//                 : "bg-gray-300 text-black self-start"
//             )}
//           >
//             {msg.text && <p>{msg.text}</p>}

//             {msg.fileUrl && (
//               <div className="mt-2">
//                 {msg.fileType?.startsWith("image/") ? (
//                   <Image
//                     src={msg.fileUrl}
//                     alt="Uploaded"
//                     width={200}
//                     height={200}
//                     className="rounded"
//                   />
//                 ) : msg.fileType === "application/pdf" ? (
//                   <iframe
//                     src={msg.fileUrl}
//                     className="w-full h-64 border rounded"
//                   />
//                 ) : (
//                   <a
//                     href={msg.fileUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="underline text-white"
//                   >
//                     View Document
//                   </a>
//                 )}
//               </div>
//             )}

//             <span className="text-xs opacity-70 mt-1">
//               {new Date(msg.timestamp).toLocaleTimeString()}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Chat Input */}
//       <div className="p-4 border-t flex items-center gap-2 bg-gray-50">
//         <Input
//           placeholder="Type your message..."
//           value={newMessage}
//           onChange={(e) => setNewMessage(e.target.value)}
//           className="flex-1"
//         />
//         <input
//           type="file"
//           ref={fileInputRef}
//           onChange={handleFileChange}
//           className="hidden"
//           accept="image/*,application/pdf"
//         />
//         <Button
//           variant="outline"
//           onClick={() => fileInputRef.current?.click()}
//         >
//           📎
//         </Button>
//         <Button onClick={handleSend}>Send</Button>
//       </div>
//     </div>
//   );
// }
