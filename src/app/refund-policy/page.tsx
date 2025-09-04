// pages/refund-policy.tsx
import React from "react";

const RefundPolicy = () => {
  return (
    <main className="bg-white text-gray-800 min-h-screen px-4 py-10 sm:px-8 lg:px-32">
      <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-8 text-center">
        Refund Policy
      </h1>

      <section className="space-y-6 text-justify">
        <p>
          Thank you for choosing Block Synergy Technology Limited as your trusted partner in digital transformation. 
          As a purpose-driven Deep Tech company integrating blockchain, AI, IoT, and advanced infrastructure, we are 
          committed to delivering high-impact, customized solutions that drive innovation and operational excellence.
        </p>

        <p>
          Due to the highly specialized, consultative, and IP-sensitive nature of our services, we maintain the following 
          refund policy to ensure clarity and mutual understanding.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Eligibility for Refund</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Refunds may be considered only if the project has not been initiated and no technical work or deliverables have been started.</li>
          <li>Requests must be submitted within <strong>5 calendar days</strong> of the initial payment.</li>
          {/* <li>All refund requests must be emailed to <a className="text-blue-600 underline" href="mailto:info@blocksynergytech.com">info@blocksynergytech.com</a> with supporting documentation, including proof of payment and a detailed reason for the request.</li> */}
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Non-Refundable Conditions</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Refunds will not be issued once discovery, architecture planning, or technical implementation has begun.</li>
          <li>Consulting sessions, technical assessments, or solution design engagements are non-refundable once delivered.</li>
          <li>Any delays or issues resulting from client-side dependencies, including unavailable documentation, feedback delays, or scope changes, do not qualify for refunds.</li>
          <li>Payments made toward proprietary technology access, pilot deployments, or intellectual property usage are non-refundable.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Refund Processing</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>All refund requests are evaluated within 7 business days of receipt.</li>
          <li>If approved, refunds will be processed to the original payment method within 15 to 30 business days.</li>
          <li>Refund amounts may be subject to deductions including processing fees, administrative charges, and third-party service costs.</li>
        </ul>

        <p className="mt-10 text-sm text-gray-500 text-center">
          © Copyright 2021 All rights reserved Block Synergy Technology Limited
        </p>
      </section>
    </main>
  );
};

export default RefundPolicy;
