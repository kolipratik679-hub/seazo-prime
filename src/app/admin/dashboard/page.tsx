'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import {
  TrendingUp,
  ShoppingBag,
  IndianRupee,
  Truck,
  AlertTriangle,
  XOctagon,
  Coins,
  ChevronRight,
  Fish,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function AdminDashboardPage() {
  const { orders, products, auditLogs } = useSeazoStore();

  // 1. Calculations for Metric Cards
  const todayStr = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter((o) => o.createdAt.startsWith(todayStr));
  const todayOrdersCount = todayOrders.length;
  
  const revenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingDeliveries = orders.filter(
    (o) => o.status === 'Accepted' || o.status === 'Preparing' || o.status === 'Packed' || o.status === 'Out For Delivery'
  ).length;

  const lowStockProducts = products.filter((p) => p.stockCount <= 5).length;
  const cancelledOrders = orders.filter((o) => o.status === 'Cancelled').length;

  const codPending = orders
    .filter((o) => o.paymentMethod === 'COD' && o.paymentStatus === 'Pending')
    .reduce((sum, o) => sum + o.total, 0);

  // 2. Chart Mock Data
  // Revenue Trend (Last 7 Days)
  const revenueTrendData = [
    { day: 'Mon', revenue: 4200 },
    { day: 'Tue', revenue: 5800 },
    { day: 'Wed', revenue: 3900 },
    { day: 'Thu', revenue: 7200 },
    { day: 'Fri', revenue: 8500 },
    { day: 'Sat', revenue: 12400 },
    { day: 'Sun', revenue: 14800 },
  ];

  // Category Distribution
  const categoryData = [
    { name: 'Premium Fish', value: 18, color: '#0f766e' },
    { name: 'Jumbo Prawns', value: 12, color: '#0891b2' },
    { name: 'Crabs & Lobsters', value: 7, color: '#f43f5e' },
    { name: 'Shellfish', value: 5, color: '#f59e0b' },
  ];

  // 3. Top Selling Fish (Based on mock inventory counts or arbitrary order counts)
  const topSellingFish = [
    { name: 'Surmai (King Fish) - Steaks', category: 'Premium Fish', sales: '34 Orders', growth: '+12%', image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=100&q=80' },
    { name: 'Tiger Prawns (Jumbo)', category: 'Jumbo Prawns', sales: '28 Orders', growth: '+18%', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=100&q=80' },
    { name: 'White Pomfret (Large)', category: 'Premium Fish', sales: '22 Orders', growth: '+5%', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=100&q=80' },
    { name: 'Indian Salmon (Rawas)', category: 'Premium Fish', sales: '19 Orders', growth: '+8%', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=100&q=80' }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        
        {/* Today's Orders */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today's Orders</span>
            <div className="rounded-lg bg-teal-50 p-1.5 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
              <ShoppingBag className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">{todayOrdersCount}</strong>
            <span className="text-[9px] text-teal-600 dark:text-teal-400 font-bold block mt-1">+10% vs Yesterday</span>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Revenue</span>
            <div className="rounded-lg bg-rose-50 p-1.5 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
              <IndianRupee className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">₹{revenue}</strong>
            <span className="text-[9px] text-teal-600 dark:text-teal-400 font-bold block mt-1">+14% monthly</span>
          </div>
        </div>

        {/* Pending Deliveries */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending Deliveries</span>
            <div className="rounded-lg bg-amber-50 p-1.5 text-amber-500 dark:bg-amber-950/40 dark:text-amber-400">
              <Truck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">{pendingDeliveries}</strong>
            <span className="text-[9px] text-slate-400 block mt-1">Ready to dispatch</span>
          </div>
        </div>

        {/* Low Stock Items */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Low Stock</span>
            <div className="rounded-lg bg-amber-50 p-1.5 text-amber-600 dark:bg-amber-950/40 dark:text-amber-500">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-850 dark:text-slate-100">{lowStockProducts}</strong>
            <span className="text-[9px] text-amber-600 font-bold block mt-1">Requires Refill</span>
          </div>
        </div>

        {/* Cancelled Orders */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cancelled Orders</span>
            <div className="rounded-lg bg-rose-50 p-1.5 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
              <XOctagon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-855 dark:text-slate-100">{cancelledOrders}</strong>
            <span className="text-[9px] text-slate-400 block mt-1">Total history cancellations</span>
          </div>
        </div>

        {/* COD Pending Payments */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">COD Pending</span>
            <div className="rounded-lg bg-blue-50 p-1.5 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <Coins className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <strong className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">₹{codPending}</strong>
            <span className="text-[9px] text-slate-400 block mt-1">Collect at doorstep</span>
          </div>
        </div>

      </div>

      {/* 2. Graphs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Area Chart: Revenue Trend */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 lg:col-span-2">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4">
            Daily Revenue Analytics
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrendData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f766e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0f766e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Category Distribution */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4">
            Order share by Category
          </h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-slate-500">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="truncate">{cat.name} ({cat.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Top Sellers and Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Selling fish */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1">
            <Fish className="h-4 w-4 text-teal-600" />
            Top Selling Seafood Items
          </h3>
          <div className="space-y-4">
            {topSellingFish.map((fish, index) => (
              <div key={fish.name} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={fish.image}
                    alt={fish.name}
                    className="h-10 w-10 rounded-lg object-cover bg-slate-100"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate max-w-[180px]">
                      {fish.name}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {fish.category}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black block text-slate-900 dark:text-slate-100">{fish.sales}</span>
                  <span className="text-[10px] text-teal-600 font-bold block">{fish.growth} growth</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Logs Quickview */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">
              Recent System Activity
            </h3>
            <Link
              href="/admin/audit-logs"
              className="text-[10px] font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 flex items-center"
            >
              <span>Audit Trails</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="py-2.5 flex items-start justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{log.action}</p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{log.details}</span>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] font-extrabold text-slate-600 dark:text-slate-400 block">{log.user}</span>
                  <span className="text-[9px] text-slate-400 block">{log.timestamp.split(' ')[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
