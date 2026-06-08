'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import { CheckCircle2, ShoppingBag, ClipboardList, MapPin, Sparkles, Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');
  const { orders } = useSeazoStore();

  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center flex-1 flex flex-col justify-center items-center">
      {/* Big Animated Circle */}
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
        <CheckCircle2 className="h-16 w-16 stroke-[2.5]" />
        <span className="absolute inset-0 rounded-full border border-teal-200 animate-ping opacity-75"></span>
      </div>

      <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-900/30 dark:text-teal-400">
        <Sparkles className="h-3 w-3 fill-teal-600 dark:fill-teal-400" />
        Fresh Catch Secured!
      </span>

      <h2 className="mt-4 text-2xl font-black text-slate-800 dark:text-slate-100 sm:text-3xl">
        Order Placed Successfully!
      </h2>
      <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-md dark:text-slate-400">
        Thank you for ordering with SEAZO. Our delivery partner will reach your sector within 2 hours. Keep your phone ready!
      </p>

      {/* Order Card Detail */}
      {order && (
        <div className="mt-8 w-full rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <div className="flex justify-between items-center border-b border-slate-50 pb-3 dark:border-slate-800 text-xs">
            <div>
              <span className="text-slate-400">Order ID:</span>
              <strong className="ml-1 text-slate-800 dark:text-slate-200 font-extrabold">{order.id}</strong>
            </div>
            <div>
              <span className="text-slate-400">Payment:</span>
              <span className="ml-1 font-bold text-teal-600 dark:text-teal-400">{order.paymentMethod} ({order.paymentStatus})</span>
            </div>
          </div>

          {/* Items Summary */}
          <div className="py-3 border-b border-slate-50 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between">
                <span>{item.name} ({item.weight}, {item.cutType}) <strong className="text-slate-800 dark:text-slate-200">x{item.quantity}</strong></span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Location details */}
          <div className="py-3 border-b border-slate-50 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
            <MapPin className="h-4 w-4 text-rose-500 mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-extrabold text-slate-800 dark:text-slate-200 block">Delivery Location</span>
              <span>{order.address}, {order.sector} (Landmark: {order.landmark})</span>
            </div>
          </div>

          {/* Total */}
          <div className="pt-3 flex justify-between items-center text-sm font-black">
            <span className="text-slate-800 dark:text-slate-200">Total Paid</span>
            <span className="text-slate-900 dark:text-slate-100 text-lg">₹{order.total}</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full justify-center">
        <Link
          href="/profile/orders"
          className="flex items-center justify-center gap-1.5 rounded-full bg-teal-600 px-6 py-2.5 text-xs font-black text-white hover:bg-teal-700 shadow-md transition-colors"
        >
          <ClipboardList className="h-4 w-4" />
          <span>Track Live Delivery</span>
        </Link>
        <Link
          href="/"
          className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-600 border-t-transparent"></div>
        </div>
      }>
        <SuccessPageContent />
      </Suspense>
      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
