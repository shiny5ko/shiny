
import React from 'react';
import { useStore } from '../../store';
import { UserRole } from '../../types';
import { Shield, ShieldAlert, Ban, Trash2, ShieldCheck, User as UserIcon } from 'lucide-react';

const UserManagement: React.FC = () => {
  const { users, promoteUser, toggleBan, currentUser } = useStore();

  const handlePromote = (userId: string, currentRole: UserRole) => {
    if (currentRole === UserRole.CUSTOMER) promoteUser(userId, UserRole.ADMIN);
    else if (currentRole === UserRole.ADMIN) promoteUser(userId, UserRole.CUSTOMER);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border overflow-hidden shadow-sm">
        <div className="p-8 border-b bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-xl font-bold">Authenticated Users</h3>
          <span className="text-xs font-bold text-gray-400 uppercase">{users.length} Total Users</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b">
              <th className="px-8 py-4">User Identity</th>
              <th className="px-8 py-4">Role / Privilege</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4">Administrative Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition">
                <td className="px-8 py-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-4">
                      <UserIcon className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                    user.role === UserRole.SUPER_ADMIN ? 'bg-red-100 text-red-600' :
                    user.role === UserRole.ADMIN ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-8 py-6">
                  {user.isBanned ? (
                    <span className="text-xs text-red-500 font-bold flex items-center">
                      <Ban className="w-3 h-3 mr-1" /> RESTRICTED
                    </span>
                  ) : (
                    <span className="text-xs text-emerald-500 font-bold flex items-center">
                      <ShieldCheck className="w-3 h-3 mr-1" /> ACTIVE
                    </span>
                  )}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-3">
                    {user.role !== UserRole.SUPER_ADMIN && (
                      <>
                        <button 
                          onClick={() => handlePromote(user.id, user.role)}
                          className="flex items-center text-[10px] font-bold uppercase tracking-widest bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
                        >
                          <Shield className="w-3 h-3 mr-2" />
                          {user.role === UserRole.ADMIN ? 'Demote to Customer' : 'Promote to Admin'}
                        </button>
                        <button 
                          onClick={() => toggleBan(user.id)}
                          className={`p-2 rounded-lg border transition ${user.isBanned ? 'bg-red-50 border-red-100 text-red-600' : 'hover:bg-red-50 border-gray-100 text-slate-400 hover:text-red-500'}`}
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    {user.role === UserRole.SUPER_ADMIN && (
                      <span className="text-xs text-slate-300 italic">Self-Management Restricted</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
