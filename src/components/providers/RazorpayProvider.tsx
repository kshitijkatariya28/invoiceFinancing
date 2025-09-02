"use client"

import React, { useEffect } from 'react'

const RazorpayProvider = ({children}: {children: React.ReactNode}) => {

    const razorpayId = "razorpay-checkout-js";

    useEffect(() => {

        const script = document.createElement("script");
        script.id = razorpayId;
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;

        document.body.append(script);

    }, [])

  return (
    <div>{children}</div>
  )
}

export default RazorpayProvider