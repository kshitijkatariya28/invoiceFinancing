'use client';

import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { BiLogOut } from 'react-icons/bi';
import { FaBars } from 'react-icons/fa';
import { Bell } from "lucide-react";
import { NotificationService } from '@/services/notification.service';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { NotificationOut } from '@/schemas/notification';

type Notification = {
  id: string;
  title: string;
  message: string;
  sent_at: string;
  is_read: boolean;
  created_at: string;
};

const Header = () => {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [hasUnseen, setHasUnseen] = useState<boolean>(false);

  const handleLogout = async () => {
    try {
      await logout(); 

      const userKey = user?.id || user?.email || 'default';
        const storageKey = `latestNotificationId_${userKey}`

      localStorage.removeItem(storageKey);
      toast.success('Logged out successfully');
      router.push('/auth/login');
    } catch (err: any) {
      console.error('[Header] Logout failed:', err);
      toast.error(err.message || 'Logout failed');
    }
  };

  const getAllNotifications = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await NotificationService.listNotifications();

      console.log("The response we are getting from all notifications", response);

      const notifications = response?.sort((a: NotificationOut, b: NotificationOut) => new Date(b.created_at)?.getTime() - new Date(a.created_at)?.getTime())

      setNotifications(notifications as Notification[]);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {

    if (!user || notifications.length === 0) return;

    const userKey = user?.id || user?.email || 'default';
    const storageKey = `latestNotificationId_${userKey}`


    const storedNotifcationId = localStorage.getItem(storageKey);

    const latestNotification = notifications[0];

    if (!storedNotifcationId && latestNotification) {

      localStorage.setItem(storageKey, latestNotification?.id);
      setHasUnseen(false);
      return;

    }

    if (latestNotification && latestNotification?.id !== storedNotifcationId) {

      setHasUnseen(true)

    } else {

      setHasUnseen(false)

    }

  }, [notifications, user])

  useEffect(() => {

    if (isOpen && notifications?.length > 0) {

          const userKey = user?.id || user?.email || 'default';
          const storageKey = `latestNotificationId_${userKey}`
          const latestNotification = notifications[0];

      localStorage.setItem(storageKey, latestNotification?.id);

      setHasUnseen(false)


    }

  }, [isOpen])



  useEffect(() => {
    getAllNotifications();

  }, []);

  return (
    <header className="bg-gradient-to-r from-purple-700 via-blue-600 to-purple-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-bold">
          JumboFinance
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-sm items-center">
          <Link href="/dashboard/invoices" className="hover:underline">Invoices</Link>

          {(user?.role?.toLowerCase() === "financier" || user?.role?.toLowerCase() === "admin") && (
            <Link href="/dashboard/finance" onClick={() => setMobileMenuOpen(false)}>Finance</Link>
          )}

          {(user?.role?.toLowerCase() === "dispute_manager") && (
            <Link href="/dashboard/settleDisputes" className="hover:underline">Settle Disputes</Link>
          )}

          <Link href="/dashboard/governance" className="hover:underline">Governance</Link>
          <Link href="/dashboard/conversion" className="hover:underline">Conversion</Link>
          <Link href="/dashboard/support" className="hover:underline">Support</Link>

          {/* 🔔 Notifications Popover */}
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <button className="relative focus:outline-none">
                <Bell size={18} />
                {hasUnseen && (
                  <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0">
              <div className="p-3 border-b font-semibold text-gray-800">Notifications</div>
              <div className="max-h-64 overflow-y-auto">
                {loading ? (
                  <p className="p-4 text-sm text-gray-500">Loading...</p>
                ) : notifications.length === 0 ? (
                  <p className="p-4 text-sm text-gray-500">No notifications</p>
                ) : (
                  <ul className="divide-y">
                    {notifications.map((n) => (
                      <li key={n.id} className="p-3 hover:bg-gray-50 cursor-pointer">
                        <p className="text-sm font-medium text-gray-800">{n.title}</p>
                        <p className="text-xs text-gray-600">{n.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(n.created_at).toLocaleString()}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </PopoverContent>
          </Popover>

          {user?.role?.toLowerCase() === 'admin' && (
            <Link href="/dashboard/admin" className="hover:underline">Admin</Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 hover:text-gray-300"
            >
              <BiLogOut />
              <span>Logout</span>
            </button>
          ) : (
            <Link href="/auth/login" className="hover:underline">Login</Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <FaBars />
        </button>
      </div>
    </header>
  );
};

export default Header;

