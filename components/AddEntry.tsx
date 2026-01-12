
import React, { useState } from 'react';
import { DailyEntry } from '../types';

interface AddEntryProps {
  onSave: (entry: DailyEntry) => void;
  onCancel: () => void;
}

const AddEntry: React.FC<AddEntryProps> = ({ onSave, onCancel }) => {
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    earnings: '',
    kmsDriven: '',
    orders: '',
    hoursWorked: '',
    petrolCost: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: Math.random().toString(36).substr(2, 9),
      date: form.date,
      earnings: Number(form.earnings),
      kmsDriven: Number(form.kmsDriven),
      orders: Number(form.orders),
      hoursWorked: Number(form.hoursWorked),
      petrolCost: form.petrolCost ? Number(form.petrolCost) : undefined
    });
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-800 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-slate-300 shadow-sm";
  const labelClasses = "block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1";

  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="flex items-center justify-between mb-8 px-1">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Daily Record</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fill your today's stats</p>
        </div>
        <button onClick={onCancel} className="bg-white border border-slate-100 p-3 rounded-2xl shadow-sm active:scale-90 transition-all">
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
        <div>
          <label className={labelClasses}>Date of Work</label>
          <input 
            type="date"
            required
            className={inputClasses}
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />
        </div>

        <div>
          <label className={labelClasses}>Total Earnings (₹)</label>
          <input 
            type="number"
            inputMode="numeric"
            required
            placeholder="e.g. 1500"
            className={inputClasses}
            value={form.earnings}
            onChange={e => setForm({ ...form, earnings: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>KMs Driven</label>
            <input 
              type="number"
              inputMode="numeric"
              required
              placeholder="e.g. 85"
              className={inputClasses}
              value={form.kmsDriven}
              onChange={e => setForm({ ...form, kmsDriven: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClasses}>No. of Orders</label>
            <input 
              type="number"
              inputMode="numeric"
              required
              placeholder="e.g. 18"
              className={inputClasses}
              value={form.orders}
              onChange={e => setForm({ ...form, orders: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Hours Worked</label>
            <input 
              type="number"
              inputMode="numeric"
              step="0.5"
              required
              placeholder="e.g. 10.5"
              className={inputClasses}
              value={form.hoursWorked}
              onChange={e => setForm({ ...form, hoursWorked: e.target.value })}
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 mb-2 ml-1">
              <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Petrol Cost (₹)</label>
              <div className="group relative">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="cursor-help"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-[9px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center shadow-xl z-10">
                  Optional. If left empty, we calculate based on your bike mileage.
                </div>
              </div>
            </div>
            <input 
              type="number"
              inputMode="numeric"
              placeholder="Optional"
              className={inputClasses}
              value={form.petrolCost}
              onChange={e => setForm({ ...form, petrolCost: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-200 active:scale-95 transition-all uppercase tracking-widest text-sm"
          >
            Save & Calculate
          </button>
        </div>
      </form>
      <div className="h-10"></div>
    </div>
  );
};

export default AddEntry;
