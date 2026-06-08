'use client';

import React from 'react';
import Link from 'next/link';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  IndianRupee,
  ChevronRight,
  TrendingUp,
  Calendar
} from 'lucide-react';

export default function ProfilePage() {
  const { customers, activeCustomerId, orders } = useSeazoStore();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const userOrders = orders.filter((o) => o.customerPhone === customer?.phone);

  const totalSpend = userOrders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.total : 0), 0);
  const completedOrders = userOrders.filter((o) => o.status === 'Delivered').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-4xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex-1 w-full">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
          My Account
        </h2>

        {customer ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            
            {/* Left Profile details */}
            <div className="md:col-span-1 space-y-6">
              
              {/* Profile Card */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-2xl font-black mb-3">
                  {customer.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{customer.name}</h3>
                <span className="text-[10px] text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded-full mt-1.5">
                  Silver Seafood Member
                </span>

                <div className="mt-6 w-full space-y-3 text-left text-xs text-slate-600 dark:text-slate-400 border-t border-slate-50 pt-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>+91 {customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>Last Order: {customer.lastOrderDate}</span>
                  </div>
                </div>
              </div>

              {/* Addresses Card */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2 dark:border-slate-800">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  Saved Addresses
                </h4>
                <div className="mt-3 space-y-3">
                  {customer.addresses.map((addr) => (
                    <div key={addr.id} className="text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300 block">{addr.sector}</span>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{addr.address}</p>
                      <span className="text-[10px] text-slate-400 block mt-1">Landmark: {addr.landmark}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right stats and orders list */}
            <div className="md:col-span-2 space-y-6">
              
              {/* Statistics Row */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Total Orders Card */}
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex items-center gap-4">
                  <div className="rounded-full bg-teal-50 p-3 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Total Orders</span>
                    <strong className="text-2xl font-black text-slate-800 dark:text-slate-100">{userOrders.length}</strong>
                    <span className="text-[9px] text-slate-400 block mt-0.5">({completedOrders} completed)</span>
                  </div>
                </div>

                {/* Lifetime Spend Card */}
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex items-center gap-4">
                  <div className="rounded-full bg-rose-50 p-3 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
                    <IndianRupee className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Lifetime Spend</span>
                    <strong className="text-2xl font-black text-slate-800 dark:text-slate-100">₹{totalSpend}</strong>
                    <span className="text-[9px] text-slate-400 block mt-0.5">AOV: ₹{userOrders.length > 0 ? Math.round(totalSpend / userOrders.length) : 0}</span>
                  </div>
                </div>

              </div>

              {/* Recent Orders Card */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-50 pb-3 dark:border-slate-800">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">
                    Recent Orders
                  </h4>
                  <Link
                    href="/profile/orders"
                    className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 flex items-center"
                  >
                    <span>View All</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>

                {userOrders.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-xs text-slate-400">No orders placed yet.</p>
                  </div>
                ) : (
                  <div className="mt-4 divide-y divide-slate-50 dark:divide-slate-800">
                    {userOrders.slice(0, 3).map((order) => (
                      <div key={order.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-extrabold text-xs text-slate-800 dark:text-slate-200">
                            {order.id}
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {order.createdAt.split(' ')[0]} | {order.items.length} Seafood Item{order.items.length > 1 ? 's' : ''}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <span className="text-xs font-black block text-slate-950 dark:text-slate-100">
                              ₹{order.total}
                            </span>
                            <span className="text-[9px] text-slate-400 block mt-0.5">
                              {order.paymentMethod}
                            </span>
                          </div>

                          <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${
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
                            className="rounded-full bg-slate-50 p-1.5 text-slate-400 hover:text-teal-600 dark:bg-slate-800 dark:hover:text-teal-400"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        ) : (
          <div className="mt-6 text-center py-10">
            <p className="text-xs text-slate-500">Failed to load customer profile details.</p>
          </div>
        )}
      </main>

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
