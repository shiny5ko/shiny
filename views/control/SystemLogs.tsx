
import React from 'react';
import { useStore } from '../../store';
import { Clock, Info, ShieldAlert } from 'lucide-react';

const SystemLogs: React.FC = () => {
  const { logs, users } = useStore();

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white mb-8 border border-white/5">
        <h3 className="text-xl font-bold mb-2">Audit Trail</h3>
        <p className="text-slate-400 text-sm">Every administrative action is cryptographically signed and logged for accountability.</p>
      </div>

      <div className="space-y-4">
        {logs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border">
            <Info className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400">No activity logs found in current session.</p>
          </div>
        ) : (
          logs.map(log => {
            const user = users.find(u => u.id === log.userId);
            return (
              <div key={log.id} className="bg-white p-6 rounded-2xl border flex items-start space-x-4 hover:shadow-md transition">
                <div className={`p-3 rounded-xl ${
                  log.action.includes('RESTRICTION') || log.action.includes('DELETE') ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-600'
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">{log.action}</h4>
                    <span className="text-[10px] text-slate-400 flex items-center">
                      <Clock className="w-3 h-3 mr-1" /> {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-slate-600 mt-1 text-sm">{log.details}</p>
                  <div className="mt-2 flex items-center text-[10px] font-bold text-slate-400 uppercase">
                    By: <span className="ml-1 text-slate-900">{user?.name} ({user?.role})</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SystemLogs;
