'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { Menu, Bell, User, LayoutDashboard, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
}

export default function AdminHeader({ onMenuClick, title }: HeaderProps) {
  const { activeUserRole } = useSeazoStore();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          onClick={onMenuClick}
          className="rounded-lg p-1.5 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Breadcrumb Title */}
        <h1 className="text-lg font-black text-slate-800 dark:text-slate-100 flex items-center gap-2">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Role Indicator badge */}
        <span className="flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-950/40 dark:text-teal-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{activeUserRole} Portal</span>
        </span>

        {/* Notifications Icon */}
        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-rose-500"></span>
        </button>

        {/* Profile Avatar / Quick Link */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-slate-800">
          <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 text-sm">
            PA
          </div>
          <span className="hidden sm:inline text-xs font-bold text-slate-700 dark:text-slate-300">
            Pratik Admin
          </span>
        </div>
      </div>
    </header>
  );
}
