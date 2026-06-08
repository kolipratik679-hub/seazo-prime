'use client';

import React, { useState } from 'react';
import { useSeazoStore, Customer } from '@/store/seazoStore';
import { Search, Eye, Users, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function AdminCustomersPage() {
  const { customers, orders } = useSeazoStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Search and stats bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer name, phone, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 self-center">
          <Users className="h-4 w-4 text-teal-600" />
          Registered Users: {customers.length}
        </span>
      </div>

      {/* Customer list table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-55 border-b border-slate-200 dark:bg-slate-800/50 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Customer Name</th>
                <th className="py-4 px-3">Contact details</th>
                <th className="py-4 px-3">Sector Location</th>
                <th className="py-4 px-3 text-center">Total Orders</th>
                <th className="py-4 px-3">Lifetime Spend</th>
                <th className="py-4 px-3">Last Order Date</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((cust) => {
                  // Calculate dynamic stats from orders to ensure real-time accuracy if they place orders during testing!
                  const customerOrders = orders.filter((o) => o.customerPhone === cust.phone);
                  const dynamicOrderCount = customerOrders.length;
                  const dynamicSpend = customerOrders
                    .filter((o) => o.status !== 'Cancelled')
                    .reduce((sum, o) => sum + o.total, 0);
                  
                  return (
                    <tr key={cust.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      {/* Name */}
                      <td className="py-4 px-6 font-bold text-slate-900 dark:text-slate-100">
                        {cust.name}
                      </td>
                      
                      {/* Contacts */}
                      <td className="py-4 px-3">
                        <div className="flex items-center gap-1 text-[10px] text-slate-400">
                          <Mail className="h-3 w-3" />
                          <span>{cust.email}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-slate-450 mt-0.5">
                          <Phone className="h-3 w-3" />
                          <span>+91 {cust.phone}</span>
                        </div>
                      </td>

                      {/* Sector */}
                      <td className="py-4 px-3 font-semibold text-slate-650 dark:text-slate-400">
                        {cust.addresses[0]?.sector || 'Ulwe Sector 5'}
                      </td>

                      {/* Order Count */}
                      <td className="py-4 px-3 text-center font-bold text-slate-800 dark:text-slate-200">
                        {dynamicOrderCount}
                      </td>

                      {/* Lifetime Spend */}
                      <td className="py-4 px-3 font-black text-slate-800 dark:text-slate-200">
                        ₹{dynamicSpend}
                      </td>

                      {/* Last Order Date */}
                      <td className="py-4 px-3 text-slate-500 font-semibold">
                        {cust.lastOrderDate}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <Link
                          href={`/admin/customers/${cust.id}`}
                          className="inline-flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:hover:bg-teal-950 px-2.5 py-1.5 font-bold transition-all text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Stats</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No customers match your search terms.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
