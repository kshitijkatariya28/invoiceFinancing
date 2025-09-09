'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { InvoiceService } from '@/services/invoice.service';
import { CreatedPaymentDetails, InvoiceOut } from '@/schemas/invoice';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { DateTime } from 'luxon';
import moment from 'moment-timezone';
import { FaChevronDown, FaChevronCircleUp, FaChevronUp } from "react-icons/fa";
import PopoverFormFeedbackExample from '@/components/ui/DisputeForm';
import DisputeForm from '@/components/ui/DisputeForm';
import { UserService } from '@/services/user.service';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';



export default function InvoiceDetailPage() {
  // const { invoiceId } = useParams();
  const params = useParams();
  const invoiceId = params!.invoiceId as string;

  const router = useRouter();
  const { user } = useAuth();

  const [invoice, setInvoice] = useState<InvoiceOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isMarkingPaid, setIsMarkingPaid] = useState(false);
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [isMarkingFunded, setIsMarkingFunded] = useState(false);

  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const [showFractionModal, setShowFractionModal] = useState<boolean>(false);

  const [isFractionalizing, setIsFractionalizing] = useState<boolean>(false);

  const [fractionInput, setFractionInput] = useState<string>();
  const [againstPartyList, setAgainstPartyList] = useState<string[] | null>(null);

  const [isDisputeRaised, setIsDisputeRaised] = useState<boolean>(false);

  const [showTxModal, setShowTxModal] = useState(false);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'fiat' | ''>('');
  const [createdPaymentDetails, setCreatedPaymentDetails] = useState<CreatedPaymentDetails | null>(null);





  // const [markAsPaidExpired , setMarkAsPaidExpired] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    amount: '',
    due_date: '',
    description: '',
    payment_terms: '',
    delivery_proof_link: '',
    invoice_number: '',
  });


  const convertDate = (userDate: string): string | void => {
    try {
      const guess = moment.tz.guess();
      const localMoment = moment.utc(userDate).tz(guess);

      let abbr = localMoment.zoneAbbr();
      const isGeneric = /^[-+]\d{2}/.test(abbr);

      if (isGeneric) {
        const fullName = new Intl.DateTimeFormat('en-US', {
          timeZone: guess,
          timeZoneName: 'long',
        })
          .formatToParts(localMoment.toDate())
          .find((p) => p.type === 'timeZoneName')?.value;

        if (fullName) {

          abbr = convertFullNameToAbbreveation(fullName);
        }
      }

      const formatted = `${localMoment.format('DD/MM/YYYY, HH:mm:ss')} ${abbr}`;
      // console.log("Formatted time is", formatted);

      return formatted;
    } catch (error) {
      console.log("Error in convertDate:", error);
    }
  };

  const convertFullNameToAbbreveation = (fullName: string): string => {

    return fullName
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()

  }

      const fetchInvoice = async () => {
      try {
        if (typeof invoiceId === 'string') {
          const data = await InvoiceService.getInvoiceById(invoiceId);

          console.log("Single invoice data is", data);

          setInvoice(data);


          setFormData({
            amount: String(data.amount),
            due_date: data.due_date.split('T')[0],
            description: data.description || '',
            payment_terms: data.payment_terms || '',
            delivery_proof_link: data.delivery_proof_link || '',
            invoice_number: data.invoice_number || '',
          });

          localStorage.setItem(invoiceId, data.status);

          if (data?.finance_fractions === data?.total_fractions) {

            localStorage.removeItem(`Fractionise-${invoiceId}`)

          }

        } else {
          throw new Error('Invalid invoice ID');
        }
      } catch (err: any) {
        const msg = err?.message || 'Failed to fetch invoice';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {


    const fetchAllRolesList = async () => {

      try {

        const response = await UserService.getAllRoles();

        console.log("The response we are getting from all the roles api is", response);

        const usernameList = response?.map((role) => role.username);

        setAgainstPartyList(usernameList!);

      } catch (error) {

        console.log(error);

      }

    }



    // const checkExpiryForBuyer = () => {

    //     const confirmedTime = localStorage.getItem("confirmedTime");

    //     const date = new Date();

    //     const currentTime = date.getTime();

    //     const expiryTime = (confirmedTime!  + 2 * 60000);

    //     if(+currentTime! > +expiryTime){

    //       setTimeout(() => {

    //         setMarkAsPaidExpired(true);

    //       }, 2000)


    //     }


    // }

    fetchInvoice();
    fetchAllRolesList();

    // if(invoice?.status?.toLowerCase() === "confirmed" ){

    //   checkExpiryForBuyer()

    // }


  }, [invoiceId]);



  const handleDelete = async () => {
    if (!invoice) return;
    if (!confirm('Are you sure you want to delete this invoice?')) return;

    try {
      await InvoiceService.deleteInvoice(invoice.id);
      toast.success('Invoice deleted');
      router.push('/dashboard/invoices');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete invoice');
    }
  };

  const handleUpdate = async () => {
    if (!invoice) return;

    try {
      const payload = {
        amount: parseFloat(formData.amount),
        due_date: formData.due_date,
        description: formData.description,
        payment_terms: formData.payment_terms,
        delivery_proof_link: formData.delivery_proof_link,
        invoice_number: formData.invoice_number,
      };

      const updated = await InvoiceService.updateInvoice(invoice.id, payload);
      setInvoice(updated);
      setEditing(false);
      toast.success('Invoice updated');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update invoice');
    }
  };

  const handleTransition = async (action: 'submit' | 'confirm' | 'mark-paid') => {
    if (!invoice) return;

    try {
      if (action === "submit") setIsSubmitting(true);
      else if (action === "confirm") setIsConfirming(true);
      else if (action === "mark-paid") setIsMarkingPaid(true);

      console.log("It is here and action is", action)

      const updated = await InvoiceService.transitionStatus(invoice.id, action, invoice?.amount);
      setInvoice(updated);

      // if(action === "confirm"){

      //   const now = new Date();

      //   const currentTime = now.getTime();

      //   localStorage.setItem("confirmedTime", currentTime?.toString());

      // }

      toast.success(`Invoice ${action.replace('-', ' ')} successful`);
    } catch (err: any) {
      toast.error(err.message || `Failed to ${action} invoice`);
    } finally {
      if (action === "submit") setIsSubmitting(false);
      else if (action === "confirm") setIsConfirming(false);
      else if (action === "mark-paid") setIsMarkingPaid(false);
    }
  };

  const handleTokenize = async () => {
    try {
      setIsTokenizing(true);
      const response = await InvoiceService.tokenizeInvoice(invoice?.id!);
      if (!response) {
        toast.error("Failed To Tokenize The Invoice");
        return;
      }
      setInvoice(response);
      toast.success("Invoice Tokenized Successfully");

      setTimeout(() => {

        router.push(`/dashboard/invoices/${invoiceId}/invoiceFinance/createInvoiceFinance`);

      }, 1000)
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsTokenizing(false);
    }
  };

  const handleMarkingFunded = async () => {
    try {
      setIsMarkingFunded(true);
      const response = await InvoiceService.markInvoiceFunded(invoice?.id!);
      if (!response) {
        toast.error("Failed To Mark Invoice as Funded");
        return;
      }
      setInvoice(response);
      toast.success("Invoice Financed Successfully");
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsMarkingFunded(false);
    }
  };

  const handleFractionalize = async () => {
    try {
      setIsFractionalizing(true);

      if (!fractionInput || isNaN(Number(fractionInput)) || Number(fractionInput) <= 0) {
        toast.error("Enter a valid number");
        return;
      }

      const response = await InvoiceService.fractionaliseInvoice(invoice?.id!, Number(fractionInput));

      console.log("The response we are getting is in fractionalised", response);

      if (!response) {

        toast.error("Failed To Fractionlised Invoice");
        return;

      }

      toast.success("Invoice Fractionalized Successfully");

      // localStorage.setItem(invoiceId as string, "fractionised");
      localStorage.setItem(`Fractionise-${invoiceId as string}`, "fractionised");

      setTimeout(() => {

        router.push(`/dashboard/invoices/${invoiceId}/invoiceFinance/createInvoiceFinance`)

      }, 1000);




    } catch (error: any) {
      toast.error(error?.message || "Failed to fractionalize token");
    } finally {
      setIsFractionalizing(false);
      setShowFractionModal(false);

    }
  };

  const hadleFiatPayment = async (): Promise<void> => {

    try {

    if(typeof window === undefined) return;


      const createdPaymentResponse = await InvoiceService.makeFiatPaymentOfInvoice(invoiceId as string);

      console.log("The response we are getting from make fiat payment of invoice is", createdPaymentResponse);
      setCreatedPaymentDetails(createdPaymentResponse as CreatedPaymentDetails);

      if (!createdPaymentResponse) {

        toast.error("Failed To Create Payment");
        return;

      }

      const options = {
        key: 'rzp_test_RBWRbp93HBQ3Co',
        amount: createdPaymentResponse?.amount,
        currency: 'INR',
        name: 'Block Synergy',
        description: 'Invoice Settlement',
        order_id: createdPaymentResponse?.order_id,
        handler: async function () {

        const verifyPaymentResponse = await InvoiceService.verifyPaymentOfInvoice(createdPaymentResponse?.order_id);
        
        console.log("The verify payment response i am getting is", verifyPaymentResponse);

        await fetchInvoice();
        

        //   if (verifyResult.success) {
        //     alert("Payment Successful!");
        //   } else {
        //     alert("Payment Verification Failed");
        //   }
        },
        
      };

      setShowPaymentModal(false);

      //razorpay changes

      const razorPay = new (window as any).Razorpay(options);

      razorPay.open();


    } catch (error) {

      console.log(error);
      throw error;

    }

  }

  const handlePayment = async (paymentMethod: "crypto" | "fiat" | ""): Promise<void> => {

    try {

      // if(user?.kyc_status?.toString()?.toLowerCase() === "pending"){

      //   toast.error("Please Complete Your KYC First");
      //   return;

      // }

      if (!paymentMethod) {

        toast.error("Please Provide Payment Method");
        return;

      }

      if (paymentMethod === "crypto") {

        await handleTransition("mark-paid");

      } else if (paymentMethod === "fiat") {

        console.log("The payment method is fiat");

        await hadleFiatPayment()



      }

    } catch (error: any) {

      console.log(error);

      toast.error(error.message || error?.response?.data?.detail);


    }finally {

      setPaymentMethod("");
      setShowPaymentModal(false);

    }

  }




  if (loading) return <p className="text-center mt-8">Loading invoice...</p>;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;
  if (!invoice) return <p className="text-center mt-8">Invoice not found.</p>;


  return (
    <div className="max-w-4xl mx-auto px-4 py-6">

      <div className='flex justify-between items-center'>

        <h1 className="text-2xl font-semibold mb-4">Invoice Details</h1>

        {/* {
          user?.role?.toLowerCase() === "supplier" &&

          <Link href={`/dashboard/invoices/${invoiceId}/invoiceFinance/getAllFinances`}>
          <h1 className="text-2xl font-semibold mb-4">Invoice Finance Details</h1>
        </Link>
        } */}


      </div>
      {!editing ? (
        <>
          <div className="grid gap-4 border rounded-md p-4 bg-white shadow text-wrap">
            <Detail label="Invoice ID" value={invoice.id} />
            <Detail label="Supplier" value={invoice.supplier_name} />
            <Detail label="Buyer" value={invoice.buyer_name} />
            {/* <Detail label="Financer ID" value={invoice.financier_id} /> */}
            <Detail label="Amount" value={`${invoice.amount} ${invoice.currency}`} />
            <Detail label="Due Date" value={convertDate(invoice.due_date) as string} />
            <Detail label="Status" value={invoice?.status} />
            <Detail label="Invoice Number" value={invoice.invoice_number || '-'} />
            <Detail label="Payment Terms" value={invoice.payment_terms || '-'} />
            <Detail label="Delivery Proof Link" value={invoice.delivery_proof_link || '-'} />
            {invoice.description && <Detail label="Description" value={invoice.description} />}
            {/* {invoice.tx_hash && <Detail label="Tx Hash" value={invoice.tx_hash} />} */}
            {invoice.tx_hash && typeof invoice.tx_hash === "string" && (
              <Detail label="Tx Hash" value={invoice.tx_hash} />
            )}

            {/* {invoice.tx_hash && typeof invoice.tx_hash === "object" && (
    <div className="flex flex-col gap-2">
      <div className="font-medium text-gray-600">Transaction Hashes</div>
      <Accordion type="multiple" className="w-full">
        {Object.entries(invoice.tx_hash).map(([key, hash]) => (
          <AccordionItem key={key} value={key}>
            <AccordionTrigger className="capitalize">
              {key.replaceAll('_', ' ')}
            </AccordionTrigger>
            <AccordionContent>
              <Link
                href={`https://protojumbo.jumbochain.org/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {hash?.toString().slice(0, 10)}...{hash?.toString().slice(-10)}
              </Link>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )} */}

            {invoice.tx_hash && typeof invoice.tx_hash === "object" && (
              <div className="flex flex-col sm:flex-row">
                <div className="font-medium text-gray-600 w-40">Transaction Hashes</div>
                <button
                  onClick={() => setShowTxModal(true)}
                  className="text-blue-600 underline cursor-pointer text-left"
                >
                  View Transaction Hashes
                </button>
              </div>
            )}


            <Detail label="Created At" value={convertDate(invoice.created_at) as string} />
            <Detail label="Updated At" value={convertDate(invoice.updated_at) as string} />

            {

              // (user?.role?.toLowerCase() === "supplier" && invoice?.status?.toLowerCase() === "tokenized")
              (user?.role?.toLowerCase() === "supplier" && (invoice?.finance_status?.toLowerCase() === "requested" || invoice?.finance_status?.toLowerCase() === "bidding") || ((invoice?.status?.toLowerCase() === "tokenized" || invoice?.status?.toLowerCase() === "partially funded") && +invoice?.total_fractions! > 0))

              &&
              (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-blue-600 underline w-fit"
              >
                <span>
                  More Details
                </span>
                {isExpanded ? <FaChevronUp className='transition-transform duration-300 mt-1' /> : <FaChevronDown className='transition-transform duration-300 mt-1' />}
              </button>

              )

            }


            {isExpanded && user?.role?.toLowerCase() === "supplier" && (
              <Link href={`/dashboard/invoices/${invoiceId}/invoiceFinance/getAllFinances`}>
                <h1 className="text-2xl font-semibold mb-4">Invoice Finance Details</h1>
              </Link>
            )}

          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            {
              ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && invoice.status?.toLowerCase() === "draft")

              &&
              <Button onClick={() => setEditing(true)}>Edit</Button>

            }
            {

              ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && invoice.status?.toLowerCase() === "draft")

              &&
              <Button variant="destructive" onClick={handleDelete}>Delete</Button>

            }
            {
              (user?.role?.toLowerCase() === "supplier" && invoice?.status?.toLowerCase() === "draft")

              &&
              <Button disabled={isSubmitting} onClick={() => handleTransition('submit')}>{isSubmitting ? "Submitting" : "Submit"}</Button>

            }

            {
              ((user?.role?.toLowerCase() === "buyer" || user?.role?.toLowerCase() === "admin") && invoice.status?.toLowerCase() === "submitted")

              &&
              <Button disabled={isConfirming} onClick={() => handleTransition('confirm')}>{isConfirming ? "Confirming" : "Confirm"}</Button>

            }
            {
              // ((user?.role?.toLowerCase() === "buyer" || user?.role?.toLowerCase() === "admin") && (invoice?.status?.toLowerCase() === "settled_supplier" || invoice?.status?.toLowerCase() === "partially funded") || (user?.role?.toLowerCase() === "buyer" && invoice?.status?.toLowerCase() === "tokenized" && +invoice?.total_fractions! > 0 && invoice.status?.toLowerCase() !== "paid"))
              (((user?.role?.toLowerCase() === "buyer" || user?.role?.toLowerCase() === "admin") && (invoice?.status?.toLowerCase() === "settled_supplier" || invoice?.status?.toLowerCase() === "partially funded")) || (user?.role?.toLowerCase() === "buyer" && invoice?.status?.toLowerCase() === "tokenized" && invoice?.paid_amounts?.length > 0))

              &&
              // <Button disabled={isMarkingPaid} onClick={() => handleTransition('mark-paid')}>{isMarkingPaid ? "Marking Paid" : "Mark as Paid"}</Button>
              <Button disabled={isMarkingPaid} onClick={() => setShowPaymentModal(true)}>{isMarkingPaid ? "Marking Paid" : "Mark as Paid"}</Button>

            }
            {
              ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && invoice?.status?.toLowerCase() === "confirmed")

              &&
              <Button disabled={isTokenizing} onClick={handleTokenize}>{isTokenizing ? "Tokenizing" : "Tokenize"}</Button>

            }

            {
              // ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && (invoice?.status?.toLowerCase() === "confirmed" || invoice?.status?.toLowerCase() === "tokenized" || invoice?.status?.toLowerCase() === "paid") && invoice?.remaining_fractions !== 0)
              ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && (invoice?.status?.toLowerCase() === "tokenized") && invoice?.finance_fractions !== invoice?.total_fractions)


              &&
              <Link href={`/dashboard/invoices/${invoiceId}/invoiceFinance/createInvoiceFinance`}>
                <Button>Request Financing</Button>
              </Link>

            }

            {/* {
              ((user?.role?.toLowerCase() === "financier" || user?.role?.toLowerCase() === "admin") && invoice?.status?.toLowerCase() !== "financed")

              &&
              <Button disabled={isMarkingFunded} onClick={handleMarkingFunded}>Mark Funded</Button>


            } */}
            {
              ((user?.role?.toLowerCase() === "supplier" || user?.role?.toLowerCase() === "admin") && (invoice?.status?.toLowerCase() === "confirmed"))

              &&

              <Button onClick={() => setShowFractionModal(true)}>
                Fractionalize Token
              </Button>


            }
            {/* {

              (invoice?.status?.toLowerCase() !== "confirmed" && invoice?.dispute_status === 0)

              &&

              (<div className='flex items-center justify-center'>

                <DisputeForm invoiceId={invoiceId! as string} againstPartyList={againstPartyList!}/>

              </div>)

            } */}

            {
              (() => {
                const statusOrder = [
                  "draft",
                  "submitted",
                  "confirmed",
                  "tokenized",
                  "financed",
                  "settled_supplier",
                  "paid",
                ];

                const currentStatus = invoice?.status?.toLowerCase();
                const settledIndex = statusOrder.indexOf("settled_supplier");
                const currentIndex = statusOrder.indexOf(currentStatus || "");

                const isEligibleStatus = currentIndex >= settledIndex;
                // const isNotConfirmed = currentStatus !== "confirmed";
                const isNoDispute = invoice?.dispute_status === 0;

                return isEligibleStatus && isNoDispute && (
                  <div className='flex items-center justify-center'>
                    <DisputeForm invoiceId={invoiceId! as string} againstPartyList={againstPartyList!} />
                  </div>
                );
              })()
            }

            {

              (invoice?.status?.toLowerCase() !== "draft" && invoice?.dispute_status === 1)

              &&

              <Link href={`/dashboard/disputes/${invoice?.dispute_id}`}>

                <Button>Dispute Details</Button>

              </Link>


            }




            {showFractionModal && (
              <div className="fixed inset-0 bg-black/40 bg-opacity-50 z-50 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-lg font-semibold mb-4">Fractionalize Token</h2>

                  <label className="block mb-2">Number of Fractions</label>
                  <Input
                    type="number"
                    value={fractionInput}
                    onChange={(e) => setFractionInput(e.target.value)}
                    placeholder="e.g. 10"
                  />

                  <div className="flex justify-end gap-4 mt-6">
                    <Button variant="outline" onClick={() => setShowFractionModal(false)}>Cancel</Button>
                    <Button onClick={handleFractionalize} disabled={isFractionalizing}>
                      {isFractionalizing ? 'Processing...' : 'Submit'}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {showPaymentModal && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md animate-fade-in">
                  <h2 className="text-xl font-semibold mb-4 text-center">Select Payment Method</h2>

                  <div className="flex justify-between gap-4 mb-6">
                    <div
                      onClick={() => setPaymentMethod('crypto')}
                      className={`flex-1 cursor-pointer border-2 rounded-lg px-6 py-4 text-center transition-all duration-200 ${paymentMethod === 'crypto'
                          ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-400'
                          : 'border-gray-300 hover:border-blue-400'
                        }`}
                    >
                      <span className="font-medium text-lg">Crypto</span>
                    </div>

                    <div
                      onClick={() => setPaymentMethod('fiat')}
                      className={`flex-1 cursor-pointer border-2 rounded-lg px-6 py-4 text-center transition-all duration-200 ${paymentMethod === 'fiat'
                          ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-400'
                          : 'border-gray-300 hover:border-blue-400'
                        }`}
                    >
                      <span className="font-medium text-lg">Fiat</span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowPaymentModal(false);
                        setPaymentMethod('');
                      }}
                    >
                      Cancel
                    </Button>

                    <Button
                      onClick={() => { handlePayment(paymentMethod) }}
                      disabled={isMarkingPaid}
                    >
                      {isMarkingPaid ? "Marking..." : "Submit"}
                    </Button>
                  </div>
                </div>
              </div>
            )}





          </div>
        </>
      ) : (
        <div className="space-y-4 bg-white border rounded-md p-4 shadow">
          <Input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="Amount"
          />
          <Input
            type="date"
            value={formData.due_date}
            onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
            placeholder="Due Date"
          />
          <Input
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description"
          />
          <Input
            value={formData.payment_terms}
            onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
            placeholder="Payment Terms"
          />
          <Input
            value={formData.delivery_proof_link}
            onChange={(e) => setFormData({ ...formData, delivery_proof_link: e.target.value })}
            placeholder="Delivery Proof Link"
          />
          <Input
            value={formData.invoice_number}
            onChange={(e) => setFormData({ ...formData, invoice_number: e.target.value })}
            placeholder="Invoice Number"
          />
          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <Dialog open={showTxModal} onOpenChange={setShowTxModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Transaction Hashes</DialogTitle>
            <DialogDescription>
              These are the blockchain transactions associated with this invoice.
            </DialogDescription>
          </DialogHeader>

          <Accordion type="multiple" className="w-full mt-4">
            {Object.entries(invoice.tx_hash).map(([key, hash]) => (
              <AccordionItem key={key} value={key}>
                <AccordionTrigger className="capitalize">
                  {key.replaceAll('_', ' ')}
                </AccordionTrigger>
                <AccordionContent>
                  <Link
                    href={`https://protojumbo.jumbochain.org/tx/${hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline break-words"
                  >
                    {hash?.toString().slice(0, 10)}...{hash?.toString().slice(-10)}
                  </Link>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="flex justify-end mt-6">
            <DialogClose asChild>
              <button
                className="text-sm text-gray-600 hover:text-gray-800 underline"
                onClick={() => setShowTxModal(false)}
              >
                Close
              </button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="font-medium text-gray-600 w-40">{label}</div>

      {

        (label === "Delivery Proof Link") ?
          <Link className="text-gray-800" target='_blank' href={value}>{"Document IPFS Link"}</Link>

          :
          (label === "Tx Hash") ?

            <Link className="text-gray-800" target='_blank' href={`https://protojumbo.jumbochain.org/tx/0x${value}`}>{`0x${value?.slice(0, 7)}...${value?.slice(37)}`}</Link>
            :
            <div className="text-gray-800">{value}</div>

      }
    </div>
  );
}


