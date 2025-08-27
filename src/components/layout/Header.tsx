// 'use client';

// import { useAuth } from '@/hooks/useAuth';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import { toast } from 'react-hot-toast';
// import { BiLogOut } from 'react-icons/bi';
// import { FaBars } from 'react-icons/fa';
// import {Bell} from "lucide-react";
// import { NotificationService } from '@/services/notification.service';

// const Header = () => {
//   const router = useRouter();

//   const { user, logout } = useAuth();
  
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const handleLogout = async () => {
//     try {
//       await logout();
//       toast.success('Logged out successfully');
//       router.push('/auth/login');
//     } catch (err: any) {
//       console.error('[Header] Logout failed:', err);
//       toast.error(err.message || 'Logout failed');
//     }
//   };

//   const getAllNotifications = async(): Promise<void> => {

//     try {
      
//       const response = await NotificationService.listNotifications();

//       console.log("The response we are getting from all notifications is", response);

//     } catch (error) {

//       console.log(error);
      
//     }

//   }

//   useEffect(() => {

//     getAllNotifications();

//   }, [])

//   return (
//     <header className="bg-gradient-to-r from-purple-700 via-blue-600 to-purple-700 text-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
//         {/* Logo / Brand */}
//         <Link href="/" className="text-2xl font-bold">
//           JumboFinance
//         </Link>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex space-x-6 text-sm items-center">
//           <Link href="/dashboard/invoices" className="hover:underline">Invoices</Link>
//           {/* <Link href="/dashboard/disputes" className="hover:underline">Disputes</Link> */}

//            {
//           (user?.role?.toLowerCase() === "financier" || user?.role?.toLowerCase() === "admin")

//           &&

//           <Link href="/dashboard/finance" onClick={() => setMobileMenuOpen(false)}>Finance</Link>

//         }

//         {

//           (user?.role?.toLowerCase() === "dispute_manager") 
//           // (user?.role?.toLowerCase() === "supplier") 

//           &&

//             <Link href="/dashboard/settleDisputes" className="hover:underline">Settle Disputes</Link>
          
//         }
//            {/* {
//           (user?.role?.toLowerCase() === "buyer" || user?.role?.toLowerCase() === "admin")

//           &&

//           <Link href="/dashboard/repayment" onClick={() => setMobileMenuOpen(false)}>Repayment</Link>

//         } */}
//           <Link href="/dashboard/governance" className="hover:underline">Governance</Link>
//           <Link href="/dashboard/conversion" className="hover:underline">Conversion</Link>
//           <Link href="/dashboard/support" className="hover:underline">Support</Link>
//           <Bell size={15}/>
//           {user?.role?.toLowerCase() === 'admin' && (
//             <Link href="/dashboard/admin" className="hover:underline">Admin</Link>
//           )}
//           {/* {user?.role?.toLowerCase() === 'admin' && (
//             <Link href="/admin/fees" className="hover:underline">Fees</Link>
//           )} */}

//           {/* {(user?.role?.toLowerCase() === 'buyer' || user?.role?.toLowerCase() === 'admin') && (
//             <Link href="/dashboard/repayment" className="hover:underline">Repayment</Link>
//           )} */}
//           {user ? (
//             <button
//               onClick={handleLogout}
//               className="flex items-center space-x-1 hover:text-gray-300"
//             >
//               <BiLogOut />
//               <span>Logout</span>
//             </button>
//           ) : (
//             <Link href="/auth/login" className="hover:underline">Login</Link>
//           )}
//         </nav>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-white text-xl"
//           onClick={() => setMobileMenuOpen((prev) => !prev)}
//         >
//           <FaBars />
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-purple-800 px-4 pb-4 text-sm space-y-2">
//           <Link href="/dashboard/invoices" onClick={() => setMobileMenuOpen(false)}>Invoices</Link>

//         {
//           user?.role?.toLowerCase() === "financier" || user?.role?.toLowerCase() === "admin"

//           &&

//           (<Link href="/dashboard/finance" onClick={() => setMobileMenuOpen(false)}>Finance</Link>)

//         }
//           <Link href="/dashboard/governance" onClick={() => setMobileMenuOpen(false)}>Governance</Link>
//           <Link href="/dashboard/support" onClick={() => setMobileMenuOpen(false)}>Support</Link>
//           {user?.role === 'admin' && (
//             <Link href="/dashboard/admin" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
//           )}
//           {user ? (
//             <button
//               onClick={() => {
//                 setMobileMenuOpen(false);
//                 handleLogout();
//               }}
//               className="flex items-center space-x-1 text-left w-full text-white"
//             >
//               <BiLogOut />
//               <span>Logout</span>
//             </button>
//           ) : (
//             <Link href="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
//           )}
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;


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

type Notification = {
  id: string;
  title: string;
  message: string;
  sent_at: string;
  is_read: boolean;
};

const Header = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push('/auth/login');
    } catch (err: any) {
      console.error('[Header] Logout failed:', err);
      toast.error(err.message || 'Logout failed');
    }
  };

  const getAllNotifications = async(): Promise<void> => {
    try {
      setLoading(true);
      const response = await NotificationService.listNotifications();
      setNotifications(response  as Notification[]);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  }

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
          <Popover>
            <PopoverTrigger asChild>
              <button className="relative focus:outline-none">
                <Bell size={18} />
                {notifications.some(n => !n.is_read) && (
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
                        <p className="text-xs text-gray-400 mt-1">{new Date(n.sent_at).toLocaleString()}</p>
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

