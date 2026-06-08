'use client';

import React, { useState } from 'react';
import { useSeazoStore, DeliveryJob } from '@/store/seazoStore';
import { ChevronLeft, ClipboardList, MapPin, Eye, Info } from 'lucide-react';
import Link from 'next/navigation';
import { useRouter } from 'next/navigation';

type JobFilter = 'All' | 'Active' | 'Completed' | 'Failed';

export default function DeliveryJobsPage() {
  const router = useRouter();
  const { deliveryJobs, orders } = useSeazoStore();

  const [activeTab, setActiveTab] = useState<JobFilter>('Active');

  // rahul delivery (db-1)
  const myJobs = deliveryJobs.filter((j) => j.deliveryBoyId === 'db-1');

  const filteredJobs = myJobs.filter((j) => {
    if (activeTab === 'Active') return j.status === 'Assigned' || j.status === 'Out For Delivery';
    if (activeTab === 'Completed') return j.status === 'Completed';
    if (activeTab === 'Failed') return j.status === 'Failed';
    return true;
  });

  const getStatusBadge = (status: DeliveryJob['status']) => {
    switch (status) {
      case 'Assigned':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Out For Delivery':
        return 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
      case 'Completed':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Failed':
        return 'bg-rose-50 text-rose-600 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-400 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Back to dashboard navigation */}
      <button
        onClick={() => router.push('/delivery/dashboard')}
        className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Console</span>
      </button>

      <div>
        <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-amber-500" />
          <span>Assigned Deliveries</span>
        </h2>
        <p className="text-[10px] text-slate-450 mt-0.5">Filter logistics routing sheets</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-900 border dark:border-slate-800">
        {(['Active', 'Completed', 'Failed', 'All'] as JobFilter[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-md py-1.5 text-center text-xs font-bold transition-all ${
              activeTab === tab
                ? 'bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Jobs Listing */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => {
            const order = orders.find((o) => o.id === job.orderId);
            if (!order) return null;

            return (
              <div
                key={job.id}
                className="bg-white p-5 rounded-xl border border-slate-205 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4"
              >
                <div className="flex items-center justify-between border-b pb-2 dark:border-slate-850">
                  <div>
                    <span className="font-mono font-black text-slate-900 dark:text-slate-100 text-sm">
                      {order.id}
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Assigned: {job.assignedTime.split(' ')[1]}</span>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${getStatusBadge(job.status)}`}>
                    {job.status}
                  </span>
                </div>

                {/* Location metadata */}
                <div className="flex gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block">{order.sector}</strong>
                    <p className="mt-0.5 text-[11px] truncate max-w-[280px]">{order.address}</p>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Landmark: {order.landmark}</span>
                  </div>
                </div>

                {/* Payment invoice metadata */}
                <div className="border-t pt-3 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-400">Collect:</span>
                    <strong className="ml-1 text-slate-900 dark:text-slate-100">₹{order.total}</strong>
                    <span className={`ml-2 text-[10px] font-black ${
                      order.paymentMethod === 'COD' ? 'text-rose-500' : 'text-teal-650'
                    }`}>
                      {order.paymentMethod}
                    </span>
                  </div>

                  <button
                    onClick={() => router.push(`/delivery/jobs/${job.id}`)}
                    className="inline-flex items-center gap-1 rounded bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 text-xs font-black shadow-sm transition-all"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Open Job</span>
                  </button>
                </div>

              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 bg-white border rounded-xl dark:bg-slate-900 dark:border-slate-800">
            <Info className="h-8 w-8 text-slate-300 mb-2" />
            <span className="text-xs text-slate-450 block">No jobs available in this category.</span>
          </div>
        )}
      </div>

    </div>
  );
}
