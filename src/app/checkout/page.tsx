'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RoleSwitcher from '@/components/RoleSwitcher';
import MobileBottomNav from '@/components/MobileBottomNav';
import {
  CreditCard,
  MapPin,
  Phone,
  User,
  Truck,
  ArrowRight,
  ShieldCheck,
  Building,
  Check
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, customers, activeCustomerId, placeOrder, clearCart, deliveryZones } = useSeazoStore();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const activeAddress = customer?.addresses[0];

  // Forms State
  const [name, setName] = useState(customer?.name || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [address, setAddress] = useState(activeAddress?.address || '');
  const [sector, setSector] = useState(activeAddress?.sector || 'Ulwe Sector 5');
  const [landmark, setLandmark] = useState(activeAddress?.landmark || '');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Razorpay'>('COD');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <CustomerHeader />
        <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-xl font-black text-slate-800 dark:text-slate-200">Your Cart is Empty</h2>
          <p className="mt-2 text-xs text-slate-500">Add some fresh seafood before checking out.</p>
          <button
            onClick={() => router.push('/')}
            className="mt-6 rounded-full bg-teal-600 px-6 py-2 text-xs font-bold text-white shadow-md"
          >
            Go Back to Shop
          </button>
        </main>
        <CustomerFooter />
      </div>
    );
  }

  // Invoice calculations
  const subtotal = cart.reduce((sum, item) => {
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

  // Delivery charge based on sector selection
  const selectedZone = deliveryZones.find((z) => z.name === sector);
  const minFreeAmount = selectedZone ? selectedZone.minOrderForFreeDelivery : 500;
  const zoneCharge = selectedZone ? selectedZone.charge : 40;
  const deliveryCharge = subtotal >= minFreeAmount ? 0 : zoneCharge;

  // Let's check discount (flat off if above 1000)
  const discount = subtotal > 1000 ? 100 : 0;
  const total = subtotal + deliveryCharge - discount;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};

    if (!name.trim()) tempErrors.name = 'Name is required';
    if (!phone.trim() || phone.length < 10) tempErrors.phone = 'Valid phone number is required';
    if (!address.trim()) tempErrors.address = 'Full delivery address is required';
    if (!landmark.trim()) tempErrors.landmark = 'Landmark is required';

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      // Scroll to errors
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setLoading(true);

    // Prepare items format for order placement
    const orderItems = cart.map((item) => {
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
      
      return {
        productId: item.product.id,
        name: item.product.name,
        slug: item.product.slug,
        price: itemPrice,
        image: item.product.image,
        weight: item.weight,
        cutType: item.cutType,
        quantity: item.quantity
      };
    });

    // Simulate payment loading for 1.5 seconds
    setTimeout(() => {
      const newOrder = placeOrder({
        customerName: name,
        customerPhone: phone,
        address,
        sector,
        landmark,
        items: orderItems,
        subtotal,
        deliveryCharge,
        discount,
        total,
        paymentMethod,
        paymentStatus: paymentMethod === 'Razorpay' ? 'Paid' : 'Pending'
      });

      clearCart();
      setLoading(false);
      router.push(`/order/success?id=${newOrder.id}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <CustomerHeader />

      <main className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex-1 w-full">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
          Secure Checkout
        </h2>

        <form onSubmit={handlePlaceOrder} className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Shipping Forms */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Delivery Details Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-3 dark:border-slate-800">
                <MapPin className="h-4 w-4 text-teal-600" />
                Delivery Information
              </h3>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">Recipient Name</label>
                  <div className="mt-1.5 relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                      placeholder="e.g. Rohan Sharma"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-[10px] text-rose-500 font-semibold">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">Mobile Number</label>
                  <div className="mt-1.5 relative">
                    <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/[^0-9]/g, ''));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                      placeholder="10-digit number"
                      maxLength={10}
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-[10px] text-rose-500 font-semibold">{errors.phone}</p>}
                </div>

                {/* Sector Selector */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">Sector (Ulwe Navi Mumbai)</label>
                  <div className="mt-1.5 relative">
                    <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      <option value="Ulwe Sector 5">Ulwe Sector 5</option>
                      <option value="Ulwe Sector 8">Ulwe Sector 8</option>
                      <option value="Ulwe Sector 17">Ulwe Sector 17</option>
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">Full House / Flat No. & Building Name</label>
                  <textarea
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                    }}
                    rows={2}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="e.g. B-402, Sea Breeze Heights, Sector 5..."
                  />
                  {errors.address && <p className="mt-1 text-[10px] text-rose-500 font-semibold">{errors.address}</p>}
                </div>

                {/* Landmark */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">Landmark</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => {
                      setLandmark(e.target.value);
                      if (errors.landmark) setErrors((prev) => ({ ...prev, landmark: '' }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 py-2 px-3 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="e.g. Near Sports Complex / D-Mart / Railway Station"
                  />
                  {errors.landmark && <p className="mt-1 text-[10px] text-rose-500 font-semibold">{errors.landmark}</p>}
                </div>
              </div>
            </div>

            {/* Payment Method Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-3 dark:border-slate-800">
                <CreditCard className="h-4 w-4 text-teal-600" />
                Select Payment Option
              </h3>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* COD Option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`flex items-center gap-3 p-4 rounded-xl text-left border transition-all ${
                    paymentMethod === 'COD'
                      ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/20 text-slate-800 dark:text-teal-400 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'COD' ? 'border-teal-600' : 'border-slate-300'
                  }`}>
                    {paymentMethod === 'COD' && <div className="h-2 w-2 rounded-full bg-teal-600" />}
                  </div>
                  <div>
                    <span className="text-xs font-black block">Cash On Delivery</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Pay in cash or UPI at delivery time</span>
                  </div>
                </button>

                {/* Razorpay Option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Razorpay')}
                  className={`flex items-center gap-3 p-4 rounded-xl text-left border transition-all ${
                    paymentMethod === 'Razorpay'
                      ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/20 text-slate-800 dark:text-teal-400 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'Razorpay' ? 'border-teal-600' : 'border-slate-300'
                  }`}>
                    {paymentMethod === 'Razorpay' && <div className="h-2 w-2 rounded-full bg-teal-600" />}
                  </div>
                  <div>
                    <span className="text-xs font-black block">Online Payment (Razorpay)</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Pay securely via Cards, Netbanking, UPI</span>
                  </div>
                </button>
              </div>
            </div>

          </div>

          {/* Cart Invoice summary */}
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-2 dark:border-slate-800">
                Summary ({cart.length} item{cart.length > 1 ? 's' : ''})
              </h3>

              {/* Items checklist */}
              <div className="mt-3 divide-y divide-slate-50 dark:divide-slate-800 max-h-[180px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="py-2.5 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-extrabold text-slate-700 dark:text-slate-300 block">
                        {item.product.name}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        {item.weight} | {item.cutType} x {item.quantity}
                      </span>
                    </div>
                    <span className="font-bold text-slate-950 dark:text-slate-100">
                      ₹{Math.round(item.product.price * (item.weight === '250g' ? 0.55 : item.weight === '1kg' ? 1.85 : item.weight === '2kg' ? 3.5 : 1.0)) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Delivery Charges ({sector})</span>
                  <span>{deliveryCharge === 0 ? <strong className="text-teal-600">FREE</strong> : `₹${deliveryCharge}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-teal-600 font-bold">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="border-t border-slate-100 pt-3 dark:border-slate-800 flex justify-between text-sm font-black text-slate-900 dark:text-slate-100">
                  <span>Grand Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full flex items-center justify-center gap-2 rounded-full bg-teal-600 py-3 text-xs font-black text-white hover:bg-teal-700 shadow-md transition-all active:scale-95 disabled:bg-slate-400"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>PROCESSING ORDER...</span>
                  </div>
                ) : (
                  <>
                    <span>CONFIRM & PLACE ORDER</span>
                    <ArrowRight className="h-4 w-4 stroke-[3]" />
                  </>
                )}
              </button>
            </div>

            {/* Reassurance text */}
            <div className="bg-slate-100 p-4 rounded-xl text-[10px] text-slate-500 leading-relaxed dark:bg-slate-900/60 dark:text-slate-400 flex flex-col gap-2">
              <span className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Seazo Safety Protocols
              </span>
              <p>
                Our delivery staff sanitize regularly. Fresh seafood is processed in FSSAI-compliant facilities and temperature recorded at dispatch.
              </p>
            </div>
          </div>
        </form>
      </main>

      <RoleSwitcher />
      <MobileBottomNav />
      <CustomerFooter />
    </div>
  );
}
