// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { FinanceService } from '@/services/finance.service';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';
// import { FinanceBidOut } from '@/schemas/finance';
// import { InvoiceService } from '@/services/invoice.service';

// import { useAuth } from '@/hooks/useAuth';

// export default function CreateSimpleBidPage() {
//   const router = useRouter();

//   const {user} = useAuth();

//   // const { financeId }: { financeId: string } = useParams();
//   const params = useParams();

//   const financeId = params!.financeId as string;
//   // const [financeId, setFinanceId] = useState('');
//   const [amount, setAmount] = useState('');
//   const [description, setDescription] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [financeDetails, setFinanceDetails] = useState<FinanceBidOut | null>(null);

//   const handleCryptoBidSubmit = async (payment_method: string) => {
//     if (!financeId || !amount.trim() || !description.trim()) {
//       toast.error('Please fill all fields correctly');
//       return;
//     }

//     if (+amount >= financeDetails!.amount_offered) {

//       toast.error("Bid amount cannot be equal or greater than invoice amount");
//       return;

//     }

//     setLoading(true);


//     try {
//       const response = await FinanceService.createSimpleBid({
//         finance_id: financeId,
//         amount,
//         description,
//         payment_method
//       });

//       if(!response){

//         toast.error("Failed To Create Bid");
//         return;

//       }

//       toast.success(`Bid created successfully!`);
//       router.push(`/dashboard/finance`);
//     } catch (error: any) {
//       toast.error(error.message || 'Failed to create bid');
//     } finally {
//       setLoading(false);
//     }
//   };
//   const handleFiatBidSubmit = async (payment_method: string) => {

//     if(typeof window === undefined) return;

//     if (!financeId || !amount.trim() || !description.trim()) {
//       toast.error('Please fill all fields correctly');
//       return;
//     }

//     if (+amount >= financeDetails!.amount_offered) {

//       toast.error("Bid amount cannot be equal or greater than invoice amount");
//       return;

//     }

//     setLoading(true);


//     console.log("The payment")

//     try {
//       const response = await FinanceService.createSimpleBid({
//         finance_id: financeId,
//         amount,
//         description,
//         payment_method

//       });


//       const options = {
//         key: 'rzp_test_RBWRbp93HBQ3Co',
//         amount: amount,
//         currency: 'INR',
//         name: 'Block Synergy',
//         description: 'Invoice Settlement',
//         order_id: response?.order_id,
//         handler: async function () {

//           const verifyPaymentResponse = await FinanceService.verifyAcceptedBidPayment(response?.order_id as string);

//           console.log("The verify payment response i am getting is", verifyPaymentResponse);


//           if (!verifyPaymentResponse) {

//             toast.error("Failed To Place Bid");
//             return;

//           }

//           toast.success(`Bid created successfully!`);
//           router.push(`/dashboard/finance`);
//         },

//       };

//       // console.log("The response we are getting from creating bid is", response);

//       //razorpay changes

//       const razorPay = new (window as any).Razorpay(options);

//       razorPay.open()


//     } catch (error: any) {
//       toast.error(error.message || 'Failed to create bid');
//     } finally {
//       setLoading(false);
//       setAmount("");
//       setDescription("");
//     }
//   };

//   const fetchFinanceDetails = async (): Promise<void> => {

//     try {

//       const financeDetails = await FinanceService.getFinanceDetails(financeId);

//       console.log("The finance details are", financeDetails);

//       setFinanceDetails(financeDetails as FinanceBidOut);

//     } catch (error) {

//       console.log(error);

//     }

//   }

//   const handleSubmit = async (): Promise<void> => {

//     try {

//       //  if(user?.kyc_status?.toString()?.toLowerCase() === "pending"){

//       //   toast.error("Please Complete Your KYC First");
//       //   return;

//       // }

//       const paymentMethod: "crypto" | "fiat" = financeDetails?.disbursement_mode as "crypto" | "fiat";

//       console.log("The payment method we are getting is", paymentMethod);

//       if (paymentMethod === "crypto") {

//         await handleCryptoBidSubmit(paymentMethod);

//       } else if (paymentMethod === "fiat") {

//         console.log("The payment method is fiat");
//         await handleFiatBidSubmit(paymentMethod)

//       }



//     } catch (error) {

//       console.log(error);

//     }

//   }

//   useEffect(() => {

//     fetchFinanceDetails();

//   }, [financeId])

//   return (
//     <div className="max-w-xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-6">Create Bid</h1>

//       <div className="space-y-4">
//         {/* <div>
//           <label>Finance ID</label>
//           <Input
//             value={financeId}
//             onChange={(e) => setFinanceId(e.target.value)}
//             placeholder="Enter Finance ID"
//           />
//         </div> */}

//         <div>
//           <label>Amount</label>
//           <Input
//             type="number"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             placeholder="Enter Bid Amount"
//           />
//         </div>

