'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Ticket,
  ChevronRight
} from 'lucide-react';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, promotions } = useSeazoStore();

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<typeof promotions[0] | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subtotal = cart.reduce((sum, item) => {
    // Recalculate based on weight multiplier just like product page, for consistency
    const getWeightMultiplier = (w: string) => {
      switch (w) {
        case '250g': return 0.55;
        case '500g': return 1.0;
        case '1kg': return 1.85;
        case '2kg': return 3.5;
        default: return 1.0;
      }
    };
    const itemPrice = Math.round(item.product.price * getWeightMultiplier(item.weight));
    return sum + itemPrice * item.quantity;
  }, 0);

  // Delivery Threshold Calculation
  const FREE_DELIVERY_THRESHOLD = 500;
  const deliveryCharge = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 40;
  const amountToFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;

  // Coupon application logic
  const handleApplyCoupon = (code: string) => {
    setCouponError('');
    setCouponSuccess('');
    
    const promo = promotions.find((p) => p.code.toUpperCase() === code.toUpperCase() && p.isActive);
    
    if (!promo) {
      setCouponError('Invalid or expired coupon code.');
      setAppliedCoupon(null);
      return;
    }

    if (subtotal < promo.minOrderValue) {
      setCouponError(`Min order value to apply this coupon is ₹${promo.minOrderValue}.`);
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon(promo);
    setCouponSuccess(`Coupon "${promo.code}" applied successfully!`);
  };

  const discount = appliedCoupon 
    ? (appliedCoupon.type === 'Discount' 
        ? appliedCoupon.value 
        : (appliedCoupon.type === 'Festival Offer' 
            ? Math.round(subtotal * (appliedCoupon.value / 100)) 
            : 0))
    : 0;

  const total = Math.max(0, subtotal + deliveryCharge - discount);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex-1 w-full">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
          Shopping Cart
        </h2>

        {cart.length === 0 ? (
          /* Empty State */
          <div className="mt-8 flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <ShoppingBag className="h-20 w-20 text-slate-200 dark:text-slate-800 mb-6 stroke-[1.2]" />
            <h3 className="font-extrabold text-lg text-slate-800 dark:text-slate-200">Your Cart is Empty</h3>
            <p className="mt-2 text-xs text-slate-500 max-w-xs dark:text-slate-400">
              Looks like you haven't added any fresh seafood to your cart yet. Let's explore our today's catch!
            </p>
            <Link
              href="/"
              className="mt-6 rounded-full bg-teal-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-teal-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const getWeightMultiplier = (w: string) => {
                  switch (w) {
                    case '250g': return 0.55;
                    case '500g': return 1.0;
                    case '1kg': return 1.85;
                    case '2kg': return 3.5;
                    default: return 1.0;
                  }
                };
                const itemPrice = Math.round(item.product.price * getWeightMultiplier(item.weight));
                
                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-16 w-16 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                      />
                      <div>
                        <h3 className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200">
                          {item.product.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap gap-2 text-[10px] text-slate-500">
                          <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-800 dark:text-slate-400">
                            Weight: {item.weight}
                          </span>
                          <span className="rounded bg-teal-50 px-2 py-0.5 text-teal-800 dark:bg-teal-950/40 dark:text-teal-400">
                            Cut: {item.cutType}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-6 border-t border-slate-50 sm:border-0 pt-3 sm:pt-0">
                      {/* Price display */}
                      <div className="text-right">
                        <span className="text-sm font-black block text-slate-900 dark:text-slate-100">
                          ₹{itemPrice * item.quantity}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">
                          ₹{itemPrice} each
                        </span>
                      </div>

                      {/* Quantity adjusts */}
                      <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 px-1 py-0.5 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <button
                          onClick={() => updateCartQty(item.id, item.quantity - 1)}
                          className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-black">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQty(item.id, item.quantity + 1)}
                          className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-full p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
                        title="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Free Delivery Booster Alert */}
              {amountToFreeDelivery > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/30 dark:bg-amber-950/20">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-400">
                    <span>Add ₹{amountToFreeDelivery} more to get FREE Delivery!</span>
                    <span>Goal: ₹500</span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${(subtotal / FREE_DELIVERY_THRESHOLD) * 100}%` }}
                    ></div>
                  </div>
                  <Link href="/" className="mt-3 inline-flex items-center gap-1 text-[11px] font-black text-teal-600 hover:text-teal-700 dark:text-teal-400">
                    <span>Explore more seafood</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-4">
              
              {/* Promo Code Card */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Ticket className="h-4 w-4 text-teal-600" />
                  Apply Coupon Code
                </h3>
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs uppercase outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                  <button
                    onClick={() => handleApplyCoupon(couponCode)}
                    className="rounded-lg bg-slate-900 text-white px-4 py-1.5 text-xs font-bold hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
                  >
                    Apply
                  </button>
                </div>

                {couponError && <p className="mt-2 text-[10px] text-rose-500 font-semibold">{couponError}</p>}
                {couponSuccess && <p className="mt-2 text-[10px] text-teal-600 font-semibold">{couponSuccess}</p>}

                {/* Available active coupons list */}
                <div className="mt-4 border-t border-slate-50 pt-3 dark:border-slate-800">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">
                    Available Coupons:
                  </span>
                  <div className="mt-2 space-y-2">
                    {promotions
                      .filter((p) => p.isActive)
                      .map((promo) => (
                        <button
                          key={promo.id}
                          onClick={() => {
                            setCouponCode(promo.code);
                            handleApplyCoupon(promo.code);
                          }}
                          className="w-full flex items-center justify-between text-left p-2 rounded-lg border border-dashed border-slate-200 hover:border-teal-500 dark:border-slate-700 dark:hover:border-teal-600 text-xs transition-colors"
                        >
                          <div>
                            <span className="font-extrabold text-teal-600 dark:text-teal-400 block text-[11px]">{promo.code}</span>
                            <span className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight block">{promo.description}</span>
                          </div>
                          <ChevronRight className="h-3 w-3 text-slate-400" />
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              {/* Order Invoice summary */}
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Order Summary
                </h3>
                
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Delivery Charges</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {deliveryCharge === 0 ? (
                        <span className="text-teal-600 font-bold">FREE</span>
                      ) : (
                        `₹${deliveryCharge}`
                      )}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-teal-600 font-bold">
                      <span>Promo Discount</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}

                  <div className="border-t border-slate-100 pt-3 dark:border-slate-800 flex justify-between text-sm font-black text-slate-900 dark:text-slate-100">
                    <span>Total Amount</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                {/* Checkout button */}
                <Link
                  href="/checkout"
                  className="mt-6 w-full flex items-center justify-center gap-2 rounded-full bg-teal-600 py-3 text-xs font-black text-white hover:bg-teal-700 shadow-md transition-all active:scale-95"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </Link>
              </div>

            </div>
          </div>
        )}
      </main>

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
