
import React from 'react';
import { AppState, UserProfile } from '../types';

interface ProfileProps {
  state: AppState;
  onUpdate: (user: UserProfile) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ state, onUpdate, onLogout }) => {
  const [user, setUser] = React.useState<UserProfile>(state.user!);

  const handleSave = () => {
    onUpdate(user);
    alert('Settings Saved!');
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      onLogout();
    }
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 font-bold text-slate-800 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-slate-300 shadow-sm";
  const labelClasses = "block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-1.5 ml-1";

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-4 py-6 px-6 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/30">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg shadow-blue-100">
          {user.name?.[0] || 'R'}
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">{user.name}</h2>
          <p className="text-sm text-slate-400 font-medium tracking-tight">{user.phone}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 px-1">Personal & Bike Info</h3>
        
        <div className="space-y-5 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/30">
          <div>
            <label className={labelClasses}>Full Name</label>
            <input 
              className={inputClasses}
              value={user.name}
              onChange={e => setUser({ ...user, name: e.target.value })}
            />
          </div>

          <div>
            <label className={labelClasses}>Bike Model</label>
            <input 
              className={inputClasses}
              value={user.bikeModel}
              onChange={e => setUser({ ...user, bikeModel: e.target.value })}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClasses}>Mileage (km/L)</label>
              <input 
                type="number"
                className={inputClasses}
                value={user.averageMileage}
                onChange={e => setUser({ ...user, averageMileage: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className={labelClasses}>Petrol Price (₹)</label>
              <input 
                type="number"
                className={inputClasses}
                value={user.petrolPrice}
                onChange={e => setUser({ ...user, petrolPrice: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-100 active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          Save Profile
        </button>
      </div>

      <div className="pt-4 space-y-2">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 px-1">More Settings</h3>
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/30 overflow-hidden">
            <SettingsLink label="Help & Support" />
            <SettingsLink label="Privacy Policy" />
            <button 
                onClick={handleLogout}
                className="w-full text-red-500 font-bold py-5 px-6 text-sm text-left flex justify-between items-center bg-red-50/20 hover:bg-red-50 transition-colors"
            >
                <span>Logout Account</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
            </button>
        </div>
      </div>
    </div>
  );
};

const SettingsLink: React.FC<{ label: string }> = ({ label }) => (
    <div className="w-full flex justify-between items-center py-5 px-6 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer">
        <span className="text-sm font-bold text-slate-700">{label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    </div>
);

export default Profile;
