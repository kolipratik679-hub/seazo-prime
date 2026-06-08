'use client';

import React from 'react';
import Link from 'next/link';
import { useSeazoStore } from '@/store/seazoStore';
import { MapPin, Search, Fish } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CustomerHeaderProps {
  searchQuery?: string;
  setSearchQuery?: (val: string) => void;
}

export default function CustomerHeader({ searchQuery = '', setSearchQuery }: CustomerHeaderProps) {
  const { customers, activeCustomerId } = useSeazoStore();
  const router = useRouter();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const activeAddress = customer?.addresses[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Top Row ─────────────────────────────────────────────── */}
        <div className="flex h-14 items-center justify-between gap-3">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1.5 font-black text-xl text-teal-600 tracking-tight dark:text-teal-400 flex-shrink-0"
          >
            <Fish className="h-5 w-5 stroke-[3] fill-teal-100 dark:fill-teal-950" />
            <span>SEAZO</span>
          </Link>

          {/* Desktop search bar */}
          {setSearchQuery && (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden sm:flex flex-1 max-w-lg relative"
            >
              <input
                type="text"
                placeholder="Search fresh fish, tiger prawns, crabs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-600 dark:text-slate-100"
              />
              <button
                type="submit"
                className="absolute right-3 top-2.5 text-slate-400 hover:text-teal-600"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* Desktop nav links */}
          <nav className="hidden sm:flex items-center gap-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <Link href="/profile/orders" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
              Orders
            </Link>
            <Link href="/profile" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
              Profile
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-1.5 text-white text-xs font-black hover:bg-teal-700 transition-colors"
            >
              Cart
            </Link>
          </nav>

          {/* Mobile: location pill only */}
          <div className="flex sm:hidden items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 min-w-0">
            <MapPin className="h-3 w-3 text-rose-500 flex-shrink-0" />
            <span className="truncate max-w-[140px] font-semibold">
              {activeAddress?.sector || 'Ulwe Sector 5'}
            </span>
          </div>
        </div>

        {/* ── Mobile Search Row ────────────────────────────────────── */}
        {setSearchQuery && (
          <div className="sm:hidden pb-2.5">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                id="mobile-search-input"
                type="text"
                placeholder="Search fish, prawns, crabs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-600 dark:text-slate-100"
              />
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
