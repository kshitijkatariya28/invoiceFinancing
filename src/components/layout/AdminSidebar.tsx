'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Users', path: '/admin/users' },
  { label: 'KYC', path: '/admin/kyc' },
  { label: 'Disputes', path: '/admin/disputes' },
  { label: 'Finance', path: '/admin/finance' },
  { label: 'ERP', path: '/admin/erp' },
  { label: 'Fee', path: '/admin/fee' },
  { label: 'Webhook', path: '/admin/webhook' },
  { label: 'Token', path: '/admin/token' },
  { label: 'Limits', path: '/admin/limits' },
  { label: 'Bank', path: '/admin/bank' },
  { label: 'Audits', path: '/admin/audits' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isActive = (path: string) => pathname!.startsWith(path);

  return (
    <aside className="hidden md:flex md:flex-col bg-gray-100 dark:bg-gray-900 w-64 h-screen shadow-md border-r border-gray-200 dark:border-gray-800">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">Admin Panel</span>
        <button onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {navItems.map(({ label, path }) => (
            <li key={path}>
              <Link
                href={path}
                className={`block px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(path)
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-white'
                    : 'text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
        &copy; {new Date().getFullYear()} InvoiceFin | Admin
      </div>
    </aside>
  );
}
