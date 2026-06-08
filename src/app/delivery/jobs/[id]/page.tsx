'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSeazoStore, DeliveryJob, Order } from '@/store/seazoStore';
import {
  ChevronLeft,
  MapPin,
  Phone,
  Coins,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Truck,
  Bike
} from 'lucide-react';

export default function DeliveryJobDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { deliveryJobs, orders, updateOrderStatus } = useSeazoStore();

  const job = deliveryJobs.find((j) => j.id === id);
  const order = job ? orders.find((o) => o.id === job.orderId) : null;

  // Verification State
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  if (!job || !order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">Job Not Found</h2>
        <p className="text-xs text-slate-400 mt-2">Logistics sheet reference does not exist.</p>
        <button onClick={() => router.push('/delivery/jobs')} className="mt-4 rounded bg-amber-500 text-white px-4 py-2 text-xs font-black">
          Back to Jobs
        </button>
      </div>
    );
  }

  const handleUpdateStatus = (status: Order['status']) => {
    setLoading(true);
    setTimeout(() => {
      updateOrderStatus(order.id, status);
      setLoading(false);
    }, 550);
  };

  const handleVerifyDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (otpInput !== order.otp) {
      setError('Invalid OTP code. Please ask the customer for the correct 4-digit code shown in their profile.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      updateOrderStatus(order.id, 'Delivered');
      setLoading(false);
      setSuccess('OTP Verified! Delivery marked as Completed.');
      // Redirect back after 1.5 seconds
      setTimeout(() => {
        router.push('/delivery/jobs');
      }, 1500);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => router.push('/delivery/jobs')}
        className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Jobs List</span>
      </button>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">{order.id} details</h2>
          <span className={`rounded-full border px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${
            job.status === 'Completed'
              ? 'bg-teal-50 text-teal-700 border-teal-200'
              : job.status === 'Failed'
              ? 'bg-rose-50 text-rose-600 border-rose-200'
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}>
            {job.status}
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Order tracking details for logistics dispatch</p>
      </div>

      {/* Logistics address details */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-850 space-y-4">
        
        {/* Customer contact */}
        <div className="flex justify-between items-center border-b pb-2.5 dark:border-slate-800 text-xs">
          <div>
            <span className="text-slate-400">Recipient Name</span>
            <strong className="block text-slate-800 dark:text-slate-200 font-extrabold mt-0.5">{order.customerName}</strong>
          </div>
          <a
            href={`tel:${order.customerPhone}`}
            className="flex items-center gap-1 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 px-3 py-1 text-slate-700 dark:text-slate-300 font-extrabold"
          >
            <Phone className="h-3.5 w-3.5 text-teal-600" />
            <span>Call Customer</span>
          </a>
        </div>

        {/* Address */}
        <div className="flex gap-2 text-xs">
          <MapPin className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-900 dark:text-slate-100 block">{order.sector}</strong>
            <p className="text-slate-650 dark:text-slate-400 mt-1 leading-relaxed">{order.address}</p>
            <span className="text-[9.5px] text-slate-400 block mt-1">Landmark: {order.landmark}</span>
          </div>
        </div>

      </div>

      {/* Cash collection metrics */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-850 text-xs flex justify-between items-center">
        <div>
          <span className="text-slate-400">Payment Collection mode</span>
          <strong className="text-slate-800 dark:text-slate-200 block text-sm font-black mt-0.5">{order.paymentMethod}</strong>
        </div>
        <div className="text-right">
          <span className="text-slate-400">Cash to Collect:</span>
          <div className="flex items-center justify-end gap-1 mt-0.5 text-base font-black text-rose-500">
            <Coins className="h-4 w-4" />
            <span>₹{order.total}</span>
          </div>
        </div>
      </div>

      {/* Item Checklist for dispatch verification */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-850 text-xs space-y-3">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider border-b pb-2 dark:border-slate-800">
          Checklist (verify items in cooler box)
        </h3>
        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-2.5 flex justify-between items-center">
              <div>
                <span className="font-extrabold text-slate-700 dark:text-slate-300 block">{item.name}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{item.weight} | {item.cutType}</span>
              </div>
              <span className="rounded bg-slate-100 dark:bg-slate-800 font-extrabold px-2.5 py-1">
                Qty: {item.quantity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Status trigger actions */}
      {job.status !== 'Completed' && job.status !== 'Failed' && (
        <div className="space-y-4">
          
          {/* Out for delivery trigger */}
          {job.status === 'Assigned' && (
            <button
              onClick={() => handleUpdateStatus('Out For Delivery')}
              disabled={loading}
              className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-white py-3 text-xs font-black hover:bg-slate-850 transition-all dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <Truck className="h-4 w-4" />
              <span>MARK OUT FOR DELIVERY</span>
            </button>
          )}

          {/* OTP Verification details */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-850 space-y-4">
            <div className="flex items-center gap-2 border-b pb-2.5 dark:border-slate-800 text-xs">
              <ShieldCheck className="h-5 w-5 text-teal-650" />
              <span className="font-extrabold text-slate-800 dark:text-slate-200">Customer OTP Verification</span>
            </div>

            <form onSubmit={handleVerifyDelivery} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-500 font-bold">Ask customer for OTP and enter below:</label>
                <input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="Enter 4-digit code"
                  className="mt-2 w-full rounded-lg border border-slate-200 py-2.5 px-3 text-center text-sm tracking-[0.4em] font-black outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  maxLength={4}
                  required
                />
              </div>

              {error && (
                <div className="flex gap-1.5 p-2.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-lg">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <p className="text-[10px] leading-normal">{error}</p>
                </div>
              )}

              {success && (
                <div className="flex gap-1.5 p-2.5 bg-teal-50 border border-teal-100 text-teal-800 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  <p className="text-[10px] leading-normal">{success}</p>
                </div>
              )}

              <div className="flex gap-2">
                {/* Mark Failed/Cancelled */}
                <button
                  type="button"
                  onClick={() => handleUpdateStatus('Cancelled')}
                  className="flex-1 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600 py-2.5 font-bold transition-all"
                >
                  Mark Failed
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white py-2.5 font-black transition-all disabled:bg-slate-450"
                >
                  Verify & Mark Delivered
                </button>
              </div>

            </form>
          </div>

        </div>
      )}

    </div>
  );
}
