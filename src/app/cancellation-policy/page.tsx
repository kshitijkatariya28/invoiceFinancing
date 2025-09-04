// pages/cancellation-policy.tsx
import React from "react";

const CancellationPolicy = () => {
  return (
    <main className="bg-white text-gray-800 min-h-screen px-4 py-10 sm:px-8 lg:px-32">
      <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-8 text-center">
        Cancellation Policy
      </h1>

      <section className="space-y-6 text-justify">
        <p>
          At Block Synergy Technology Limited, we understand the complexity of enterprise-level decisions and strive to
          offer transparent engagement models. As a Deep Tech company delivering customized solutions powered by blockchain,
          AI, IoT, and smart infrastructure, our project execution begins promptly following order confirmation.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Order Cancellation Window</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Cancellations are accepted only if requested within <strong>12 hours</strong> of placing the order.</li>
          <li>If the project has already been assigned to a development, engineering, or deployment team, or if work has begun, the cancellation request will be declined.</li>
          <li>Orders involving <strong>accelerated or express delivery</strong> (e.g., Same Day or Next Day deployment pilots) are non-cancellable once confirmed.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Promotional or Time-Bound Projects</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Orders placed under limited-time programs, partnership offers, or exclusive licensing agreements are non-cancellable.</li>
          <li>This includes services availed during promotional periods (e.g., launch offers, innovation grants, or seasonal discounts).</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Retainer or Subscription-Based Services</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>For services such as infrastructure monitoring, technical consulting, or AI/ML tuning under monthly retainers, billing occurs at the start of each cycle.</li>
          <li>Continuation of service into the next cycle is considered confirmation of client satisfaction with the prior month’s deliverables.</li>
          <li>Mid-cycle cancellations are not eligible for partial refunds or credits.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Payment Adjustment</h2>
        <p>
          If a cancellation is approved within the 12-hour window, the payment made will not be refunded. However, the paid amount can be
          credited toward a future project with Block Synergy, valid for up to <strong>90 days</strong> from the original payment date.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Third-Party Dependencies</h2>
        <p>
          Block Synergy is not responsible for delays or service disruptions caused by third-party providers such as cloud hosting platforms,
          domain registrars, external APIs, or content vendors. Coordination or support services provided to manage these dependencies are billable
          at standard rates.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">Dispute Resolution</h2>
        <p>
          If you believe the delivered service or product does not align with the agreed scope, please report the issue to our support team
          within <strong>24 hours</strong> of delivery. We will conduct an internal review and respond with an appropriate resolution
          based on the findings.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">No Money-Back Guarantee</h2>
        <p>
          Due to the strategic, IP-driven, and tailored nature of our services, Block Synergy Technology Limited does not offer a money-back
          guarantee. All concerns should be raised promptly within 24 hours for review by our delivery and support teams.
        </p>

        <p className="mt-10 text-sm text-gray-500 text-center">
          © Copyright 2021 All rights reserved Block Synergy Technology Limited
        </p>
      </section>
    </main>
  );
};

export default CancellationPolicy;
