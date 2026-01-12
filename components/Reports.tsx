
import React, { useState, useMemo } from 'react';
import { AppState } from '../types';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface ReportsProps {
  state: AppState;
}

type Timeframe = 'daily' | 'weekly' | 'monthly';

const Reports: React.FC<ReportsProps> = ({ state }) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('daily');

  const processedData = useMemo(() => {
    if (state.entries.length === 0) return [];

    const sortedEntries = [...state.entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (timeframe === 'daily') {
      return sortedEntries.slice(-7).map(e => ({
        name: new Date(e.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        profit: e.netProfit || 0,
        earnings: e.earnings || 0,
        orders: e.orders || 0,
        kms: e.kmsDriven || 0,
        hours: e.hoursWorked || 0
      }));
    }

    if (timeframe === 'weekly') {
      const weeks: Record<string, any> = {};
      sortedEntries.forEach(e => {
        const d = new Date(e.date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const mondayDate = new Date(d.setDate(diff));
        const mondayStr = mondayDate.toISOString().split('T')[0];
        
        if (!weeks[mondayStr]) {
          weeks[mondayStr] = { 
            name: mondayDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), 
            profit: 0, 
            earnings: 0, 
            orders: 0, 
            kms: 0, 
            hours: 0 
          };
        }
        weeks[mondayStr].profit += e.netProfit || 0;
        weeks[mondayStr].earnings += e.earnings || 0;
        weeks[mondayStr].orders += e.orders || 0;
        weeks[mondayStr].kms += e.kmsDriven || 0;
        weeks[mondayStr].hours += e.hoursWorked || 0;
      });
      return Object.values(weeks).slice(-6);
    }

    if (timeframe === 'monthly') {
      const months: Record<string, any> = {};
      sortedEntries.forEach(e => {
        const monthKey = e.date.substring(0, 7); // YYYY-MM
        if (!months[monthKey]) {
          const monthDate = new Date(e.date);
          months[monthKey] = { 
            name: monthDate.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }), 
            profit: 0, 
            earnings: 0, 
            orders: 0, 
            kms: 0, 
            hours: 0 
          };
        }
        months[monthKey].profit += e.netProfit || 0;
        months[monthKey].earnings += e.earnings || 0;
        months[monthKey].orders += e.orders || 0;
        months[monthKey].kms += e.kmsDriven || 0;
        months[monthKey].hours += e.hoursWorked || 0;
      });
      return Object.values(months).slice(-12);
    }

    return [];
  }, [state.entries, timeframe]);

  const latestStats = useMemo(() => {
    if (processedData.length === 0) return null;
    const latest = processedData[processedData.length - 1];
    
    return {
      profit: latest.profit,
      earnings: latest.earnings,
      orders: latest.orders,
      kms: latest.kms,
      hours: latest.hours,
      perHour: (latest.profit / (latest.hours || 1)).toFixed(0),
      perOrder: (latest.profit / (latest.orders || 1)).toFixed(0),
      perKm: (latest.profit / (latest.kms || 1)).toFixed(1)
    };
  }, [processedData]);

  const handleExportCSV = () => {
    if (processedData.length === 0) return;
    const headers = ['Period', 'Earnings (₹)', 'Net Profit (₹)', 'Orders', 'KMs Driven', 'Hours Worked'];
    const rows = processedData.map(d => [d.name, d.earnings, d.profit, d.orders, d.kms, d.hours]);
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `kamaai_${timeframe}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (state.entries.length < 1) {
    return (
      <div className="p-8 text-center mt-20">
        <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
        </div>
        <h3 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Analytics Locked</h3>
        <p className="text-slate-600 font-bold mt-2">Add your first entry to see reports.</p>
      </div>
    );
  }

  const periodLabel = timeframe === 'daily' ? 'Latest Day' : timeframe === 'weekly' ? 'Latest Week' : 'Latest Month';

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center px-1">
        <div>
           <h2 className="text-2xl font-black text-slate-800 tracking-tight">Income Reports</h2>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Growth & Efficiency</p>
        </div>
        <div className="flex bg-white border border-slate-100 p-1 rounded-2xl shadow-sm">
          <TabButton active={timeframe === 'daily'} onClick={() => setTimeframe('daily')} label="D" />
          <TabButton active={timeframe === 'weekly'} onClick={() => setTimeframe('weekly')} label="W" />
          <TabButton active={timeframe === 'monthly'} onClick={() => setTimeframe('monthly')} label="M" />
        </div>
      </div>

      {/* Primary Profit Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{periodLabel} Profit</p>
            <p className="text-3xl font-black text-slate-800 tracking-tighter">₹{latestStats?.profit.toLocaleString('en-IN')}</p>
          </div>
          <button 
            onClick={handleExportCSV}
            className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400 hover:text-blue-600 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-50">
          <MetricItem label="₹/Hour" value={latestStats?.perHour || '0'} />
          <MetricItem label="₹/Order" value={latestStats?.perOrder || '0'} />
          <MetricItem label="₹/KM" value={latestStats?.perKm || '0'} />
        </div>

        {/* Aggregated Totals Grid */}
        <div className="grid grid-cols-2 gap-4 mt-4 pt-6 border-t border-slate-50">
           <SummaryItem label="Total Earnings" value={`₹${latestStats?.earnings.toLocaleString()}`} />
           <SummaryItem label="Total Orders" value={`${latestStats?.orders}`} />
           <SummaryItem label="Total Distance" value={`${latestStats?.kms} km`} />
           <SummaryItem label="Total Time" value={`${latestStats?.hours} hr`} />
        </div>
      </div>

      {/* Visual Trend */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 px-1">
          {timeframe} profit trend
        </h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={processedData}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                dy={12} 
              />
              <YAxis 
                hide 
              />
              <Tooltip 
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                cursor={{ stroke: '#2563eb', strokeWidth: 2, strokeDasharray: '4 4' }}
                formatter={(value: any) => [`₹${value}`, 'Net Profit']}
              />
              <Area 
                type="monotone" 
                dataKey="profit" 
                stroke="#2563eb" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorProfit)" 
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="h-10"></div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, onClick: () => void, label: string }> = ({ active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:text-slate-600'}`}
  >
    {label}
  </button>
);

const MetricItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="text-center">
    <p className="text-[9px] text-slate-400 font-black uppercase tracking-tight mb-0.5">{label}</p>
    <p className="text-sm font-black text-slate-700">₹{value}</p>
  </div>
);

const SummaryItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="bg-slate-50/50 p-3.5 rounded-2xl border border-slate-100/50">
    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
    <p className="text-sm font-black text-slate-800">{value}</p>
  </div>
);

export default Reports;
