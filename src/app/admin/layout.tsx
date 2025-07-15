import React from 'react';
import { Metadata } from 'next';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Header from '@/components/layout/Header';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import '../globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Invoice Financing',
  description: 'Admin control panel for managing users, disputes, finance, KYC, and more.',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white">
        <ThemeProvider>
          <AuthProvider>
            <div className="flex min-h-screen w-full">
              {/* <AdminSidebar /> */}

              <main className="flex-1 min-w-0 bg-white dark:bg-gray-950">
                <Header />
                <div className="px-6 py-6 max-w-screen-2xl mx-auto">

                  <Toaster/>
                  {children}
                </div>
              </main>
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
