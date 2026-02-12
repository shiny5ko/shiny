
import React from 'react';
import { useStore } from '../../store';
import { OrderStatus } from '../../types';
import { ShoppingBag, Eye, Search } from 'lucide-react';

const Orders: React.FC = () => {
  const { orders, users, products } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold">Transaction Ledger</h3>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search order ID..." 
            className="w-full bg-white border rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Client</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Items</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Revenue</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">View</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.map(order => {
              const user = users.find(u => u.id === order.userId);
              return (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-6 font-bold text-gray-900">{order.id}</td>
                  <td className="px-6 py-6 text-sm">
                    <p className="font-semibold">{user?.name}</p>
                    <p className="text-gray-400 text-xs">{user?.email}</p>
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">
                    <div className="flex -space-x-2">
                       {order.items.slice(0, 2).map((item, i) => (
                         <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden">
                           <img src={products.find(p => p.id === item.productId)?.images[0]} className="w-full h-full object-cover" />
                         </div>
                       ))}
                       {order.items.length > 2 && (
                         <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">
                           +{order.items.length - 2}
                         </div>
                       )}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-sm font-bold text-gray-900">${order.total}</td>
                  <td className="px-6 py-6 text-right">
                    <button className="p-2 hover:bg-amber-50 rounded-lg text-amber-600 transition">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-gray-200" />
            <p>No transactions recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
