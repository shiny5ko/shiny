
import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, Users, History, LogOut, Home, CheckCircle2, Key } from 'lucide-react';
import { useStore } from '../../store';

const ControlCenter: React.FC = () => {
  const { logout } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [verified, setVerified] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [error, setError] = useState('');

  const handleSecurityCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const target2FA = process.env.SUPER_ADMIN_2FA_SECRET;
    const targetKey = process.env.SUPER_ADMIN_ACCESS_KEY;

    if (!target2FA || !targetKey) {
      setError('System Environment Error. Lockdown active.');
      return;
    }

    if (mfaCode === target2FA && accessKey === targetKey) {
      setVerified(true);
    } else {
      setError('Invalid Key or Code. Attempt Logged.');
    }
  };

  if (!verified) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
        <div className="bg-white rounded-[2.5rem] p-12 w-full max-w-md shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
              <ShieldAlert className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-3xl font-black text-gray-900 uppercase">Root Gate</h1>
            <p className="text-gray-400 text-center mt-3 text-sm">Submit security keys to access core domains.</p>
          </div>
          
          {error && <div className="mb-6 text-xs font-bold text-red-600 bg-red-50 p-4 rounded-xl border border-red-100 uppercase text-center">{error}</div>}
          
          <form onSubmit={handleSecurityCheck} className="space-y-6">
             <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3 px-1">Access Protocol Key</label>
              <div className="relative">
                <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input 
                  type="password" 
                  placeholder="Master Key"
                  value={accessKey}
                  onChange={(e) => setAccessKey(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-14 pr-4 focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>
            
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3 px-1">2FA Secure Code</label>
              <input 
                type="text" 
                placeholder="000000"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="w-full text-center text-4xl tracking-widest font-black bg-slate-50 border border-slate-100 rounded-2xl py-5 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <button className="w-full bg-red-600 text-white font-bold py-5 rounded-2xl hover:bg-red-700 transition flex items-center justify-center shadow-lg group">
              Confirm Authorization <CheckCircle2 className="ml-2 w-5 h-5 group-hover:scale-110 transition" />
            </button>
            <button type="button" onClick={() => navigate('/')} className="w-full text-gray-400 font-bold py-2 text-xs uppercase tracking-widest">Abort</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <aside className="w-80 bg-slate-950 text-white flex flex-col shadow-2xl z-50">
        <div className="p-10 border-b border-white/5">
          <div className="flex items-center space-x-4">
            <ShieldAlert className="w-8 h-8 text-red-600" />
            <h1 className="text-xl font-black uppercase">Shiny Root</h1>
          </div>
        </div>
        <nav className="flex-grow p-8 space-y-3">
          <Link to="/control" className="flex items-center p-4 rounded-2xl hover:bg-white/5 transition font-bold">
            <Users className="w-5 h-5 mr-4" /> User Governance
          </Link>
          <Link to="/control/logs" className="flex items-center p-4 rounded-2xl hover:bg-white/5 transition font-bold">
            <History className="w-5 h-5 mr-4" /> System Logs
          </Link>
        </nav>
        <div className="p-8 border-t border-white/5">
          <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center text-red-400 font-bold p-4 rounded-2xl bg-white/5">
            <LogOut className="w-4 h-4 mr-4" /> Kill Session
          </button>
        </div>
      </aside>
      <main className="flex-grow p-12 flex flex-col bg-slate-50 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default ControlCenter;
