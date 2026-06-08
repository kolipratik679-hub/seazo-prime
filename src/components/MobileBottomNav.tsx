'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import { Home, Search, ShoppingCart, User, ClipboardList } from 'lucide-react';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { cart } = useSeazoStore();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    {
      label: 'Home',
      href: '/',
      icon: Home,
      exact: true,
    },
    {
      label: 'Search',
      href: '/?focus=search',
      icon: Search,
      exact: false,
      onClick: () => {
        // Focus the mobile search input
        setTimeout(() => {
          const el = document.getElementById('mobile-search-input');
          if (el) {
            el.focus();
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      },
    },
    {
      label: 'Cart',
      href: '/cart',
      icon: ShoppingCart,
      exact: true,
      badge: totalCartItems,
    },
    {
      label: 'Orders',
      href: '/profile/orders',
      icon: ClipboardList,
      exact: false,
    },
    {
      label: 'Profile',
      href: '/profile',
      icon: User,
      exact: true,
    },
  ];

  // Don't show on admin or delivery pages
  if (pathname.startsWith('/admin') || pathname.startsWith('/delivery')) return null;

  return (
    <>
      {/* Bottom Nav Bar - Mobile Only */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex sm:hidden items-center justify-around bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] dark:bg-slate-950 dark:border-slate-800 safe-bottom">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href || (item.href === '/' && pathname === '/')
            : pathname.startsWith(item.href.split('?')[0]);

          // Cart special case
          const isCart = item.href === '/cart';

          if (isCart) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className="relative flex flex-col items-center justify-center gap-0.5 py-3 px-4 min-w-[60px]"
              >
                <div
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-md'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {totalCartItems > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white ring-2 ring-white dark:ring-slate-950">
                      {totalCartItems > 9 ? '9+' : totalCartItems}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[9px] font-bold ${
                    isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href.split('?')[0]}
              onClick={item.onClick}
              className="relative flex flex-col items-center justify-center gap-0.5 py-3 px-4 min-w-[60px]"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              </div>
              <span
                className={`text-[9px] font-bold ${
                  isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom spacing div so content doesn't hide behind nav on mobile */}
      <div className="h-40 sm:hidden flex-shrink-0" />
    </>
  );
}
