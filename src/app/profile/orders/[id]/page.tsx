'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSeazoStore, Order } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  ChevronLeft,
  Truck,
  RotateCcw,
  MapPin,
  Clock,
  Sparkles,
  ShoppingBag,
  DollarSign,
  ClipboardList,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { orders, addToCart } = useSeazoStore();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <CustomerHeader />
        <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-xl font-black text-slate-800 dark:text-slate-200">Order Not Found</h2>
          <p className="mt-2 text-xs text-slate-500">We couldn't locate this order in your transaction history.</p>
          <Link href="/profile/orders" className="mt-6 rounded-full bg-teal-600 px-6 py-2 text-xs font-bold text-white shadow-md">
            Back to Orders List
          </Link>
        </main>
        <CustomerFooter />
      </div>
    );
  }

  // Visual Timeline details
  const timelineSteps = [
    'Order Placed',
    'Accepted',
    'Preparing',
    'Packed',
    'Out For Delivery',
    'Delivered'
  ] as const;

  const currentStatusIndex = timelineSteps.indexOf(order.status as any);

  // Reorder functionality
  const handleReorder = () => {
    // Add all items in order back to cart
    order.items.forEach((item) => {
      // Find the corresponding product structure
      // Wait, we need to construct a dummy or find a product. Let's make a mock product object
      const mockProduct = {
        id: item.productId,
        name: item.name,
        slug: item.slug,
        category: 'Fish',
        price: item.price,
        image: item.image,
        description: '',
        freshness: '',
        inStock: true,
        stockCount: 10,
        popular: false,
        weights: [item.weight],
        cutTypes: [item.cutType]
      };
      addToCart(mockProduct, item.weight, item.cutType, item.quantity);
    });

    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-4xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex-1 w-full">
        {/* Back navigation */}
        <button
          onClick={() => router.push('/profile/orders')}
          className="mb-6 flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to History</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <ClipboardList className="h-6 w-6 text-teal-600" />
              <span>Track Order {order.id}</span>
            </h2>
            <p className="text-[10px] text-slate-400 mt-1">Placed on {order.createdAt}</p>
          </div>

          {/* Reorder Button */}
          <button
            onClick={handleReorder}
            className="flex items-center gap-1.5 rounded-full bg-teal-600 px-5 py-2 text-xs font-black text-white hover:bg-teal-700 shadow-sm transition-colors active:scale-95"
          >
            <RotateCcw className="h-4 w-4 stroke-[3]" />
            <span>REORDER ITEMS</span>
          </button>
        </div>

        {/* Visual Delivery Timeline Card */}
        <div className="mt-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-8">
            Live Delivery Tracking
          </h3>

          {order.status === 'Cancelled' ? (
            <div className="rounded-xl bg-rose-50 border border-rose-100 p-4 dark:bg-rose-950/20 dark:border-rose-900/30 text-center">
              <span className="text-xs font-black text-rose-700 dark:text-rose-400">
                This order was cancelled.
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                If money was deducted, it will be refunded to your source account within 2-3 business days.
              </p>
            </div>
          ) : (
            /* Vertical/Horizontal Timeline Grid */
            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 px-4">
              
              {/* Connector line for desktop */}
              <div className="absolute hidden md:block left-[10%] right-[10%] top-[20px] h-1.5 bg-slate-100 dark:bg-slate-800 z-0">
                <div 
                  className="h-full bg-teal-500 transition-all duration-500" 
                  style={{ width: `${(Math.max(0, currentStatusIndex) / (timelineSteps.length - 1)) * 100}%` }}
                />
              </div>

              {timelineSteps.map((step, idx) => {
                const isCompleted = idx <= currentStatusIndex;
                const isCurrent = idx === currentStatusIndex;

                return (
                  <div key={step} className="flex md:flex-col items-center md:text-center gap-4 md:gap-2 relative z-10 flex-1 w-full md:w-auto">
                    
                    {/* Circle Check Indicator */}
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center border-4 text-xs font-extrabold transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-teal-600 border-teal-100 text-white dark:border-teal-900' 
                        : 'bg-white border-slate-100 text-slate-400 dark:bg-slate-800 dark:border-slate-700'
                    } ${isCurrent ? 'ring-4 ring-teal-100 dark:ring-teal-950 animate-pulse' : ''}`}>
                      {isCompleted ? '✓' : idx + 1}
                    </div>

                    <div>
                      <span className={`text-xs font-black block ${
                        isCurrent 
                          ? 'text-teal-600 dark:text-teal-400' 
                          : isCompleted 
                          ? 'text-slate-800 dark:text-slate-200' 
                          : 'text-slate-400'
                      }`}>
                        {step}
                      </span>
                      
                      {isCurrent && (
                        <span className="text-[9px] text-slate-400 block md:max-w-[100px] md:mx-auto">
                          Active Stage
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

            </div>
          )}

          {/* OTP Box for Runner Verification */}
          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <div className="mt-8 border-t border-slate-50 pt-6 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-teal-50/50 p-4 rounded-xl dark:bg-teal-950/20">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-teal-100 p-2 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-black text-teal-900 dark:text-teal-300 block">Provide Delivery OTP</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Share this code with the delivery boy to receive order</span>
                </div>
              </div>
              <div className="rounded-lg bg-teal-600 text-white font-black text-lg px-6 py-2 tracking-widest shadow-md">
                {order.otp || '5821'}
              </div>
            </div>
          )}
        </div>

        {/* Invoice Item Details Card */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          {/* Order Details items */}
          <div className="md:col-span-2 bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-3 dark:border-slate-800">
              Order Items Detail
            </h3>
            
            <div className="mt-4 divide-y divide-slate-50 dark:divide-slate-800">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        {item.weight} | {item.cutType}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-black block text-slate-900 dark:text-slate-100">
                      ₹{item.price * item.quantity}
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">
                      ₹{item.price} x{item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Location & Bill Summary */}
          <div className="space-y-4">
            
            {/* Delivery address */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1 border-b border-slate-50 pb-3 dark:border-slate-800">
                <MapPin className="h-4 w-4 text-teal-600" />
                Delivery Address
              </h3>
              <div className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="font-bold text-slate-800 dark:text-slate-200 block">{order.customerName}</span>
                <span className="block mt-1 font-semibold">{order.customerPhone}</span>
                <p className="mt-2">{order.address}, {order.sector}</p>
                <span className="text-[10px] text-slate-400 block mt-1">Landmark: {order.landmark}</span>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-3 dark:border-slate-800">
                Billing Invoice
              </h3>
              
              <div className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {order.deliveryCharge === 0 ? <span className="text-teal-600">FREE</span> : `₹${order.deliveryCharge}`}
                  </span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-teal-600 font-bold">
                    <span>Discount</span>
                    <span>-₹{order.discount}</span>
                  </div>
                )}
                <div className="border-t border-slate-100 pt-3 dark:border-slate-800 flex justify-between text-sm font-black text-slate-900 dark:text-slate-100">
                  <span>Grand Total</span>
                  <span>₹{order.total}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </main>

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
