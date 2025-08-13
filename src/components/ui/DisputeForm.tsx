"use client"

import { EventHandler, SetStateAction, useEffect, useRef, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuth } from "@/hooks/useAuth"

import {
  PopoverForm,
  PopoverFormButton,
  PopoverFormCutOutLeftIcon,
  PopoverFormCutOutRightIcon,
  PopoverFormSeparator,
  PopoverFormSuccess,
} from "@/components/ui/popupover-form"
import toast from "react-hot-toast"
import { Button } from "./Button"
import { DisputeService } from "@/services/dispute.service"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Check, ChevronsUpDown } from "lucide-react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "./command"
import { cn } from "@/lib/utils"

const disputeSchema = z.object({
  dispute_cause: z.string().min(1, "Dispute cause is required"),
  // image: z
  //   .instanceof(FileList)
  //   .refine((files) => files.length > 0, "Image is required"),
  against_party: z.string({message: "Against Party is Required"}),
})

type DisputeFormValues = z.infer<typeof disputeSchema>

export default function DisputeForm({invoiceId, againstPartyList}: {invoiceId: string, againstPartyList: string[]}) {

  const {user} = useAuth();

  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle")
  const [open, setOpen] = useState(false)
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid , errors},
    control
  } = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema),
    mode: "onChange",
  })

  async function submit(data: DisputeFormValues) {
    setFormState("loading")
    try {

      if(!selectedFile){

        toast.error("Please Provide The Dispute Document");
        return;

      }

      const formData = new FormData();

      formData.append("invoice_id", invoiceId);
      formData.append("raised_by", user?.username!);
      formData.append("against_party", data.against_party);
      formData.append("reason", data.dispute_cause);
      formData.append("file", selectedFile!);

      const response = await DisputeService.createDispute(formData);

      console.log("teh response we are getting from create dispute is", response);

      if(!response){

        toast.error("Failed To Raise Dispute");
        return;

      }

      setFormState("success");
      toast.success("Dispute Raised Successfully");


      
    } catch (error) {

      console.log(error);
      
    }finally{

      setFormState("idle");
      reset();
      setSelectedFile(null);

    }

  }

  const onFileSubmit = async(): Promise<void> => {

    try { 

      // console.log("is it here in line 166");
      
      const element = document.createElement("input");
      
      element.setAttribute("type", "file");
      element.setAttribute("accept","image/png,image/jpeg,image/jpg,application/pdf");
      
      // console.log("is it here in line 172");

      element.addEventListener("change", () => {
        
        // console.log("is it here in line 173");
        const file = element.files![0];

        console.log("the selected file is", file);

        if(file){

          setSelectedFile(file);

          // toast.success("File Selected Successfully");
          
        }else{
          
          console.log("There is no selected file");
          toast.error("Failed To Select File");

        }

      })

      element.click();

    } catch (error) {

      console.log(error);
      
    }

  }


  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }

      if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && open && formState === "idle") {
        handleSubmit(submit)()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, formState, handleSubmit])

  return (
    <div className="flex w-full">
      <PopoverForm
        title="Raise Dispute"
        open={open}
        setOpen={setOpen}
        width="380px"
        height="200px"
        showCloseButton={formState !== "success"}
        showSuccess={formState === "success"}
        openChild={
          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-2 overflow-y-auto h-[200px] p-3"
          >
            <div className="relative">
              <textarea
                {...register("dispute_cause")}
                autoFocus
                placeholder="Dispute Cause"
                className="h-20 w-full resize-none rounded-t-lg p-3 text-sm outline-none"
                required
              />
            </div>


        <Controller
          control={control}
          name="against_party"
          rules={{ required: "Against Party is required" }}
          render={({ field }) => {
            const selected = field.value;
            const triggerRef = useRef<HTMLDivElement>(null);
            const [triggerWidth, setTriggerWidth] = useState<number>(0);

            useEffect(() => {
              const updateWidth = () => {
                if (triggerRef.current) {
                  setTriggerWidth(triggerRef.current.offsetWidth);
                }
              };

              updateWidth();

              const observer = new ResizeObserver(() => updateWidth());
              if (triggerRef.current) {
                observer.observe(triggerRef.current);
              }

              window.addEventListener("resize", updateWidth);

              return () => {
                window.removeEventListener("resize", updateWidth);
                observer.disconnect();
              };
            }, []);

            return (
              <div className="space-y-1 w-full">
                <label className="form-label">Select Against Party</label>
                <Popover open={isOpen} onOpenChange={setIsOpen}>
                  <PopoverTrigger asChild>
                    <div
                      ref={triggerRef}
                      className="relative w-full cursor-pointer"
                      onClick={() => setIsOpen(true)}
                    >
                      <input
                        type="text"
                        readOnly
                        value={selected || ""}
                        placeholder="Select Against Party"
                        className={cn(
                          "form-input w-full pr-10 text-left cursor-pointer text-sm",
                          "border border-gray-300",
                          "focus:outline-none focus:ring-0 focus-visible:ring-0 ring-0",
                          !selected && "text-gray-400"
                        )}
                      />
                      <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </PopoverTrigger>

                  <PopoverContent
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    className="inner-popover p-0 shadow-md rounded-md overflow-hidden z-50"
                    style={{
                      width: triggerWidth || "100%",
                      maxHeight: "240px",
                    }}
                  >
                    <Command className="w-full ring-0 focus:ring-0 focus-visible:ring-0 outline-none focus:outline-none">
                      <CommandInput
                        placeholder="Search User..."
                        className="px-3 py-2 w-full text-sm bg-white border-none outline-none shadow-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                      />
                      <CommandEmpty className="p-2 text-center text-sm text-gray-500">
                        No User found.
                      </CommandEmpty>
                      <CommandGroup className="overflow-y-auto h-[100px]">
                        {againstPartyList?.map((againstParty, index) => (
                          <CommandItem
                            key={index}
                            value={againstParty}
                            onSelect={(currentValue) => {
                              field.onChange(currentValue);
                              setIsOpen(false);
                            }}
                            className={cn(
                              "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
                              selected === againstParty ? "bg-blue-100" : ""
                            )}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4 text-blue-600",
                                selected === againstParty ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {againstParty}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>

                {errors.against_party && (
                  <p className="form-error mt-1 text-red-500">{errors.against_party.message}</p>
                )}
              </div>
            );
          }}
        />

            {selectedFile ? (
            <div className="space-y-2">
              <p className="text-sm font-medium">Selected File: {selectedFile.name}</p>

              {/* File preview */}
              {selectedFile.type.startsWith('image/') ? (
                <img
                  src={URL.createObjectURL(selectedFile)}
                  alt="Preview"
                  className="max-w-xs max-h-60 rounded border"
                />
              ) : selectedFile.type === 'application/pdf' ? (
                <iframe
                  src={URL.createObjectURL(selectedFile)}
                  className="w-full max-w-xs h-60 border rounded"
                />
              ) : (
                <p className="text-gray-500 text-sm">Preview not available for this file type.</p>
              )}

              {/* Change File Button */}
              <Button type="button" onClick={onFileSubmit} variant="outline">
                Change File
              </Button>
            </div>
          ) : (
            <Button type="button" size={"sm"} className="h-[1.7rem]" onClick={onFileSubmit} variant="default">
              Upload File
            </Button>
          )}

           

            <div className="relative flex h-12 items-center px-[10px]">
              {/* <PopoverFormSeparator /> */}
              <div className="absolute left-0 top-0 -translate-x-[1.5px] -translate-y-1/2">
                <PopoverFormCutOutLeftIcon />
              </div>
              <div className="absolute right-0 top-0 translate-x-[1.5px] -translate-y-1/2 rotate-180">
                <PopoverFormCutOutRightIcon />
              </div>
              <div className="absolute right-28">

              <PopoverFormButton
                loading={formState === "loading"}
                text="Submit"
                type="submit"
                />
                </div>
            </div>
          </form>
        }
        successChild={
          <PopoverFormSuccess
            title="Feedback Received"
            description="Thank you for supporting our project!"
          />
        }
      />
    </div>
  )
}
