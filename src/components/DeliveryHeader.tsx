'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { Bike, LogOut, Bell, ClipboardList } from 'lucide-react';
import Link from 'next/link';

export default function DeliveryHeader() {
  const { deliveryJobs } = useSeazoStore();

  const activeJobsCount = deliveryJobs.filter(
    (j) => j.status === 'Assigned' || j.status === 'Out For Delivery'
  ).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-amber-200 bg-amber-500 px-4 text-white shadow-md">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-white/20 p-2">
          <Bike className="h-5 w-5 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="text-sm font-black tracking-tight leading-none">SEAZO RUNNER</h1>
          <span className="text-[10px] opacity-90">Rahul Delivery (Partner)</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Active Jobs Counter */}
        <Link
          href="/delivery/jobs"
          className="flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-black"
        >
          <ClipboardList className="h-3.5 w-3.5" />
          <span>{activeJobsCount} Active Jobs</span>
        </Link>

        {/* Notifications */}
        <button className="relative rounded-full bg-white/10 p-2 hover:bg-white/20">
          <Bell className="h-4 w-4" />
          {activeJobsCount > 0 && (
            <span className="absolute right-2 top-2 flex h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping"></span>
          )}
        </button>

        {/* Logout */}
        <Link href="/" className="rounded-full bg-white/10 p-2 hover:bg-white/20" title="Exit Panel">
          <LogOut className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
