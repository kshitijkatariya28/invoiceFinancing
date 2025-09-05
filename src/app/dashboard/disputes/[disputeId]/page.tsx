"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Image from "next/image";
import { Paperclip, Send, ChevronsUpDown, Check } from "lucide-react";
import clsx from "clsx";
import toast from "react-hot-toast";
import { NotificationService } from "@/services/notification.service";
import { DisputeNotifications } from "@/schemas/notification";
import { useParams } from "next/navigation";
import { DisputeService } from "@/services/dispute.service";

import debounce from "lodash/debounce";

// UI popover/command components used elsewhere in your repo
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { UserService } from "@/services/user.service";
import { AxiosError, AxiosResponse } from "axios";

export default function DisputeChat() {
  // const { disputeId }: { disputeId: string } = useParams();

  const params = useParams();

  const disputeId = params!.disputeId as string;

  const [newMessages, setNewMessages] = useState<DisputeNotifications[] | null>([]);
  const [file, setFile] = useState<File | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [addedCounter, setAddedCounter] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string | null>(null);

  // party popover state
  const [partyOptions, setPartyOptions] = useState<string[]>([]);
  const [isPartyOpen, setIsPartyOpen] = useState(false);
  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  const partyTriggerRef = useRef<HTMLDivElement | null>(null);
  const [partyQuery, setPartyQuery] = useState("");

  const [againstPartyList, setAgainstPartyList] = useState<string[] | null>(null);

  useEffect(() => {
    getAllDisputeNotifications();

    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  }, [addedCounter]);



  const handleSend = async (): Promise<void> => {
    try {
      // require either text or file
      if ((!addedCounter || !addedCounter.trim()) && !file) {
        toast.error("Please type a message or attach a file");
        return;
      }

      const formData = new FormData();
      if (file) formData.append("file", file);
      formData.append("message", addedCounter ?? "");
      if (selectedParty) formData.append("against_party", selectedParty);

      const response = await DisputeService.submitCounterEvidence(disputeId, formData);

      console.log("The response we are getting from adding counter", response);

      if (!response) {
        toast.error("Failed To Add Counter Evidence");
        return;
      }

      toast.success("Counter Added Successfully");
      // reload messages (server will include the new message)
      getAllDisputeNotifications();
    } catch (error: any) {
      console.log(error);
      toast.error(error?.message || "Failed to send");
    } finally {
      setAddedCounter(null);
      setFile(null);
      setInputValue("");
    }
  };

  const assignOppositParty = async(): Promise<void> => {

    try { 

      if (!selectedParty) toast("Pick a party then submit", { icon: "ℹ️" });
      
      const response = await DisputeService.assignOppositeParty(disputeId, selectedParty as string);
      
      console.log("The response we are getting from assigning oppposite Party is", response);

      const messageObj = response as unknown as AxiosError<{message: string}>;

      toast.success(messageObj?.message);
      
      setIsPartyOpen(false);
      
    } catch (error: any) {

      console.log(error);

      toast.error(error?.message || error?.response?.data?.message)
      
    }finally{

      setSelectedParty(null)

    }

  }

  const getAllDisputeNotifications = async (): Promise<void> => {
    try {
      if (!disputeId) return;
      const response: DisputeNotifications[] =
        (await NotificationService.getAllDisputeMessages(disputeId)) as DisputeNotifications[];

      console.log("The response we are getting from dispute messages", response);

      setNewMessages(response?.reverse() ?? []);
      // scroll to bottom after small timeout so DOM updates
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 120);
    } catch (error: any) {
      console.log(error);
      toast.error(error?.message || "Failed to load messages");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const f = e.target.files[0];
      setFile(f);
      console.log("the file we are getting is", f);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInputValue(text); // immediate update
    debounceMessage(text); // debounced update for payload
  };

  const fetchAvailableAgainstParties = async () => {
  
        try {
  
          const response = await DisputeService.getAvailableAgainstParties(disputeId);
  
          console.log("The response we are getting from available against parties  api is", response);
  
          const usernameList = response?.available_against_parties?.map((party) => party?.username);

          console.log("The user name list is", usernameList);
  
          setAgainstPartyList(usernameList!);
  
        } catch (error) {
  
          console.log(error);
  
        }
  
  }

  const debounceMessage = useCallback(
    debounce((text: string) => {
      setAddedCounter(text);
    }, 700),
    []
  );

  // // party popover helpers
  // const filteredPartyOptions = partyOptions.filter((p) =>
  //   p.toLowerCase().includes(partyQuery.trim().toLowerCase())
  // );

  const onSelectParty = (party: string) => {
    setSelectedParty(party);
    // setIsPartyOpen(false);
  };

  useEffect(() => {

    fetchAvailableAgainstParties();

  }, [])

  return (
    <div className="flex flex-col h-[80vh] max-h-[80vh] border rounded-lg bg-white">
      {/* Chat Header */}
      <div className="px-4 py-3 border-b font-semibold text-lg">Dispute Updates</div>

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
                    // PDF or other documents: show inline PDF viewer for PDFs, link otherwise
                    (msg.file?.type === "application/pdf") ? (
                      <iframe
                        src={URL.createObjectURL(msg.file)}
                        title="Document"
                        className="w-full max-w-md h-56 border rounded"
                      />
                    ) : (
                      <a
                        href={URL.createObjectURL(msg.file)}
                        target="_blank"
                        rel="noreferrer"
                        className="underline text-blue-600"
                      >
                        View Document
                      </a>
                    )
                  )}
                </div>
              )}
              <div className="mt-1 text-xs opacity-70">{new Date(msg.created_at).toLocaleTimeString()}</div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* File preview */}
      {file && (
        <div className="px-4 py-2 border-t bg-gray-100 flex items-center justify-between">
          <span className="text-sm truncate">{file.name}</span>
          <Button variant="ghost" size="sm" onClick={() => setFile(null)} className="text-red-500">
            Remove
          </Button>
        </div>
      )}

      {/* Message Input */}
      <div className="flex items-center gap-2 p-3 border-t bg-white">
        {/* Paperclip (unchanged) */}
        <label className="cursor-pointer p-2 rounded hover:bg-gray-100">
          <Paperclip className="w-5 h-5 text-gray-500" />
          <input type="file" className="hidden" onChange={handleFileChange} />
        </label>

        {/* NEW: Popover selector between paperclip and input (only list + submit) */}
        <div ref={partyTriggerRef} className="relative">
          <Popover open={isPartyOpen} onOpenChange={setIsPartyOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded border text-sm",
                  selectedParty ? "bg-white" : "bg-white text-gray-500 hover:bg-gray-50"
                )}
                onClick={() => setIsPartyOpen((s) => !s)}
              >
                <span className="truncate">{selectedParty ?? "Select Party"}</span>
                <ChevronsUpDown className="h-4 w-4 text-gray-400" />
              </button>
            </PopoverTrigger>

            <PopoverContent side="bottom" align="start" sideOffset={6} className="w-64 p-0 z-50">
              <div className="p-2">
                <div className="mb-2">
                  <Command>
                    <CommandInput
                      placeholder="Search party..."
                      value={partyQuery}
                      onValueChange={(val: string) => setPartyQuery(val?.toLowerCase())}
                    />
                    <CommandEmpty>No party found.</CommandEmpty>
                    <CommandGroup className="max-h-40 overflow-y-auto">
                      {(againstPartyList ?? []).length === 0 ? (
                        <div className="px-3 py-2 text-sm text-gray-500">No party</div>
                      ) : (
                        againstPartyList?.map((p) => (
                          <CommandItem
                            key={p}
                            value={p}
                            onSelect={() => {
                              onSelectParty(p);
                            }}
                            className={cn(
                              "flex items-center px-2 py-2 text-sm cursor-pointer hover:bg-gray-100",
                              selectedParty === p ? "bg-blue-50" : ""
                            )}
                          >
                            <Check className={cn("mr-2 h-4 w-4", selectedParty === p ? "opacity-100" : "opacity-0")} />
                            {p}
                          </CommandItem>
                        ))
                      )}
                    </CommandGroup>
                  </Command>
                </div>

                <div>
                  <Button
                    type="button"
                    onClick={assignOppositParty}
                    className="w-full"
                  >
                    Submit
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Input (unchanged) */}
        <Input
          placeholder="Type your message..."
          value={inputValue ?? ""}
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
