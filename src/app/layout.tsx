import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { ReactNode } from 'react';
import { Toaster } from "react-hot-toast";
import "../app/globals.css";
import { AuthProvider } from '@/context/AuthContext';
import RazorpayProvider from '@/components/providers/RazorpayProvider';

// export const metadata: Metadata = {
//   title: 'Invoice Financing Platform',
//   description: 'Manage invoices, financing, risk, and settlements with blockchain-backed security.',
//   icons: {
//     icon: '/favicon.ico',
//   },
//   viewport: 'width=device-width, initial-scale=1',
//   themeColor: '#ffffff',
// };

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-900 dark:text-white">
        <ErrorBoundary>

          <AuthProvider>

          <RazorpayProvider>
              {children}
            
            </RazorpayProvider>              

          </AuthProvider>
        </ErrorBoundary>
        <Toaster />
      </body>
    </html>
  );
}
