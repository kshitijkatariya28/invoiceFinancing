'use client';

import { Button } from '@/components/ui/Button';
import { openRazorpayCheckout } from '@/services/razorpay.service';
import { AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function LandingPage() {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Example logic to simulate error boundary or fetch checks
    try {
      // Future fetch/init logic
    } catch (err) {
      console.error('Landing page failed to load:', err);
      setHasError(true);
    }
  }, []);

  if (hasError) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-red-600">
        <AlertCircle size={48} />
        <h2 className="text-xl font-semibold mt-4">Oops! Something went wrong.</h2>
        <p className="mt-2 text-sm text-gray-500">Please try refreshing the page or contact support.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white min-h-screen">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-blue-600 dark:text-blue-400">
          Empowering Invoice Financing with Blockchain
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A secure, transparent, and efficient platform for suppliers, buyers, and financiers to manage invoices and funding.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/auth/signup">
            <span className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition">
              Get Started
            </span>
          </Link>
          <Link href="/dashboard">
            <span className="inline-block border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md transition dark:hover:bg-blue-900">
              View Dashboard
            </span>
          </Link>

            {/* <Button onClick={openRazorpayCheckout}>Open Razorpay</Button> */}

        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="p-6 rounded-lg shadow hover:shadow-md transition bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">KYC & Compliance</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Robust identity verification and document management with role-based access.
            </p>
          </div>
          <div className="p-6 rounded-lg shadow hover:shadow-md transition bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Smart Contract Driven</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Blockchain-powered settlement, dispute resolution, and escrow services.
            </p>
          </div>
          <div className="p-6 rounded-lg shadow hover:shadow-md transition bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Multi-Role Dashboard</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Role-specific views for admins, buyers, suppliers, and financiers with real-time insights.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-blue-600 text-white py-12 text-center">
        <h2 className="text-2xl font-bold">Ready to digitize your invoice financing?</h2>
        <p className="mt-2 text-sm">Join the next-gen finance revolution today.</p>
        <div className="mt-4 flex items-center justify-center flex-col gap-5">
          <Link href="/auth/signup">
            <span className="inline-block bg-white text-blue-600 px-6 py-3 rounded-md hover:bg-gray-100 transition">
              Create Your Account
            </span>
          </Link>

          <div className='flex items-center justify-between flex-col sm:flex-row gap-5 sm:gap-10 w-full max-w-4xl md:max-w-5xl mx-8 md:mx-0'>
            <span className='mt-5 sm:mt-0'>© Copyright 2021 All rights reserved Block Synergy Technology Limited</span>
            <ul className='list-none flex items-center justify-center flex-col sm:flex-row gap-2'>

                <Link href={"/refund-policy"}>
                <li className='cursor-pointer text-[15px] text-gray-300 hover:text-white transition ease-in-out duration-300'>Refund Policy</li>
                </Link>
                <Link href={"/cancellation-policy"}>
                <li className='cursor-pointer text-[15px] text-gray-300 hover:text-white transition ease-in-out duration-300'>Cancellation Policy</li>
                </Link>
                <Link href={"/privacy-policy"}>
                 <li className='cursor-pointer text-[15px] text-gray-300 hover:text-white transition ease-in-out duration-300'>Privacy Policy</li>
                </Link>

            </ul>

          </div>

        </div>
      </section>
    </div>
  );
}
