import axios from "axios";

export const openRazorpayCheckout = async () => {
  // Step 1: Get Razorpay order ID from your backend
//   const res = await axios.post("https://your-backend.com/create-order", {
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ amount: 50000 }) // amount in paise (500.00 INR)
//   });

//   const data = await res.json(); // Expect { order_id: 'order_xyz' }

// const data = res?.data;

//   console.log("the data we are getting is", data);

  

  // Step 2: Configure Razorpay Checkout options
  const options = {
    key: 'rzp_test_RBWRbp93HBQ3Co',
    amount: 100, // Same amount (paise)
    currency: 'INR',
    name: 'Blocksynergy Technical Limited',
    description: 'Test Transaction',
    // order_id: data.order_id,
    order_id: "order_RCERjGzrRX9t1p",
    handler: async function (response: any) {
      // Step 3: On payment success, verify signature with your backend
    //   const verifyRes = await fetch("https://your-backend.com/verify-payment", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(response),
    //   });

    //   const verifyResult = await verifyRes.json();
    //   if (verifyResult.success) {
    //     alert("Payment Successful!");
    //   } else {
    //     alert("Payment Verification Failed");
    //   }
    },
    prefill: {
      name: 'John Doe',
      email: 'john@example.com',
      contact: '9876543210',
    },
    theme: {
      color: '#3399cc',
    },
  };

  // Step 4: Open Razorpay Checkout
  const razorpay = new (window as any).Razorpay(options);
  razorpay.open();
};
