'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, CreditCard, ShieldCheck } from 'lucide-react';

export default function CustomerFooter() {
  return (
    <footer className="hidden sm:block mt-auto border-t border-slate-100 bg-slate-50 py-10 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Mission */}
          <div>
            <span className="font-black text-xl text-teal-600 tracking-tight dark:text-teal-400">
              SEAZO
            </span>
            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your neighborhood premium seafood marketplace. We source freshest fish early in the morning and deliver to your doorstep in Ulwe within 2 hours. Chilled, never frozen!
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-teal-600 dark:text-teal-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                100% Freshness Guarantee
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Seafood Categories
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link href="/?category=Premium+Fish" className="hover:text-teal-600">Premium Fish</Link></li>
              <li><Link href="/?category=Jumbo+Prawns" className="hover:text-teal-600">Jumbo Prawns</Link></li>
              <li><Link href="/?category=Crabs+%26+Lobsters" className="hover:text-teal-600">Crabs & Lobsters</Link></li>
              <li><Link href="/?category=Shellfish+%26+Calamari" className="hover:text-teal-600">Shellfish & Calamari</Link></li>
            </ul>
          </div>

          {/* Delivery Zones */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Delivery Zones (Ulwe)
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                <span>Sector 5 (Min order: ₹500 for Free Delivery)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                <span>Sector 8 (Min order: ₹600 for Free Delivery)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                <span>Sector 17 (Min order: ₹700 for Free Delivery)</span>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Support & Timings
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-600" />
                <span>+91 8899889900</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-600" />
                <span>support@seazo.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-teal-600" />
                <span>7:00 AM - 9:00 PM (Daily)</span>
              </li>
            </ul>
            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CreditCard className="h-4 w-4 text-teal-600" />
                <span>Razorpay & Cash On Delivery accepted</span>
              </div>
            </div>
          </div>
          
        </div>
        
        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-400 dark:border-slate-800">
          <p>© {new Date().getFullYear()} SEAZO Seafoods Private Limited. Built with high trust in Ulwe, Navi Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
