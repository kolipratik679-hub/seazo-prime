'use client';

import React from 'react';
import DeliveryHeader from '@/components/DeliveryHeader';
import RoleSwitcher from '@/components/RoleSwitcher';

export default function DeliveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <DeliveryHeader />
      
      {/* Scrollable Main Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-lg mx-auto w-full pb-24">
        {children}
      </main>

      <RoleSwitcher />
    </div>
  );
}
