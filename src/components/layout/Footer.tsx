'use client';

import Link from 'next/link';
import { FaTwitter, FaLinkedin, FaTelegramPlane } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-blue-600 to-purple-700 text-white py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Section 1: Brand */}
        <div>
          <h2 className="text-xl font-bold mb-2">JumboFinance</h2>
          <p className="text-sm text-gray-200">
            Empowering global supply chains with blockchain-based invoice financing and secure B2B liquidity.
          </p>
        </div>

        {/* Section 2: Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="text-sm space-y-1">
            <li>
              <Link href="/dashboard/invoices" className="hover:underline">Invoices</Link>
            </li>
            <li>
              <Link href="/dashboard/finance" className="hover:underline">Finance</Link>
            </li>
            <li>
              <Link href="/dashboard/governance" className="hover:underline">Governance</Link>
            </li>
            <li>
              <Link href="/dashboard/support" className="hover:underline">Support</Link>
            </li>
          </ul>
        </div>

        {/* Section 3: Social + Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Connect With Us</h3>
          <div className="flex space-x-4 mb-3">
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-white hover:text-gray-300 text-xl" />
            </a>
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer">
              <FaTelegramPlane className="text-white hover:text-gray-300 text-xl" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="text-white hover:text-gray-300 text-xl" />
            </a>
          </div>
          <p className="text-sm text-gray-200">support@jumbofinance.io</p>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-500 pt-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} JumboFinance. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
