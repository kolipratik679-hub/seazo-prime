'use client';

import React, { useState } from 'react';
import { useSeazoStore, Order } from '@/store/seazoStore';
import { Search, Eye, Filter, Calendar } from 'lucide-react';
import Link from 'next/link';

type FilterType = 'All' | 'Today' | 'Pending' | 'Preparing' | 'Packed' | 'Out For Delivery' | 'Delivered' | 'Cancelled' | 'COD' | 'Paid';

export default function AdminOrdersPage() {
  const { orders } = useSeazoStore();

  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const todayStr = new Date().toISOString().split('T')[0];

  // Filter application
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery);

    let matchesFilter = true;
    switch (activeFilter) {
      case 'Today':
        matchesFilter = order.createdAt.startsWith(todayStr);
        break;
      case 'Pending':
        matchesFilter = order.status === 'Order Placed' || order.status === 'Accepted';
        break;
      case 'Preparing':
        matchesFilter = order.status === 'Preparing';
        break;
      case 'Packed':
        matchesFilter = order.status === 'Packed';
        break;
      case 'Out For Delivery':
        matchesFilter = order.status === 'Out For Delivery';
        break;
      case 'Delivered':
        matchesFilter = order.status === 'Delivered';
        break;
      case 'Cancelled':
        matchesFilter = order.status === 'Cancelled';
        break;
      case 'COD':
        matchesFilter = order.paymentMethod === 'COD';
        break;
      case 'Paid':
        matchesFilter = order.paymentStatus === 'Paid';
        break;
      default:
        matchesFilter = true;
    }

    return matchesSearch && matchesFilter;
  });

  const getStatusBadgeClass = (status: Order['status']) => {
    switch (status) {
      case 'Order Placed':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400';
      case 'Accepted':
        return 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-400';
      case 'Preparing':
        return 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-400';
      case 'Packed':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400';
      case 'Out For Delivery':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const filtersList: FilterType[] = [
    'All',
    'Today',
    'Pending',
    'Preparing',
    'Packed',
    'Out For Delivery',
    'Delivered',
    'Cancelled',
    'COD',
    'Paid'
  ];

  return (
    <div className="space-y-6">
      
      {/* Search and Filters Bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4">
        
        {/* Search Input */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Order ID, name, or phone number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <span className="text-xs text-slate-400 self-center">
            Found {filteredOrders.length} Order{filteredOrders.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Horizontal filter capsules */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50 dark:border-slate-850">
          {filtersList.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all border ${
                activeFilter === f
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
              }`}
            >
              {f === 'COD' ? 'Cash On Delivery' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-55 border-b border-slate-200 dark:bg-slate-800/50 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-3">Date</th>
                <th className="py-4 px-3">Customer</th>
                <th className="py-4 px-3 text-center">Items</th>
                <th className="py-4 px-3">Total</th>
                <th className="py-4 px-3">Payment</th>
                <th className="py-4 px-3 text-center">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    {/* ID */}
                    <td className="py-4 px-6 font-black text-slate-900 dark:text-slate-100">
                      {order.id}
                    </td>
                    {/* Date */}
                    <td className="py-4 px-3 text-slate-500 truncate">
                      {order.createdAt.split(' ')[0]}
                      <span className="block text-[10px] text-slate-400">{order.createdAt.split(' ')[1]}</span>
                    </td>
                    {/* Customer */}
                    <td className="py-4 px-3">
                      <span className="font-bold block text-slate-800 dark:text-slate-200">{order.customerName}</span>
                      <span className="text-[10px] text-slate-400">{order.customerPhone}</span>
                    </td>
                    {/* Items quantity count */}
                    <td className="py-4 px-3 text-center font-bold">
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                    </td>
                    {/* Total Amount */}
                    <td className="py-4 px-3 font-black text-slate-800 dark:text-slate-200">
                      ₹{order.total}
                    </td>
                    {/* Payment Method & status */}
                    <td className="py-4 px-3">
                      <span className="font-bold block">{order.paymentMethod}</span>
                      <span className={`text-[10px] font-bold ${
                        order.paymentStatus === 'Paid' ? 'text-teal-600' : 'text-rose-500'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    {/* Status Badge */}
                    <td className="py-4 px-3 text-center">
                      <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${getStatusBadgeClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:hover:bg-teal-950 px-2.5 py-1.5 font-bold transition-all text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Manage</span>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No orders matched the current filters and search query.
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
