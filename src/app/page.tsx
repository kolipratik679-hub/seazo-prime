'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import ProductCard from '@/components/ProductCard';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  Fish,
  Flame,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Truck,
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import Link from 'next/link';

// ─── Inner component (uses useSearchParams) ───────────────────────────────────
function HomeContent() {
  const { products, categories, cart } = useSeazoStore();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlCategory = searchParams.get('category');
    if (urlSearch) setSearchQuery(urlSearch);
    if (urlCategory) setSelectedCategory(urlCategory);
  }, [searchParams]);

  const handleCategorySelect = (categoryName: string | null) => {
    setLoading(true);
    setSelectedCategory(categoryName);
    setTimeout(() => setLoading(false), 400);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const popularProducts = products.filter((p) => p.popular && p.inStock);

  const totalCartQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="mx-auto max-w-7xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300 backdrop-blur-sm">
              <Sparkles className="h-3 w-3" />
              100% Fresh Chemical-Free Seafood
            </span>
            <h1 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Fresh Seafood, <br />
              <span className="text-teal-400">Delivered in 2 Hours</span>
            </h1>
            <p className="mt-3 text-sm text-slate-300 max-w-md">
              Sourced from early morning daily catch. Scaled, gutted, cleaned and cut exactly the
              way you want. Ready to cook!
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-teal-700/50 pt-5">
              {[
                { icon: Truck, title: '2 Hr Delivery', sub: 'Sector 5, 8 & 17' },
                { icon: ShieldCheck, title: 'Ice-Chilled', sub: 'Never Frozen' },
                { icon: HeartHandshake, title: 'Custom Cuts', sub: 'Pan Fry & Curry' },
              ].map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <Icon className="h-5 w-5 text-teal-400 mb-1" />
                  <span className="text-[11px] font-bold block text-white">{title}</span>
                  <span className="text-[10px] text-slate-400">{sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image — desktop only */}
          <div className="relative hidden md:block aspect-[4/3] rounded-2xl overflow-hidden border-2 border-teal-700/30 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
              alt="Fresh Raw Seafood Salmon Steaks"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <span className="text-[10px] font-black uppercase text-teal-400 tracking-wider">
                Monsoon Special Deal
              </span>
              <h3 className="font-extrabold text-sm text-white">
                Get Flat ₹100 Off on orders above ₹1000!
              </h3>
              <p className="text-[10px] text-slate-300">
                Use promo code: <strong className="text-white">SEAZO100</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main content ─────────────────────────────────────────────── */}
      <main className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 py-5 sm:py-8 flex-1">

        {/* Categories */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-800 dark:text-slate-200">
              Shop by Category
            </h2>
            {selectedCategory && (
              <button
                onClick={() => handleCategorySelect(null)}
                className="text-xs font-extrabold text-teal-600 hover:text-teal-700 dark:text-teal-400"
              >
                Clear Filter
              </button>
            )}
          </div>

          <div className="flex gap-3 overflow-x-auto pb-3 -mx-3 px-3 sm:mx-0 sm:px-0 scrollbar-none">
            {/* All */}
            <button
              onClick={() => handleCategorySelect(null)}
              className={`flex flex-shrink-0 flex-col items-center rounded-xl p-2.5 border transition-all ${
                selectedCategory === null
                  ? 'border-teal-500 bg-teal-50 text-teal-900 shadow-sm dark:bg-teal-950/30 dark:text-teal-300'
                  : 'border-slate-100 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="h-11 w-11 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-1.5">
                <Fish className="h-5 w-5 text-teal-600" />
              </div>
              <span className="text-[11px] font-bold whitespace-nowrap">All</span>
            </button>

            {categories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.name)}
                  className={`flex flex-shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 border transition-all ${
                    isActive
                      ? 'border-teal-500 bg-teal-50 text-teal-900 shadow-sm dark:bg-teal-950/30 dark:text-teal-300'
                      : 'border-slate-100 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                  />
                  <div className="text-left">
                    <span className="text-[11px] font-black block whitespace-nowrap">{cat.name}</span>
                    <span className="text-[9px] text-slate-400 block max-w-[100px] truncate">
                      {cat.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Popular section */}
        {!searchQuery && !selectedCategory && popularProducts.length > 0 && (
          <section className="mt-6 sm:mt-10">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="h-5 w-5 text-amber-500 fill-amber-500" />
              <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-800 dark:text-slate-200">
                Popular Seafood Deals
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {popularProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Full catalog */}
        <section className="mt-6 sm:mt-10">
          <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-800 dark:text-slate-200 mb-3">
            {selectedCategory ? `${selectedCategory} Collection` : 'Fresh Catch Catalog'}
            {searchQuery && ` — "${searchQuery}"`}
          </h2>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="aspect-[4/3] w-full rounded-xl bg-slate-200 dark:bg-slate-800 mb-3" />
                  <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800 mb-2" />
                  <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800 mb-3" />
                  <div className="flex justify-between items-center">
                    <div className="h-5 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <ShoppingBag className="h-14 w-14 text-slate-300 mb-4 stroke-[1.5]" />
              <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">
                No Seafood Found
              </h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                We couldn't find any fresh catches matching your filters.
              </p>
              <button
                onClick={() => { setSearchQuery(''); handleCategorySelect(null); }}
                className="mt-5 rounded-full bg-teal-600 px-6 py-2 text-xs font-bold text-white shadow-md hover:bg-teal-700"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* ── Sticky Cart Bar (desktop / large mobile only — sits ABOVE bottom nav) ── */}
      {totalCartQty > 0 && (
        <div className="fixed z-30 bottom-[84px] left-3 right-3 rounded-2xl sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2 sm:w-auto sm:min-w-[360px] bg-teal-600 text-white px-4 py-3 shadow-[0_8px_30px_rgba(13,148,136,0.35)] flex items-center justify-between border border-teal-500">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/20 p-2">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-black leading-none">
                {totalCartQty} Item{totalCartQty > 1 ? 's' : ''} in Cart
              </p>
              <p className="text-sm font-black mt-0.5">₹{totalCartAmount.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-1 text-xs font-black bg-white text-teal-800 px-4 py-2 rounded-full hover:bg-teal-50 shadow-sm transition-colors"
          >
            View Cart
            <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
          </Link>
        </div>
      )}

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}

// ─── Page export ──────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
