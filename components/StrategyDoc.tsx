
import React from 'react';

const StrategyDoc: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Section */}
      <div className="bg-blue-600 p-8 text-white">
        <h1 className="text-3xl font-black tracking-tight mb-2">Product Strategy</h1>
        <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px]">Kamaai Tracker v1.0 • Internal Document</p>
      </div>

      <div className="p-4 -mt-6 space-y-6">
        {/* Mission Card */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-blue-900/5">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/></svg>
          </div>
          <h2 className="text-xl font-black text-slate-800 mb-2">The Mission</h2>
          <p className="text-slate-500 font-medium leading-relaxed">
            To eliminate <span className="text-blue-600 font-bold">Revenue Illusion</span> for India's 3M+ gig workers. We turn complex daily payouts into a single, honest "Net Profit" number.
          </p>
        </div>

        {/* Problem vs Solution */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-[#2d3139] p-6 rounded-[2rem] text-white">
            <h3 className="text-blue-400 font-black uppercase tracking-widest text-[10px] mb-3">The Problem</h3>
            <p className="text-slate-300 font-bold text-lg leading-tight">
              Riders see ₹1,500 in their app, but don't realize they only kept ₹850 after petrol & wear-and-tear.
            </p>
          </div>
          <div className="bg-emerald-600 p-6 rounded-[2rem] text-white shadow-lg shadow-emerald-100">
            <h3 className="text-emerald-200 font-black uppercase tracking-widest text-[10px] mb-3">The Solution</h3>
            <p className="text-white font-bold text-lg leading-tight">
              A 5-second entry tool that auto-calculates profit based on bike mileage and live fuel prices.
            </p>
          </div>
        </div>

        {/* Key Business Logic */}
        <div className="space-y-4">
          <h3 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] px-2">Financial Formulas</h3>
          <div className="grid grid-cols-1 gap-3">
             <FormulaCard label="Fuel Expense" formula="(KM Driven / Mileage) × Price" />
             <FormulaCard label="Net Profit" formula="Earnings - Fuel Expense" />
             <FormulaCard label="Efficiency Score" formula="Profit / (Hours × KM)" />
          </div>
        </div>

        {/* Technical Architecture */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-blue-500 font-black uppercase tracking-widest text-[10px] mb-4">Data Architecture (Supabase)</h3>
          <div className="bg-slate-900 rounded-2xl p-4 overflow-x-auto">
            <pre className="text-[11px] font-mono text-blue-300 leading-relaxed">
{`-- User Profile Table
CREATE TABLE users (
  id uuid PRIMARY KEY,
  phone text UNIQUE,
  name text,
  mileage float,
  fuel_price float
);

-- Daily Earnings Table
CREATE TABLE entries (
  user_id uuid REFERENCES users,
  date date,
  earnings int,
  kms_driven int,
  profit float
);`}
            </pre>
          </div>
        </div>

        {/* Roadmap */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-slate-400 font-black uppercase tracking-widest text-[10px] mb-6">Growth Roadmap</h3>
          <div className="space-y-6">
            <RoadmapStep 
              step="01" 
              title="Profit Tracker" 
              desc="MVP for Swiggy/Zomato riders to track daily net cash."
              active={true}
            />
            <RoadmapStep 
              step="02" 
              title="Rider Community" 
              desc="Peer leaderboards: Who is the most efficient rider in the city?"
              active={false}
            />
            <RoadmapStep 
              step="03" 
              title="Financial Services" 
              desc="Micro-insurance and fuel loans based on verified profit history."
              active={false}
            />
          </div>
        </div>

        <div className="text-center py-10">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Kamaai Tracker © 2024</p>
        </div>
      </div>
    </div>
  );
};

const FormulaCard: React.FC<{ label: string, formula: string }> = ({ label, formula }) => (
  <div className="bg-white border border-slate-100 p-4 rounded-2xl flex justify-between items-center shadow-sm">
    <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{label}</span>
    <code className="text-[11px] bg-slate-50 text-blue-600 px-3 py-1 rounded-lg font-bold border border-blue-50">
      {formula}
    </code>
  </div>
);

const RoadmapStep: React.FC<{ step: string, title: string, desc: string, active: boolean }> = ({ step, title, desc, active }) => (
  <div className="flex gap-4">
    <div className={`text-sm font-black ${active ? 'text-blue-600' : 'text-slate-300'}`}>{step}</div>
    <div className={`flex-1 pb-6 ${active ? '' : 'opacity-40'} border-l-2 border-slate-100 pl-4 relative -ml-1`}>
      <div className={`absolute top-0 -left-[5px] w-2 h-2 rounded-full ${active ? 'bg-blue-600' : 'bg-slate-200'}`} />
      <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight -mt-1">{title}</h4>
      <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default StrategyDoc;
