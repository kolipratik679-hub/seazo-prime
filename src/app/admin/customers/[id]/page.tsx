'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import { ChevronLeft, User, Mail, Phone, MapPin, ShoppingBag, IndianRupee, Calendar, ClipboardList } from 'lucide-react';
import Link from 'next/link';

export default function AdminCustomerDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { customers, orders } = useSeazoStore();

  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">Customer Not Found</h2>
        <p className="text-xs text-slate-400 mt-2">The customer ID does not exist.</p>
        <Link href="/admin/customers" className="mt-4 inline-block rounded-lg bg-teal-600 px-4 py-2 text-xs font-bold text-white">
          Back to Directory
        </Link>
      </div>
    );
  }

  // Calculate dynamic stats based on actual orders
  const customerOrders = orders.filter((o) => o.customerPhone === customer.phone);
  const dynamicSpend = customerOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => router.push('/admin/customers')}
        className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Customers list</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Profile info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-2xl font-black mb-3">
                {customer.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-205">{customer.name}</h3>
              <span className="text-[10px] text-teal-650 bg-teal-50 px-2 py-0.5 rounded-full mt-1.5 font-bold">
                Registered Customer
              </span>
            </div>

            <div className="mt-6 space-y-3.5 text-xs text-slate-655 dark:text-slate-400 border-t pt-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="truncate">{customer.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-slate-400" />
                <span>+91 {customer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Registered Member</span>
              </div>
            </div>

            {/* Address List */}
            <div className="mt-6 border-t pt-4 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Delivery Address</span>
              <div className="mt-3 flex gap-2 text-xs">
                <MapPin className="h-4 w-4 text-rose-500 flex-shrink-0" />
                <div>
                  <strong className="text-slate-700 dark:text-slate-300 block">{customer.addresses[0]?.sector}</strong>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">{customer.addresses[0]?.address}</p>
                  <span className="text-[9px] text-slate-400 block mt-1">Landmark: {customer.addresses[0]?.landmark}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Stats & Order History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Stats cards */}
          <div className="grid grid-cols-3 gap-4">
            
            {/* Revenue */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Lifetime Spend</span>
              <div className="flex items-center gap-1.5 mt-2">
                <IndianRupee className="h-5 w-5 text-rose-500" />
                <strong className="text-lg font-black text-slate-900 dark:text-slate-100">₹{dynamicSpend}</strong>
              </div>
            </div>

            {/* Orders */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Total Orders</span>
              <div className="flex items-center gap-1.5 mt-2">
                <ShoppingBag className="h-5 w-5 text-teal-650" />
                <strong className="text-lg font-black text-slate-900 dark:text-slate-100">{customerOrders.length}</strong>
              </div>
            </div>

            {/* Last order date */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Last Order</span>
              <div className="flex items-center gap-1.5 mt-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                <strong className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{customer.lastOrderDate}</strong>
              </div>
            </div>

          </div>

          {/* Orders History list */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider border-b pb-3 dark:border-slate-800 flex items-center gap-1.5">
              <ClipboardList className="h-4 w-4 text-teal-600" />
              Customer Orders History
            </h3>

            {customerOrders.length === 0 ? (
              <p className="text-xs text-slate-450 py-6 text-center">No orders recorded for this customer account.</p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                {customerOrders.map((order) => (
                  <div key={order.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/orders/${order.id}`} className="font-black text-teal-600 hover:text-teal-700">
                          {order.id}
                        </Link>
                        <span className="text-[10px] text-slate-400">{order.createdAt}</span>
                      </div>
                      <p className="mt-1.5 font-semibold text-slate-600 dark:text-slate-400">
                        {order.items.map((it) => `${it.name} (${it.weight}) x${it.quantity}`).join(', ')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6">
                      <div className="text-right">
                        <span className="font-black block text-slate-900 dark:text-slate-100">₹{order.total}</span>
                        <span className="text-[10px] text-slate-400">{order.paymentMethod}</span>
                      </div>

                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider border ${
                        order.status === 'Delivered'
                          ? 'bg-teal-50 border-teal-200 text-teal-750 dark:bg-teal-950/40 dark:text-teal-400'
                          : order.status === 'Cancelled'
                          ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                          : 'bg-amber-50 border-amber-205 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                      }`}>
                        {order.status}
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
