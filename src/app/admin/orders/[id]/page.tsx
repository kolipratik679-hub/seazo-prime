'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSeazoStore, Order } from '@/store/seazoStore';
import {
  ChevronLeft,
  MapPin,
  Phone,
  User,
  ShoppingBag,
  Clock,
  Bike,
  AlertCircle,
  TrendingUp,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const { orders, updateOrderStatus, assignDeliveryBoy } = useSeazoStore();

  const order = orders.find((o) => o.id === id);

  // States
  const [selectedDriver, setSelectedDriver] = useState('db-1'); // Rahul Delivery default
  const [statusLoading, setStatusLoading] = useState(false);

  if (!order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">Order Not Found</h2>
        <p className="text-xs text-slate-400 mt-2">The order ID does not exist.</p>
        <Link href="/admin/orders" className="mt-4 inline-block rounded-lg bg-teal-600 px-4 py-2 text-xs font-bold text-white">
          Back to Orders
        </Link>
      </div>
    );
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as Order['status'];
    setStatusLoading(true);
    setTimeout(() => {
      updateOrderStatus(order.id, newStatus);
      setStatusLoading(false);
    }, 500);
  };

  const handleAssignDriver = () => {
    setStatusLoading(true);
    setTimeout(() => {
      assignDeliveryBoy(order.id, selectedDriver);
      setStatusLoading(false);
    }, 500);
  };

  const statusesList: Order['status'][] = [
    'Order Placed',
    'Accepted',
    'Preparing',
    'Packed',
    'Out For Delivery',
    'Delivered',
    'Cancelled'
  ];

  // Delivery Boy List
  const deliveryBoys = [
    { id: 'db-1', name: 'Rahul Delivery', phone: '9009887766', status: 'Online' },
    { id: 'db-2', name: 'Vikram Runner', phone: '9888776655', status: 'Offline' },
    { id: 'db-3', name: 'Suhail Swift', phone: '9111223344', status: 'Online (Busy)' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Back link */}
      <button
        onClick={() => router.push('/admin/orders')}
        className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Orders List</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Order items details and actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Order Details Invoice */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-slate-100">{order.id}</h2>
                <span className="text-[10px] text-slate-400 block mt-0.5">Placed on {order.createdAt}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Payment Method</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 block">{order.paymentMethod}</span>
                <span className={`text-[10px] font-bold ${
                  order.paymentStatus === 'Paid' ? 'text-teal-600' : 'text-rose-500'
                }`}>{order.paymentStatus}</span>
              </div>
            </div>

            {/* Items table */}
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                    />
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 block">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        Weight: {item.weight} | Cut: {item.cutType}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-black block text-slate-900 dark:text-slate-100">
                      ₹{item.price * item.quantity}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      ₹{item.price} x{item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-6 border-t border-slate-150 pt-4 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span>{order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-teal-600 font-bold">
                  <span>Promo Coupon Discount</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="border-t border-slate-150 pt-3 dark:border-slate-800 flex justify-between text-sm font-black text-slate-900 dark:text-slate-100">
                <span>Grand Total</span>
                <span className="text-base text-teal-600">₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Delivery Boy Assignment Section */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-3 dark:border-slate-800">
              <Bike className="h-4 w-4 text-teal-600" />
              Assign Delivery Partner
            </h3>

            {order.status === 'Cancelled' || order.status === 'Delivered' ? (
              <p className="mt-4 text-xs text-slate-400">
                Delivery boy assignment is not available since the order is {order.status.toLowerCase()}.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {order.assignedDeliveryBoyId ? (
                  <div className="rounded-lg bg-teal-50 border border-teal-200 p-4 dark:bg-teal-950/20 dark:border-teal-900/40 text-xs">
                    <span className="font-extrabold text-teal-800 dark:text-teal-400 block">Assigned Partner: Rahul Delivery</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-1">Mobile: +91 9009887766 | Status: {order.status}</span>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="font-bold text-slate-600 dark:text-slate-400">Delivery verification OTP:</span>
                      <strong className="rounded bg-teal-600 text-white font-mono px-2 py-0.5 tracking-wider text-[11px]">{order.otp || '4821'}</strong>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400">Select Available Runner</label>
                      <select
                        value={selectedDriver}
                        onChange={(e) => setSelectedDriver(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 py-2.5 px-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {deliveryBoys.map((db) => (
                          <option key={db.id} value={db.id}>
                            {db.name} ({db.status})
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={handleAssignDriver}
                      disabled={statusLoading}
                      className="rounded-lg bg-slate-900 text-white px-6 py-2.5 text-xs font-bold hover:bg-slate-800 disabled:bg-slate-400 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 flex-shrink-0"
                    >
                      Assign Partner
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Quick status triggers & customer profile */}
        <div className="space-y-6">
          
          {/* Status management card */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">
              Manage Order Status
            </h3>

            <div className="mt-4">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400">Update Status</label>
              <select
                value={order.status}
                onChange={handleStatusChange}
                disabled={statusLoading}
                className="mt-2 w-full rounded-lg border border-slate-200 py-2.5 px-3 text-xs font-extrabold outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                {statusesList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Quick helper text */}
            <div className="mt-4 flex gap-1.5 text-[10px] text-slate-400 leading-normal border-t border-slate-50 pt-3 dark:border-slate-800">
              <AlertCircle className="h-4 w-4 text-teal-600 flex-shrink-0" />
              <p>Updating status to "Delivered" will automatically set the payment status of the invoice to "Paid".</p>
            </div>
          </div>

          {/* Customer quick profile info */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1 border-b border-slate-50 pb-3 dark:border-slate-800">
              <User className="h-4 w-4 text-teal-600" />
              Customer Details
            </h3>

            <div className="mt-4 text-xs space-y-4">
              <div>
                <span className="font-bold text-slate-850 dark:text-slate-100 block">{order.customerName}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{order.customerPhone}</span>
              </div>

              <div className="flex gap-2">
                <MapPin className="h-4 w-4 text-rose-500 flex-shrink-0" />
                <div>
                  <span className="font-bold block">Delivery Location</span>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">{order.address}, {order.sector}</p>
                  <span className="text-[10px] text-slate-400 block mt-1">Landmark: {order.landmark}</span>
                </div>
              </div>

              {/* View Customer profile shortcut */}
              <button
                onClick={() => router.push(`/admin/customers`)}
                className="w-full text-center text-xs font-bold text-teal-600 hover:text-teal-700 border border-dashed border-teal-200 rounded-lg py-2 dark:border-teal-900 dark:text-teal-400 block"
              >
                Go to Customer Directory
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
