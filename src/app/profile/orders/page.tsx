'use client';

import React from 'react';
import Link from 'next/link';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import { ChevronLeft, ChevronRight, ClipboardList, ShoppingBag, Eye } from 'lucide-react';

export default function CustomerOrdersPage() {
  const { customers, activeCustomerId, orders } = useSeazoStore();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const userOrders = orders.filter((o) => o.customerPhone === customer?.phone);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-4xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex-1 w-full">
        {/* Back Link */}
        <Link
          href="/profile"
          className="mb-6 flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Profile</span>
        </Link>

        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-teal-600" />
          <span>My Orders History</span>
        </h2>

        {userOrders.length === 0 ? (
          /* Empty State */
          <div className="mt-8 flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <ClipboardList className="h-16 w-16 text-slate-200 dark:text-slate-800 mb-4 stroke-[1.2]" />
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">No Orders Placed Yet</h3>
            <p className="mt-2 text-xs text-slate-500 max-w-xs dark:text-slate-400">
              You haven't ordered anything yet. When you buy fresh seafood, it will show up here.
            </p>
            <Link
              href="/"
              className="mt-6 rounded-full bg-teal-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-teal-700"
            >
              Order Seafood Now
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {userOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-slate-900 dark:text-slate-100">
                      {order.id}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {order.createdAt}
                    </span>
                  </div>

                  {/* Items Description */}
                  <p className="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {order.items.map((item) => `${item.name} (${item.weight}, ${item.cutType}) x${item.quantity}`).join(', ')}
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-[10px] text-slate-400">
                    <span>Payment: <strong className="text-slate-600 dark:text-slate-300">{order.paymentMethod}</strong></span>
                    <span>•</span>
                    <span>Total Amount: <strong className="text-slate-800 dark:text-slate-100 font-extrabold">₹{order.total}</strong></span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-slate-50 sm:border-0 pt-3 sm:pt-0">
                  <span className={`rounded-full px-3 py-1 text-[9px] font-black uppercase tracking-wider ${
                    order.status === 'Delivered'
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                      : order.status === 'Cancelled'
                      ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 animate-pulse'
                  }`}>
                    {order.status}
                  </span>

                  <Link
                    href={`/profile/orders/${order.id}`}
                    className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Track Order</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
