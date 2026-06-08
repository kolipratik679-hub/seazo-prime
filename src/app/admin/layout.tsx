'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import AdminHeader from '@/components/AdminHeader';
import RoleSwitcher from '@/components/RoleSwitcher';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Standalone layout for Login page
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center">
        {children}
        <RoleSwitcher />
      </div>
    );
  }

  // Derive header title from current pathname
  const getHeaderTitle = () => {
    if (pathname.includes('/admin/dashboard')) return 'Dashboard Overview';
    if (pathname.includes('/admin/orders/')) return 'Order Details';
    if (pathname.includes('/admin/orders')) return 'Order Management';
    if (pathname.includes('/admin/products')) return 'Product Management';
    if (pathname.includes('/admin/categories')) return 'Category Catalog';
    if (pathname.includes('/admin/cut-types')) return 'Custom Cuts Config';
    if (pathname.includes('/admin/inventory')) return 'Inventory & Batches';
    if (pathname.includes('/admin/customers/')) return 'Customer Statistics';
    if (pathname.includes('/admin/customers')) return 'Customer Database';
    if (pathname.includes('/admin/delivery-zones')) return 'Sectors & Delivery Zones';
    if (pathname.includes('/admin/promotions')) return 'Promotions & Coupons';
    if (pathname.includes('/admin/users')) return 'Staff User Directory';
    if (pathname.includes('/admin/settings')) return 'Business Settings';
    if (pathname.includes('/admin/audit-logs')) return 'Security Audit Trail';
    return 'Admin Panel';
  };

  return (
    <div className="flex h-screen w-screen bg-slate-100 dark:bg-slate-950 overflow-hidden">
      
      {/* Sidebar navigation */}
      <AdminSidebar mobileOpen={mobileSidebarOpen} setMobileOpen={setMobileSidebarOpen} />

      {/* Main content viewport */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader onMenuClick={() => setMobileSidebarOpen(true)} title={getHeaderTitle()} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      <RoleSwitcher />
    </div>
  );
}
