'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Fish,
  FolderTree,
  Scissors,
  Warehouse,
  Users,
  MapPin,
  Tag,
  UserCheck,
  Settings,
  History,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export default function AdminSidebar({ mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Products', href: '/admin/products', icon: Fish },
    { name: 'Categories', href: '/admin/categories', icon: FolderTree },
    { name: 'Cut Types', href: '/admin/cut-types', icon: Scissors },
    { name: 'Inventory', href: '/admin/inventory', icon: Warehouse },
    { name: 'Customers', href: '/admin/customers', icon: Users },
    { name: 'Delivery Zones', href: '/admin/delivery-zones', icon: MapPin },
    { name: 'Promotions', href: '/admin/promotions', icon: Tag },
    { name: 'User Management', href: '/admin/users', icon: UserCheck },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
    { name: 'Audit Logs', href: '/admin/audit-logs', icon: History },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100 dark:bg-slate-950">
      {/* Brand Logo */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 font-black text-xl text-teal-400 tracking-tight">
          <Fish className="h-6 w-6 stroke-[3] fill-teal-950" />
          <span>SEAZO ADMIN</span>
        </Link>
        {setMobileOpen && (
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen?.(false)}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white dark:hover:bg-slate-900/60'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile Toggle */}
      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center font-bold text-teal-400 border border-slate-700">
            PA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Pratik Admin</p>
            <p className="text-[10px] text-slate-500 truncate">pratik@seazo.in</p>
          </div>
          <Link href="/admin/login" className="text-slate-400 hover:text-rose-400 transition-colors" title="Log Out">
            <LogOut className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 border-r border-slate-800 flex-shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Overlay) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileOpen?.(false)} />
          <aside className="relative flex w-64 max-w-xs flex-col animate-slide-in h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