//         <div>
//           <label>Description</label>
//           <Input
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="Bid Description"
//           />
//         </div>

//         <Button onClick={handleSubmit} disabled={loading}>
//           {loading ? 'Submitting...' : 'Create Bid'}
//         </Button>
//       </div>
//     </div>
//   );
// }



'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FinanceService } from '@/services/finance.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { FinanceBidOut } from '@/schemas/finance';
import { InvoiceService } from '@/services/invoice.service';
import { useAuth } from '@/hooks/useAuth';

export default function CreateSimpleBidPage() {
  const router = useRouter();
  const { user } = useAuth();
  const params = useParams();
  const financeId = params!.financeId as string;

  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [financeDetails, setFinanceDetails] = useState<FinanceBidOut | null>(null);

  const [showFiatModal, setShowFiatModal] = useState(false);
  const [pendingFiatPayment, setPendingFiatPayment] = useState(false);

  const handleCryptoBidSubmit = async (payment_method: string) => {
    if (!financeId || !amount.trim() || !description.trim()) {
      toast.error('Please fill all fields correctly');
      return;
    }

    if (+amount >= financeDetails!.amount_offered) {
      toast.error("Bid amount cannot be equal or greater than invoice amount");
      return;
    }

    setLoading(true);

    try {
      const response = await FinanceService.createSimpleBid({
        finance_id: financeId,
        amount,
        description,
        payment_method
      });

      if (!response) {
        toast.error("Failed To Create Bid");
        return;
      }

      toast.success(`Bid created successfully!`);
      router.push(`/dashboard/finance`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create bid');
    } finally {
      setLoading(false);
    }
  };

  const handleFiatBidSubmit = async (payment_method: string) => {
    if (typeof window === undefined) return;

    if (!financeId || !amount.trim() || !description.trim()) {
      toast.error('Please fill all fields correctly');
      return;
    }

    if (+amount >= financeDetails!.amount_offered) {
      toast.error("Bid amount cannot be equal or greater than invoice amount");
      return;
    }

    setLoading(true);

    try {
      const response = await FinanceService.createSimpleBid({
        finance_id: financeId,
        amount,
        description,
        payment_method
      });

      const options = {
        key: 'rzp_test_RBWRbp93HBQ3Co',
        amount: amount,
        currency: 'INR',
        name: 'Block Synergy',
        description: 'Invoice Settlement',
        order_id: response?.order_id,
        handler: async function () {
          const verifyPaymentResponse = await FinanceService.verifyAcceptedBidPayment(response?.order_id as string);

          if (!verifyPaymentResponse) {
            toast.error("Failed To Place Bid");
            return;
          }

          toast.success(`Bid created successfully!`);
          router.push(`/dashboard/finance`);
        },
      };

      const razorPay = new (window as any).Razorpay(options);
      razorPay.open();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create bid');
    } finally {
      setLoading(false);
      setAmount("");
      setDescription("");
    }
  };

  const fetchFinanceDetails = async (): Promise<void> => {
    try {
      const financeDetails = await FinanceService.getFinanceDetails(financeId);
      setFinanceDetails(financeDetails as FinanceBidOut);
    } catch (error) {
      console.log(error);
    }
  };

  const handleFiatModalConfirm = async () => {
    setShowFiatModal(false);
    setPendingFiatPayment(true);
    await handleFiatBidSubmit("fiat");
    setPendingFiatPayment(false);
  };

  const handleFiatModalCancel = () => {
    setShowFiatModal(false);
  };

  const handleSubmit = async (): Promise<void> => {
    try {
      const paymentMethod: "crypto" | "fiat" = financeDetails?.disbursement_mode as "crypto" | "fiat";

      if (paymentMethod === "crypto") {
        await handleCryptoBidSubmit(paymentMethod);
      } else if (paymentMethod === "fiat") {
        setShowFiatModal(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFinanceDetails();
  }, [financeId]);

  return (
    <>
      {showFiatModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40  z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Escrow Confirmation</h2>
            <p className="mb-4">
              The amount will be held in our escrow account. If your bid is not accepted,
              the funds will be returned. Do you want to continue?
            </p>
            <div className="flex justify-end space-x-4">
              <Button onClick={handleFiatModalCancel} variant="outline">Cancel</Button>
              <Button onClick={handleFiatModalConfirm} disabled={pendingFiatPayment}>
                {pendingFiatPayment ? "Processing..." : "Yes, Continue"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Create Bid</h1>

        <div className="space-y-4">
          <div>
            <label>Amount</label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter Bid Amount"
            />
          </div>

          <div>
            <label>Description</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Bid Description"
            />
          </div>

          <Button onClick={handleSubmit} disabled={loading || !amount || !description}>
            {loading ? 'Submitting...' : 'Create Bid'}
          </Button>
        </div>
      </div>
    </>
  );
}
