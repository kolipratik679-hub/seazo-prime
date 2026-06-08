'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { User, ShieldAlert, Bike, ShoppingBag } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

export default function RoleSwitcher() {
  const { activeUserRole, setRole } = useSeazoStore();
  const router = useRouter();
  const pathname = usePathname();

  const roles = [
    { name: 'Customer', icon: ShoppingBag, path: '/', color: 'text-teal-600 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:text-teal-400' },
    { name: 'Admin', icon: ShieldAlert, path: '/admin/dashboard', color: 'text-rose-600 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400' },
    { name: 'DeliveryBoy', icon: Bike, path: '/delivery/dashboard', color: 'text-amber-600 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-400' },
  ] as const;

  const handleRoleChange = (roleName: 'Customer' | 'Admin' | 'DeliveryBoy', path: string) => {
    setRole(roleName);
    router.push(path);
  };

  const isSpecialPage = pathname.startsWith('/admin') || pathname.startsWith('/delivery');
  const positionClass = isSpecialPage
    ? "fixed bottom-4 right-3 sm:right-4 z-50 flex flex-col items-end gap-2"
    : "fixed bottom-[152px] sm:bottom-4 right-3 sm:right-4 z-50 flex flex-col items-end gap-2";

  return (
    <div className={positionClass}>
      <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 p-1.5 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
        <span className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
          Role:
        </span>
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = activeUserRole === r.name;
          return (
            <button
              key={r.name}
              onClick={() => handleRoleChange(r.name, r.path)}
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900'
                  : r.color
              }`}
              title={`Switch to ${r.name}`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {r.name === 'DeliveryBoy' ? 'Delivery Boy' : r.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
