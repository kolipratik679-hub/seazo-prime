'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSeazoStore } from '@/store/seazoStore';
import { Fish, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { setRole } = useSeazoStore();

  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length < 4) {
      setError('Please enter a 4-digit OTP.');
      return;
    }

    setLoading(true);
    // Mock OTP: 1234
    setTimeout(() => {
      setLoading(false);
      if (otp === '1234' || otp === '0000' || phone === '9876543210') {
        setRole('Admin');
        router.push('/admin/dashboard');
      } else {
        setError('Incorrect OTP. Try "1234" for mock login.');
      }
    }, 1000);
  };

  return (
    <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl backdrop-blur-md">
      
      {/* Brand */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="h-12 w-12 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 mb-3 animate-pulse">
          <Fish className="h-6 w-6 stroke-[2.5]" />
        </div>
        <h2 className="text-xl font-black text-white tracking-tight">SEAZO STAFF PORTAL</h2>
        <p className="text-xs text-slate-500 mt-1.5">Administrative and Manager Authentication</p>
      </div>

      {step === 1 ? (
        /* Step 1: Phone Input */
        <form onSubmit={handlePhoneSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Staff Phone Number
            </label>
            <div className="mt-2 relative">
              <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-bold">+91</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="Enter 10-digit number"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 pl-12 pr-3 text-xs outline-none focus:border-teal-500 text-slate-100"
                maxLength={10}
              />
            </div>
            {error && <p className="mt-2 text-[10px] text-rose-500 font-semibold">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-teal-600 py-2.5 text-xs font-bold text-white hover:bg-teal-500 transition-all disabled:bg-slate-800"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>SEND OTP</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          <span className="text-[10px] text-slate-600 block text-center mt-2">
            Try any number (e.g. 9876543210) to test
          </span>
        </form>
      ) : (
        /* Step 2: OTP Input */
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Enter 4-Digit OTP
            </label>
            <div className="mt-2 relative">
              <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-slate-600" />
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="Enter 4-digit code"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 pl-10 pr-3 text-xs outline-none focus:border-teal-500 text-slate-100 tracking-[0.4em] font-bold"
                maxLength={4}
              />
            </div>
            {error && <p className="mt-2 text-[10px] text-rose-500 font-semibold">{error}</p>}
            <p className="mt-2 text-[10px] text-slate-500 font-semibold">
              SMS sent to +91 {phone}. Enter <strong className="text-teal-400">1234</strong> to login.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 rounded-lg border border-slate-800 py-2.5 text-xs font-bold text-slate-400 hover:bg-slate-800"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-teal-600 py-2.5 text-xs font-bold text-white hover:bg-teal-500 transition-all disabled:bg-slate-800"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>VERIFY LOGIN</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
