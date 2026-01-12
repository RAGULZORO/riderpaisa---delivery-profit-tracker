
import React, { useMemo } from 'react';
import { AppState, DailyEntry } from '../types';
import { ICONS } from '../constants';

interface DashboardProps {
  state: AppState;
  onAddClick: () => void;
  onDelete: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onAddClick, onDelete }) => {
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = state.entries.find(e => e.date === today);
    const totalProfit = state.entries.reduce((acc, curr) => acc + (curr.netProfit || 0), 0);
    const totalOrders = state.entries.reduce((acc, curr) => acc + curr.orders, 0);

    return {
      todayProfit: todayEntry?.netProfit || 0,
      todayKms: todayEntry?.kmsDriven || 0,
      totalProfit,
      totalOrders
    };
  }, [state.entries]);

  return (
    <div className="p-4 space-y-6">
      {/* Hero Profit Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 shadow-lg shadow-blue-100 text-white">
        <p className="text-blue-100 text-sm font-medium mb-1">Total Net Profit</p>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-4xl font-bold">₹{stats.totalProfit.toLocaleString('en-IN')}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 border-t border-blue-400/30 pt-4">
          <div>
            <p className="text-blue-100 text-[10px] uppercase font-bold tracking-wider mb-1">Today's Profit</p>
            <p className="text-xl font-semibold">₹{stats.todayProfit}</p>
          </div>
          <div>
            <p className="text-blue-100 text-[10px] uppercase font-bold tracking-wider mb-1">Today's KMs</p>
            <p className="text-xl font-semibold">{stats.todayKms} km</p>
          </div>
        </div>
      </div>

      {/* Quick Action */}
      {!state.entries.length && (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center">
            <ICONS.Add className="text-slate-400" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">No Entries Yet</h3>
            <p className="text-sm text-slate-500 max-w-[200px] mx-auto">Start tracking your daily earnings to see real profit.</p>
          </div>
          <button 
            onClick={onAddClick}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold shadow-md shadow-blue-100"
          >
            Add First Entry
          </button>
        </div>
      )}

      {/* Recent Entries */}
      {state.entries.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-slate-800 text-lg">Recent History</h2>
            <button className="text-blue-600 text-xs font-bold uppercase tracking-wider">View All</button>
          </div>
          
          <div className="space-y-3">
            {state.entries.slice(0, 5).map(entry => (
              <EntryCard key={entry.id} entry={entry} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}

      {/* Productivity Insight */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start gap-3">
        <div className="bg-emerald-500 text-white p-2 rounded-lg">
          <ICONS.Fuel className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-emerald-900 text-sm">Smart Tip</h4>
          <p className="text-xs text-emerald-700 leading-relaxed mt-1">
            Yesterday you spent ₹{(state.entries[0]?.petrolCost || 0)} on petrol. 
            Try to reduce engine idling at signals to save ~₹20 daily!
          </p>
        </div>
      </div>
    </div>
  );
};

const EntryCard: React.FC<{ entry: DailyEntry, onDelete: (id: string) => void }> = ({ entry, onDelete }) => (
  <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex justify-between items-center group active:scale-[0.98] transition-all">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-50 rounded-lg flex flex-col items-center justify-center text-slate-400 border border-slate-100">
        <span className="text-[10px] font-bold leading-none">{new Date(entry.date).toLocaleDateString('en-IN', { month: 'short' }).toUpperCase()}</span>
        <span className="text-lg font-bold text-slate-700 leading-none">{new Date(entry.date).getDate()}</span>
      </div>
      <div>
        <p className="font-bold text-slate-800">₹{entry.netProfit?.toLocaleString()}</p>
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
          <span>{entry.kmsDriven} km</span>
          <span>•</span>
          <span>{entry.orders} orders</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <div className="text-right">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Earnings</p>
        <p className="text-sm font-bold text-slate-600">₹{entry.earnings}</p>
      </div>
      <button 
        onClick={() => onDelete(entry.id)}
        className="p-2 text-slate-300 hover:text-red-500"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
      </button>
    </div>
  </div>
);

export default Dashboard;
