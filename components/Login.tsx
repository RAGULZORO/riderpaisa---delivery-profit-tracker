
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { ICONS, APP_NAME } from '../constants';

interface LoginProps {
  onLoginSuccess: (phone: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError("Please enter a valid 10-digit number");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formattedPhone = `+91${phone.slice(-10)}`;

      const { data: existingUser } = await supabase
        .from('users')
        .select('id, name')
        .eq('phone', formattedPhone)
        .maybeSingle();

      if (existingUser) {
        onLoginSuccess(formattedPhone);
      } else {
        if (!name.trim()) {
          setError("Welcome! Please enter your name to create your account.");
          setLoading(false);
          return;
        }

        const { error: insertError } = await supabase
          .from('users')
          .insert([{
            phone: formattedPhone,
            name: name.trim(),
            bike_model: 'Splendor Plus',
            average_mileage: 65,
            petrol_price: 105.5
          }]);

        if (insertError) {
          setError("Could not create account. Try again.");
        } else {
          onLoginSuccess(formattedPhone);
        }
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-slate-300 shadow-sm";
  const labelClasses = "block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 pt-16">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-6 flex justify-center">
            <ICONS.Logo className="w-20 h-20 text-blue-600 shadow-2xl shadow-blue-200 rounded-[2rem]" />
        </div>
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter mb-2">{APP_NAME}</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Real Profit Tracker for Riders</p>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className={labelClasses}>Mobile Number</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-black border-r border-slate-200 pr-3 z-10 select-none">+91</span>
              <input 
                type="text"
                inputMode="numeric"
                required
                autoFocus
                placeholder="9876543210"
                className={`${inputClasses} pl-20 text-xl tracking-wider`}
                value={phone}
                onChange={e => {
                    setError('');
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                }}
              />
            </div>
          </div>

          <div>
            <label className={labelClasses}>Full Name</label>
            <input 
              type="text"
              placeholder="Enter your name"
              className={inputClasses}
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <p className="text-[10px] text-slate-400 mt-2 italic px-1">First time? Enter your name to register.</p>
          </div>

          {error && (
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
              <p className="text-red-600 text-[11px] font-bold text-center leading-tight">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading || phone.length < 10}
            className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 uppercase tracking-[0.15em] text-sm"
          >
            {loading ? 'Entering...' : 'Start Tracking'}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </form>
      </div>

      <div className="mt-auto pt-10 text-center pb-4">
        <div className="flex justify-center items-center gap-6 opacity-30 grayscale saturate-0">
            <span className="font-black italic text-slate-800 text-[10px] tracking-tighter">ZOMATO</span>
            <span className="font-black italic text-slate-800 text-[10px] tracking-tighter">SWIGGY</span>
            <span className="font-black italic text-slate-800 text-[10px] tracking-tighter">RAPIDO</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
