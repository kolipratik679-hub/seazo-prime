'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSeazoStore, Product } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  ChevronLeft,
  Truck,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  ShoppingCart,
  Star,
  CheckCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { products, addToCart, cart, updateCartQty } = useSeazoStore();

  const product = products.find((p) => p.slug === slug);

  // States
  const [selectedWeight, setSelectedWeight] = useState('500g');
  const [selectedCut, setSelectedCut] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Fallback if product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <CustomerHeader />
        <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-xl font-black text-slate-800 dark:text-slate-200">Product Not Found</h2>
          <p className="mt-2 text-xs text-slate-500">The seafood item you are looking for does not exist.</p>
          <Link href="/" className="mt-6 rounded-full bg-teal-600 px-6 py-2 text-xs font-bold text-white shadow-md">
            Go Back Home
          </Link>
        </main>
        <CustomerFooter />
      </div>
    );
  }

  // Set initial cut if empty
  if (!selectedCut && product.cutTypes.length > 0) {
    setSelectedCut(product.cutTypes[0]);
  }

  // Dynamic pricing calculation based on weight multiplier
  const getWeightMultiplier = (w: string) => {
    switch (w) {
      case '250g': return 0.55;
      case '500g': return 1.0;
      case '1kg': return 1.85;
      case '2kg': return 3.5;
      default: return 1.0;
    }
  };

  const calculatedPrice = Math.round(product.price * getWeightMultiplier(selectedWeight));

  // Gallery images (product image + standard placeholders)
  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=600&q=80',
  ];

  const handleAddToCart = () => {
    addToCart(product, selectedWeight, selectedCut, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  // Check if this specific configuration is already in cart
  const cartItemId = `${product.slug}-${selectedWeight}-${selectedCut.replace(/\s+/g, '-').toLowerCase()}`;
  const existingCartItem = cart.find((item) => item.id === cartItemId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8 flex-1">
        {/* Back Link */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          
          {/* Gallery Section */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={galleryImages[activeImageIdx]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-md bg-teal-600 px-3 py-1 text-xs font-bold text-white shadow-md flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {product.freshness}
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-20 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIdx === idx ? 'border-teal-500 shadow-sm' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Freshness details box */}
            <div className="mt-4 rounded-xl bg-teal-50/50 p-4 border border-teal-100 dark:bg-teal-950/20 dark:border-teal-900/40">
              <h4 className="text-xs font-black text-teal-800 dark:text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Seazo Freshness Guarantee
              </h4>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                We maintain an unbroken cold chain. Seafood is packed in thermal ice pads to ensure it reaches your kitchen at a constant 0-4°C temperature, retaining its premium texture and taste.
              </p>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              {product.category}
            </span>
            <h2 className="mt-1 text-2xl font-black text-slate-800 dark:text-slate-100">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="mt-2 flex items-center gap-1.5">
              <div className="flex text-amber-400">
                <Star className="h-4 w-4 fill-amber-400" />
                <Star className="h-4 w-4 fill-amber-400" />
                <Star className="h-4 w-4 fill-amber-400" />
                <Star className="h-4 w-4 fill-amber-400" />
                <Star className="h-4 w-4 fill-amber-400" />
              </div>
              <span className="text-xs text-slate-400">(45 verified reviews)</span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {product.description}
            </p>

            {/* Weight selector */}
            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Select Gross Weight:
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.weights.map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeight(w)}
                    className={`rounded-lg px-4 py-2 text-xs font-extrabold transition-all border ${
                      selectedWeight === w
                        ? 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                        : 'border-slate-200 hover:border-slate-400 dark:border-slate-700'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">
                Note: Net weight will be approx 10-15% less after cleaning.
              </span>
            </div>

            {/* Cut selector */}
            <div className="mt-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Choose Cut Type:
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                {product.cutTypes.map((cut) => (
                  <button
                    key={cut}
                    onClick={() => setSelectedCut(cut)}
                    className={`flex flex-col items-start rounded-xl p-3 text-left border transition-all ${
                      selectedCut === cut
                        ? 'border-teal-500 bg-teal-50 text-teal-900 shadow-sm dark:bg-teal-950/40 dark:text-teal-300'
                        : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <span className="text-xs font-extrabold">{cut}</span>
                    <span className="text-[9px] text-slate-400 mt-1">No extra charges applied</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing & Cart Action */}
            <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800 flex items-end justify-between">
              <div>
                <span className="text-xs text-slate-400">Total Price</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-100">
                    ₹{calculatedPrice}
                  </span>
                  <span className="text-xs text-slate-500">/ {selectedWeight}</span>
                </div>
              </div>

              {product.inStock ? (
                <div className="flex items-center gap-3">
                  {/* Quantity selector */}
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Add button */}
                  <button
                    onClick={handleAddToCart}
                    className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-2.5 text-xs font-black text-white hover:bg-teal-700 shadow-md transition-all active:scale-95"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>ADD TO CART</span>
                  </button>
                </div>
              ) : (
                <span className="rounded-full bg-rose-100 px-4 py-2 text-xs font-black text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
                  Currently Unavailable
                </span>
              )}
            </div>

            {/* Success toast inside card */}
            {addedToast && (
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 p-2.5 rounded-lg border border-teal-100 dark:border-teal-900/30 animate-pulse">
                <CheckCircle className="h-4 w-4 text-teal-600" />
                <span>Added {quantity} unit(s) of {product.name} ({selectedWeight}, {selectedCut}) to your cart!</span>
              </div>
            )}

            {/* Quick Delivery reassurance */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 dark:border-slate-800">
              <div className="flex items-start gap-2">
                <Truck className="h-5 w-5 text-rose-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">Fast Delivery</span>
                  <span>Shipped within 2 hrs in Ulwe</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <RotateCcw className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">No-Question Refund</span>
                  <span>If not satisfied with freshness</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Mobile sticky Add to Cart bar — sits above bottom nav */}
      {product.inStock && (
        <div className="fixed bottom-[84px] left-3 right-3 z-30 flex sm:hidden items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
          <div>
            <span className="text-base font-black text-slate-900 dark:text-slate-100">₹{calculatedPrice}</span>
            <span className="text-[10px] text-slate-400 ml-1">/ {selectedWeight}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-xs font-black text-white hover:bg-teal-700 shadow-md transition-all active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            ADD TO CART
          </button>
        </div>
      )}

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
