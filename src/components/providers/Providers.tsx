"use client"

import { AuthProvider } from '@/context/AuthContext'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Toaster } from 'react-hot-toast';
import React from 'react'
import dynamic from 'next/dynamic';

const RazorPayProvider = dynamic(() => import("@/components/providers/RazorpayProvider"), {ssr: false});

const Providers = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
    return (
        <div>

            <ErrorBoundary>
                <AuthProvider>
                    <RazorPayProvider>

                        {children}

                    </RazorPayProvider>
                </AuthProvider>
            </ErrorBoundary>
        <Toaster />


        </div>
    )
}

export default Providers