'use client';

import React from 'react';
import Link from 'next/link';
import { useSeazoStore, Product } from '@/store/seazoStore';
import { Plus, Minus, Flame } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, updateCartQty, removeFromCart } = useSeazoStore();

  const defaultWeight = product.weights[0] || '500g';
  const defaultCut = product.cutTypes[0] || 'Whole Cleaned';

  const cartItemId = `${product.slug}-${defaultWeight}-${defaultCut.replace(/\s+/g, '-').toLowerCase()}`;
  const cartItem = cart.find((item) => item.id === cartItemId);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, defaultWeight, defaultCut, 1);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    if (cartItem) updateCartQty(cartItemId, cartItem.quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    if (cartItem) {
      if (cartItem.quantity === 1) removeFromCart(cartItemId);
      else updateCartQty(cartItemId, cartItem.quantity - 1);
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">

      {/* Image */}
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {product.popular && (
          <span className="absolute left-2 top-2 flex items-center gap-0.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-sm">
            <Flame className="h-2.5 w-2.5 fill-white" />
            Hot
          </span>
        )}

        <span className="absolute bottom-2 left-2 rounded-md bg-teal-600/90 px-1.5 py-0.5 text-[9px] font-medium text-white backdrop-blur-sm">
          {product.freshness}
        </span>

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-[1px]">
            <span className="rounded-full bg-rose-600 px-3 py-1 text-[10px] font-black uppercase text-white">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <div className="text-[9px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          {product.category}
        </div>
        <Link href={`/product/${product.slug}`} className="mt-0.5 block">
          <h3 className="font-bold text-xs sm:text-sm text-slate-800 line-clamp-2 leading-tight group-hover:text-teal-600 dark:text-slate-200">
            {product.name}
          </h3>
        </Link>

        {/* Price + Add to Cart */}
        <div className="mt-2.5 sm:mt-4 flex items-center justify-between gap-1.5 border-t border-slate-50 pt-2 sm:pt-3 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex items-baseline gap-0.5">
              <span className="text-sm sm:text-base font-black text-slate-900 dark:text-slate-100">
                ₹{product.price}
              </span>
              <span className="text-[9px] text-slate-400 hidden sm:inline">
                /{defaultWeight}
              </span>
            </div>
            <div className="text-[9px] text-slate-400 truncate hidden sm:block">
              {defaultCut}
            </div>
          </div>

          {product.inStock ? (
            cartItem ? (
              /* Quantity Stepper */
              <div className="flex items-center rounded-full border border-teal-200 bg-teal-50 dark:border-teal-800 dark:bg-teal-950/40">
                <button
                  onClick={handleDecrement}
                  className="rounded-full p-1.5 sm:p-1.5 text-teal-700 hover:bg-teal-100 dark:text-teal-300 dark:hover:bg-teal-900 active:scale-90 transition-transform"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[3]" />
                </button>
                <span className="w-5 text-center text-xs font-black text-teal-800 dark:text-teal-200">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  className="rounded-full p-1.5 text-teal-700 hover:bg-teal-100 dark:text-teal-300 dark:hover:bg-teal-900 active:scale-90 transition-transform"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[3]" />
                </button>
              </div>
            ) : (
              /* Add Button */
              <button
                onClick={handleAdd}
                className="flex items-center justify-center gap-0.5 rounded-full bg-teal-600 p-2 sm:px-4 sm:py-1.5 text-white transition-all hover:bg-teal-700 active:scale-90"
                aria-label={`Add ${product.name} to cart`}
              >
                <Plus className="h-4 w-4 stroke-[3]" />
                <span className="hidden sm:inline text-xs font-bold">ADD</span>
              </button>
            )
          ) : (
            <button
              disabled
              className="rounded-full bg-slate-100 px-2 py-1.5 text-[10px] font-bold text-slate-400 cursor-not-allowed dark:bg-slate-800"
            >
              N/A
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
