
import React, { useState, useEffect } from 'react';
import { View, UserProfile, DailyEntry, AppState } from './types';
import { ICONS, APP_NAME } from './constants';
import { supabase } from './lib/supabase';
import Dashboard from './components/Dashboard';
import AddEntry from './components/AddEntry';
import Reports from './components/Reports';
import Profile from './components/Profile';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [activePhone, setActivePhone] = useState<string | null>(localStorage.getItem('rider_phone'));
  const [state, setState] = useState<AppState>({
    user: null,
    entries: []
  });

  const fetchData = async () => {
    if (!activePhone) {
        setLoading(false);
        return;
    }

    setLoading(true);
    setSyncError(null);
    try {
      // 1. Fetch User Profile by Phone
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('phone', activePhone)
        .maybeSingle();

      if (userError) throw userError;

      if (userData) {
        setState(prev => ({
          ...prev,
          user: {
            id: userData.id,
            name: userData.name,
            phone: userData.phone,
            bikeModel: userData.bike_model,
            averageMileage: userData.average_mileage,
            petrolPrice: userData.petrol_price
          }
        }));

        // 2. Fetch Daily Entries for this user
        const { data: entriesData, error: entriesError } = await supabase
          .from('entries')
          .select('*')
          .eq('user_id', userData.id)
          .order('date', { ascending: false });

        if (entriesError) throw entriesError;

        if (entriesData) {
          const formattedEntries: DailyEntry[] = entriesData.map(e => ({
            id: e.id,
            date: e.date,
            earnings: e.earnings,
            kmsDriven: e.kms_driven,
            orders: e.orders,
            hoursWorked: e.hours_worked,
            petrolCost: e.petrol_cost,
            netProfit: e.net_profit
          }));
          setState(prev => ({ ...prev, entries: formattedEntries }));
        }
      } else {
        // Phone in storage but not found in DB
        handleLogout();
      }
    } catch (err: any) {
      console.error('Data sync error:', err);
      setSyncError(err.message || 'Unable to connect to database. Please check your internet or Supabase status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activePhone]);

  const handleLogin = (phone: string) => {
    localStorage.setItem('rider_phone', phone);
    setActivePhone(phone);
  };

  const handleLogout = () => {
    localStorage.removeItem('rider_phone');
    setActivePhone(null);
    setState({ user: null, entries: [] });
    setCurrentView(View.LOGIN);
  };

  const addEntry = async (entry: DailyEntry) => {
    if (!state.user) return;

    let petrolCost: number;
    if (entry.petrolCost !== undefined && entry.petrolCost !== null && !isNaN(entry.petrolCost)) {
      petrolCost = entry.petrolCost;
    } else {
      const petrolUsed = entry.kmsDriven / state.user.averageMileage;
      petrolCost = Math.round(petrolUsed * state.user.petrolPrice);
    }
    
    const netProfit = Math.round(entry.earnings - petrolCost);

    const { data, error } = await supabase
      .from('entries')
      .insert([{
        user_id: state.user.id,
        date: entry.date,
        earnings: entry.earnings,
        kms_driven: entry.kmsDriven,
        orders: entry.orders,
        hours_worked: entry.hoursWorked,
        petrol_cost: petrolCost,
        net_profit: netProfit
      }])
      .select()
      .single();

    if (error) {
      alert('Error saving entry: ' + error.message);
      return;
    }

    if (data) {
      setState(prev => ({
        ...prev,
        entries: [{
            id: data.id,
            date: data.date,
            earnings: data.earnings,
            kmsDriven: data.kms_driven,
            orders: data.orders,
            hoursWorked: data.hours_worked,
            petrolCost: data.petrol_cost,
            netProfit: data.net_profit
        }, ...prev.entries]
      }));
      setCurrentView(View.DASHBOARD);
    }
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from('entries').delete().eq('id', id);
    if (!error) {
      setState(prev => ({ ...prev, entries: prev.entries.filter(e => e.id !== id) }));
    } else {
      alert('Failed to delete entry');
    }
  };

  const updateProfile = async (user: UserProfile) => {
    const { error } = await supabase
      .from('users')
      .update({
        name: user.name,
        bike_model: user.bikeModel,
        average_mileage: user.averageMileage,
        petrol_price: user.petrolPrice
      })
      .eq('id', user.id);

    if (!error) {
      setState(prev => ({ ...prev, user }));
    } else {
      alert('Update failed: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white p-6 text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Syncing Your Profits...</p>
      </div>
    );
  }

  if (syncError) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50 p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <h2 className="text-xl font-black text-slate-800 mb-2">Connection Error</h2>
        <p className="text-slate-500 font-medium text-sm mb-8 leading-relaxed max-w-xs">{syncError}</p>
        <div className="space-y-3 w-full max-w-xs">
          <button 
            onClick={() => fetchData()}
            className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            Retry Sync
          </button>
          <button 
            onClick={handleLogout}
            className="w-full bg-white border border-slate-200 text-slate-500 font-black py-4 rounded-2xl active:scale-95 transition-all uppercase tracking-widest text-[10px]"
          >
            Reset Session
          </button>
        </div>
      </div>
    );
  }

  if (!activePhone || !state.user) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard state={state} onAddClick={() => setCurrentView(View.ADD_ENTRY)} onDelete={deleteEntry} />;
      case View.ADD_ENTRY:
        return <AddEntry onSave={addEntry} onCancel={() => setCurrentView(View.DASHBOARD)} />;
      case View.REPORTS:
        return <Reports state={state} />;
      case View.PROFILE:
        return <Profile state={state} onUpdate={updateProfile} onLogout={handleLogout} />;
      default:
        return <Dashboard state={state} onAddClick={() => setCurrentView(View.ADD_ENTRY)} onDelete={deleteEntry} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2.5">
          <ICONS.Logo className="w-9 h-9 text-blue-600" />
          <h1 className="font-black text-xl text-slate-800 tracking-tighter">{APP_NAME}</h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        {renderView()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center py-2 px-1 z-50">
        <NavButton active={currentView === View.DASHBOARD} onClick={() => setCurrentView(View.DASHBOARD)} icon={<ICONS.Dashboard className="w-6 h-6" />} label="Home" />
        <NavButton active={currentView === View.ADD_ENTRY} onClick={() => setCurrentView(View.ADD_ENTRY)} icon={<ICONS.Add className="w-6 h-6" />} label="Entry" />
        <NavButton active={currentView === View.REPORTS} onClick={() => setCurrentView(View.REPORTS)} icon={<ICONS.Reports className="w-6 h-6" />} label="Reports" />
        <NavButton active={currentView === View.PROFILE} onClick={() => setCurrentView(View.PROFILE)} icon={<ICONS.Profile className="w-6 h-6" />} label="Profile" />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 flex-1 py-1 transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}>
    {icon}
    <span className="text-[10px] font-black uppercase tracking-wider">{label}</span>
  </button>
);

export default App;
