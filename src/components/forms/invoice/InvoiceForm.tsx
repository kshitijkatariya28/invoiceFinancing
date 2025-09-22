'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { InvoiceService } from '@/services/invoice.service';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import axios from 'axios';

import { useAuth } from '@/hooks/useAuth';
import { UserService } from '@/services/user.service';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { FxService } from '@/services/fx.service';

const invoiceSchema = z.object({
  // buyer_id: z.string().uuid({ message: 'Buyer ID is required' }),
  buyer_name: z.string({ message: 'Buyer Name is required' }),
  // financier_id: z.string().uuid({ message: 'Financer ID is required' }),
  amount: z.number().positive({ message: 'Amount must be positive' }),
  currency: z.string().min(1, 'Currency is required'),
  due_date: z.string().min(1, 'Due date is required'),
  invoice_number: z.string().min(1, 'Invoice Number is required'),
  description: z.string().optional(),
  payment_terms: z.string().min(1, 'Payment Terms are required'),

});

type InvoiceFormValues = z.infer<typeof invoiceSchema>;

interface InvoiceFormProps {
  defaultValues?: Partial<InvoiceFormValues>;
  onSuccess?: () => void;
}

interface CurrencyType {

  code: string;
  name: string;
  type: string;

}

export const InvoiceForm = ({ defaultValues, onSuccess }: InvoiceFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    control
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues,
  });

  const [submitError, setSubmitError] = useState<string | null>(null);
  // const [ipfsLink, setIpfsLink] = useState<string | null>(null);
  // const [ipfsHash, setIpfsHash] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  // const [fileFormData, setFileFormData] = useState<FormData | null>(null);

  const [buyerList, setBuyerList] = useState<string[] | null>(null);

  const [currencyList, setCurrencyList] = useState<string[] | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [isCurrencyOpen, setIsCurrencyOpen] = useState<boolean>(false);

  const { user } = useAuth();


  const onSubmit = async (data: InvoiceFormValues) => {
    setSubmitError(null);

    console.log("the user object is", user)

    console.log("Is it here??")
    try {

      // let ipfsLink = null;
      // let ipfsHash = null;

      // // Upload the file only when the form is valid and being submitted
      // if (!selectedFile) {

      //   toast.error("Please Upload The Invoice As Proof");
      //   return;

      // }
      // const formData = new FormData();
      // formData.append("file", selectedFile);

      // console.log("The file details are", selectedFile);

      // const uploadRequest = await axios.post("/api/ipfs", formData);
      // const uploadResult = uploadRequest.data;
      // ipfsLink = uploadResult.url;
      // ipfsHash = uploadResult.cid;

      // console.log("File uploaded to IPFS:", { ipfsLink, ipfsHash });

      // if (!ipfsHash || !ipfsLink) {

      //   toast.error("Failed To Upload Invoice");
      //   return;

      // }

      // const payload = {
      //   buyer_name: data.buyer_name,
      //   // financier_id: data.financier_id,
      //   amount: data.amount,
      //   currency: data.currency,
      //   issue_date: new Date().toISOString().split("T")[0],
      //   due_date: data.due_date,
      //   invoice_number: data.invoice_number,
      //   description: data.description,
      //   payment_terms: data.payment_terms,
      //   file: fileFormData!
      //   // delivery_proof_link: ipfsLink as string,
      //   // ipfs_hash: ipfsHash as string,
      //   // supplier_wallet_address: user?.wallet_address?.toString(),
      //   // buyer_wallet_address: "0xF95dBc34324327F189Bfb567d6FC7aC923bCeaf8",
      //   // finance_requested: true,
      // };

      // console.log("The payload we are getting is", payload)

      if (!selectedFile) {

        toast.error("Please provide the invoice proof");
        return;

      }

      const formData = new FormData();
      formData.append("buyer_name", data.buyer_name);
      formData.append("amount", String(data.amount));
      formData.append("currency", data.currency);
      formData.append("issue_date", new Date().toISOString().split("T")[0]);
      formData.append("due_date", data.due_date);
      formData.append("invoice_number", data.invoice_number);
      formData.append("description", data.description || "");
      formData.append("payment_terms", data.payment_terms || "");
      formData.append("file", selectedFile!);

      const response = await InvoiceService.createInvoice(formData);

      console.log("the response we are getting from creating an invoice is", response)

      if (response) {
        toast.success('Invoice created successfully');
        reset();
        onSuccess?.();
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to create invoice';
      setSubmitError(message);
      toast.error(message);
    }
  };


  const handleFileUpload = async (): Promise<void> => {

    try {


      const element = document.createElement("input");
      element.setAttribute("type", "file");
      element.setAttribute("accept", "application/pdf, image/png, image/jpg, image/jpeg, text/plain");
      element.addEventListener("change", async () => {

        if (element.files && element.files?.length > 0) {

          const file = element?.files?.[0];
          console.log("file we are getting is", file);

          setSelectedFile(file)
          // const formData = new FormData();
          // formData.append("file", file);
          // setFileFormData(formData);

        }

      })

      element.click();


    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    const fetchAllBuyer = async (): Promise<void> => {

      try {

        const buyers = await UserService.getAllBuyers();

        console.log("the buyer we are getting is", buyers);

        const buyerList = buyers?.map((buyer) => buyer?.username);

        console.log("the buyer list we are getting is", buyerList);

        // setBuyerList(prev => [...(prev ?? []), ...(buyerList ?? [])]);
        setBuyerList(buyerList as string[])

      } catch (error: any) {

        console.log(error);

        toast.error(error?.nessage);

      }

    }
    const fetchAllSupportedCurrencies = async (): Promise<void> => {

      try {

        const response = await FxService.getAllSupportedCurrencies();

        console.log("the currencies  we are getting is", response?.data);

        const currencyList = response?.data?.map((currency: CurrencyType) => currency?.code);

        console.log("The currency list we are getting is", currencyList);

        setCurrencyList(currencyList);

      } catch (error: any) {

        console.log(error);

        toast.error(error?.nessage);

      }

    }

    fetchAllBuyer()
    fetchAllSupportedCurrencies();

  }, [])

  return (

    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* <div>
          <label className="form-label">Buyer ID</label>
          <input {...register('buyer_id')} className="form-input" />
          {errors.buyer_id && <p className="form-error">{errors.buyer_id.message}</p>}
        </div> */}
        {/* 
        <div>
          <label className="form-label">Financier ID</label>
          <input {...register('financier_id')} className="form-input" />
          {errors.financier_id && <p className="form-error">{errors.financier_id.message}</p>}
        </div> */}


        {/* 
        <Controller
          control={control}
          name="buyer_id"
          rules={{ required: "Buyer is required" }}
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
                <label className="form-label">Buyer</label>
                <Popover open={isOpen} onOpenChange={setIsOpen}>
                  <PopoverTrigger asChild>
                    <div
                      ref={triggerRef}
                      className="relative w-full outline-none focus:outline-none"
                      onClick={() => setIsOpen(true)}
                    >
                      <input
                        type="text"
                        readOnly
                        value={selected || ""}
                        placeholder="Select buyer"
                        className={cn(
                          "form-input w-full pr-10 text-left cursor-pointer",
                          !selected && "text-gray-400",
                          "focus:outline-none focus:ring-0 focus-visible:ring-0 ring-0 border-gray-300"
                        )}
                      />
                      <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </PopoverTrigger>

                  <PopoverContent
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    className="p-0  shadow-md rounded-md overflow-hidden z-50"
                    style={{
                      width: triggerWidth || "100%",
                      maxHeight: "240px",
                    }}
                  >
                    <Command>
                      <CommandInput
                        placeholder="Search buyer..."
                         className="px-3 py-2 focus:ring-0 focus:outline-none focus-visible:ring-0 ring-0 border-none shadow-none"
                        autoFocus
                      />
                      <CommandEmpty className="p-2 text-center text-sm text-gray-500">
                        No buyer found.
                      </CommandEmpty>
                      <CommandGroup>
                        {buyerList?.map((buyer) => (
                          <CommandItem
                            key={buyer}
                            value={buyer}
                            onSelect={(currentValue) => {
                              field.onChange(currentValue);
                              setIsOpen(false);
                            }}
                            className={cn(
                              "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
                              selected === buyer ? "bg-blue-100" : ""
                            )}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4 text-blue-600",
                                selected === buyer ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {buyer}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>

                {errors.buyer_id && (
                  <p className="form-error mt-1">{errors.buyer_id.message}</p>
                )}
              </div>
            );
          }}
        /> */}

        <Controller
          control={control}
          name="buyer_name"
          rules={{ required: "Buyer is required" }}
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
                <label className="form-label">Select Buyer</label>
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
                        placeholder="Select buyer"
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
                    className="p-0 shadow-md rounded-md overflow-hidden z-50 overflow-y-auto"
                    style={{
                      width: triggerWidth || "100%",
                      maxHeight: "240px",
                    }}
                  >
                    <Command className="w-full ring-0 focus:ring-0 focus-visible:ring-0 outline-none focus:outline-none">
                      <CommandInput
                        placeholder="Search buyer..."
                        className="px-3 py-2 w-full text-sm bg-white border-none outline-none shadow-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                      />
                      <CommandEmpty className="p-2 text-center text-sm text-gray-500">
                        No buyer found.
                      </CommandEmpty>
                      <CommandGroup>
                        {buyerList?.map((buyer, index) => (
                          <CommandItem
                            key={index}
                            value={buyer}
                            onSelect={(currentValue) => {
                              field.onChange(currentValue);
                              setIsOpen(false);
                            }}
                            className={cn(
                              "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
                              selected === buyer ? "bg-blue-100" : ""
                            )}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4 text-blue-600",
                                selected === buyer ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {buyer}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>

                {errors.buyer_name && (
                  <p className="form-error mt-1">{errors.buyer_name.message}</p>
                )}
              </div>
            );
          }}
        />


        <div>
          <label className="form-label">Amount</label>
          <input type="number" step="0.0001" {...register('amount', { valueAsNumber: true })} className="form-input" />
          {errors.amount && <p className="text-red-500">{errors.amount.message}</p>}
        </div>

        {/* <div>
          <label className="form-label">Currency</label>
          <input {...register('currency')} className="form-input" />
          {errors.currency && <p className="form-error">{errors.currency.message}</p>}
        </div> */}


        {/* <Controller
  control={control}
  name="currency"
  rules={{ required: "Currency is required" }}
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
        <label className="form-label">Select Currency</label>
        <Popover open={isCurrencyOpen} onOpenChange={setIsCurrencyOpen}>
          <PopoverTrigger asChild>
            <div
              ref={triggerRef}
              className="relative w-full cursor-pointer"
              onClick={() => setIsCurrencyOpen(true)}
            >
              <input
                type="text"
                readOnly
                value={selected || ""}
                placeholder="Select currency"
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
            className="p-0 shadow-md rounded-md overflow-hidden z-50"
            style={{
              width: triggerWidth || "100%",
              maxHeight: "240px",
            }}
          >
            <Command className="w-full ring-0 focus:ring-0 focus-visible:ring-0 outline-none focus:outline-none">
              <CommandInput
                placeholder="Search currency..."
                className="px-3 py-2 w-full text-sm bg-white border-none outline-none shadow-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
              />
              <CommandEmpty className="p-2 text-center text-sm text-gray-500">
                No currency found.
              </CommandEmpty>
              <CommandGroup className="h-[150px] overflow-y-auto">
                {currencyList?.map((currency, index) => (
                  <CommandItem
                    key={index}
                    value={currency}
                    onSelect={(currentValue) => {
                      field.onChange(currentValue);
                      setIsCurrencyOpen(false);
                    }}
                    className={cn(
                      "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
                      selected === currency ? "bg-blue-100" : ""
                    )}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4 text-blue-600",
                        selected === currency ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {currency}
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>

        {errors.currency && (
          <p className="form-error mt-1">{errors.currency.message}</p>
        )}
      </div>
    );
  }}
/> */}

        <Controller
          control={control}
          name="currency"
          rules={{ required: "Currency is required" }}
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
                <label className="form-label">Select Currency</label>
                <Popover open={isCurrencyOpen} onOpenChange={setIsCurrencyOpen}>
                  <PopoverTrigger asChild>
                    <div
                      ref={triggerRef}
                      className="relative w-full cursor-pointer"
                      onClick={() => setIsCurrencyOpen(true)}
                    >
                      <input
                        type="text"
                        readOnly
                        value={selected || ""}
                        placeholder="Select currency"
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
                    className="p-0 shadow-md rounded-md overflow-hidden z-50 overflow-y-auto"
                    style={{
                      width: triggerWidth || "100%",
                      maxHeight: "240px",
                    }}
                  >
                    <Command className="w-full ring-0 focus:ring-0 focus-visible:ring-0 outline-none focus:outline-none">
                      <CommandInput
                        placeholder="Search currency..."
                        className="px-3 py-2 w-full text-sm bg-white border-none outline-none shadow-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                      />
                      <CommandEmpty className="p-2 text-center text-sm text-gray-500">
                        No currency found.
                      </CommandEmpty>
                      <CommandGroup>
                        {currencyList?.map((currency, index) => (
                          <CommandItem
                            key={index}
                            value={currency}
                            onSelect={(currentValue) => {
                              field.onChange(currentValue);
                              setIsCurrencyOpen(false);
                            }}
                            className={cn(
                              "cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center",
                              selected === currency ? "bg-blue-100" : ""
                            )}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4 text-blue-600",
                                selected === currency ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {currency}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>

                {errors.currency && (
                  <p className="form-error mt-1">{errors.currency.message}</p>
                )}
              </div>
            );
          }}
        />






        <div>
          <label className="form-label">Invoice Number</label>
          <input {...register('invoice_number')} className="form-input" />
          {errors.invoice_number && <p className="form-error">{errors.invoice_number.message}</p>}
        </div>

        <div>
          <label className="form-label">Due Date</label>
          <input type="date" {...register('due_date')} className="form-input" />
          {errors.due_date && <p className="form-error">{errors.due_date.message}</p>}
        </div>

        <div>
          <label className="form-label">Payment Terms</label>
          <input {...register('payment_terms')} className="form-input" />
          {errors.payment_terms && <p className="form-error">{errors.payment_terms.message}</p>}
        </div>
        {/* <div>


            <label className="form-label">Invoice Proof</label>

          <Button disabled={!!selectedFile} type='button' onClick={() => handleFileUpload()} variant={"default"}>Upload File</Button>

        </div> */}

        <div>
          <label className="form-label">Invoice Proof</label>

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
              <Button type="button" onClick={handleFileUpload} variant="outline">
                Change File
              </Button>
            </div>
          ) : (
            <Button type="button" onClick={handleFileUpload} variant="default">
              Upload File
            </Button>
          )}

        </div>


        <div>
          <label className="form-label">Description (Optional)</label>
          <textarea {...register('description')} className="form-textarea" />
          {errors.description && <p className="form-error">{errors.description.message}</p>}
        </div>

        {submitError && <p className="form-error">{submitError}</p>}

        <div className='flex items-center justify-center'>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="border border-black rounded-2xl cursor-pointer w-[10rem] h-[2.3rem]"
          >
            {isSubmitting ? 'Submitting...' : 'Create Invoice'}
          </Button>
        </div>
      </form>


    </>


  );
};
