
import React from 'react';
import { useStore } from '../../store';
import { Package, User as UserIcon, LogOut, ChevronRight, ShoppingBag } from 'lucide-react';
import { OrderStatus } from '../../types';

const Profile: React.FC = () => {
  const { currentUser, logout, orders, products } = useStore();

  const userOrders = orders.filter(o => o.userId === currentUser?.id);

  return (
    <div className="pt-32 pb-20 luxury-gradient min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center text-3xl font-bold luxury-font">
              {currentUser?.name[0]}
            </div>
            <div>
              <h1 className="text-4xl font-bold luxury-font">Greetings, {currentUser?.name.split(' ')[0]}</h1>
              <p className="text-gray-500">{currentUser?.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center px-6 py-3 border border-gray-200 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition"
          >
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold luxury-font mb-8">Order History</h2>
              {userOrders.length === 0 ? (
                <div className="bg-white p-12 rounded-[2rem] border border-gray-100 text-center">
                  <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                  <p className="text-gray-400">Your order history is empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {userOrders.map(order => (
                    <div key={order.id} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                          <p className="font-bold text-lg">{order.id}</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-end pt-6 border-t border-gray-50">
                        <div className="flex -space-x-3">
                          {order.items.slice(0, 3).map((item, i) => {
                             const p = products.find(prod => prod.id === item.productId);
                             return <img key={i} src={p?.images[0]} className="w-10 h-10 rounded-full border-2 border-white object-cover" />;
                          })}
                          {order.items.length > 3 && (
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                              +{order.items.length - 3}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Total Amount</p>
                          <p className="text-xl font-bold">${order.total}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6">Profile Details</h3>
              <div className="space-y-4">
                <div className="flex items-center text-sm text-gray-600">
                  <UserIcon className="w-4 h-4 mr-3 text-amber-500" /> {currentUser?.name}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Package className="w-4 h-4 mr-3 text-amber-500" /> Silver Status Member
                </div>
              </div>
            </div>

            <div className="bg-amber-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-2">Concierge Service</h3>
                <p className="text-sm text-amber-200 mb-6 font-light">Need personalized advice from our beauty experts?</p>
                <button className="flex items-center text-xs font-bold uppercase tracking-widest text-white border-b border-amber-500 pb-1">
                  Contact Specialist <ChevronRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
