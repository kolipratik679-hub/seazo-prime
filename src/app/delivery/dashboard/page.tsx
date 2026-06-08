'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { Bike, CheckCircle, XCircle, Clock, ClipboardList, Coins, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DeliveryDashboardPage() {
  const { deliveryJobs, orders } = useSeazoStore();

  // राहुल डिलीवरी (Rahul Delivery, ID: db-1)
  const myJobs = deliveryJobs.filter((j) => j.deliveryBoyId === 'db-1');

  const totalJobs = myJobs.length;
  const completedJobs = myJobs.filter((j) => j.status === 'Completed').length;
  const failedJobs = myJobs.filter((j) => j.status === 'Failed').length;
  const activeJobs = myJobs.filter((j) => j.status === 'Assigned' || j.status === 'Out For Delivery').length;

  // Calculate Cash Collected (from completed COD jobs)
  const cashCollected = myJobs
    .filter((j) => j.status === 'Completed')
    .reduce((sum, j) => {
      const order = orders.find((o) => o.id === j.orderId);
      if (order && order.paymentMethod === 'COD') {
        return sum + order.total;
      }
      return sum;
    }, 0);

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 flex items-center gap-1">
          <Bike className="h-5 w-5 text-amber-500" />
          <span>Delivery Partner Console</span>
        </h2>
        <p className="text-[10px] text-slate-400 mt-0.5">Real-time logistics, dispatch, and OTP tracking</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        
        {/* Today's Jobs */}
        <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm dark:bg-slate-900 dark:border-slate-800 text-center">
          <span className="text-[9px] text-slate-400 font-bold uppercase block">Today's Jobs</span>
          <strong className="text-xl font-black text-slate-800 dark:text-slate-100 block mt-2">{totalJobs}</strong>
        </div>

        {/* Completed */}
        <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm dark:bg-slate-900 dark:border-slate-800 text-center">
          <span className="text-[9px] text-teal-650 font-bold uppercase block">Completed</span>
          <strong className="text-xl font-black text-teal-600 dark:text-teal-400 block mt-2">{completedJobs}</strong>
        </div>

        {/* Failed */}
        <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm dark:bg-slate-900 dark:border-slate-800 text-center">
          <span className="text-[9px] text-rose-500 font-bold uppercase block">Failed</span>
          <strong className="text-xl font-black text-rose-600 dark:text-rose-455 block mt-2">{failedJobs}</strong>
        </div>

      </div>

      {/* Cash Collected card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-805 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">COD Cash Collected</span>
          <strong className="text-2xl font-black text-teal-600 dark:text-teal-450 block mt-1">₹{cashCollected}</strong>
          <span className="text-[9px] text-slate-450 block mt-0.5">Please deposit at warehouse tonight</span>
        </div>
        <div className="rounded-full bg-teal-50 p-3 text-teal-650 dark:bg-teal-950/40 dark:text-teal-400">
          <Coins className="h-6 w-6" />
        </div>
      </div>

      {/* Call To Action: Active Jobs */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200 block">Assigned Deliveries</span>
            <span className="text-[10px] text-slate-400">{activeJobs} active deliveries pending</span>
          </div>
          <Link
            href="/delivery/jobs"
            className="flex items-center gap-1 rounded-full bg-amber-500 text-white px-4 py-2 text-xs font-black hover:bg-amber-600 shadow-sm transition-colors"
          >
            <span>View Jobs</span>
            <ArrowRight className="h-4 w-4 stroke-[3]" />
          </Link>
        </div>
      </div>

    </div>
  );
}
