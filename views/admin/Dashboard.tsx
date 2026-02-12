
import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  TrendingUp,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { useStore } from '../../store';
import { getStoreInsights } from '../../geminiService';
// Fix: Import the missing Inventory component
import Inventory from './Inventory';

const AdminDashboard: React.FC = () => {
  const { currentUser, logout, orders, products } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [aiInsights, setAiInsights] = useState<string>('Analyzing your store data...');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInsights = async () => {
      const insight = await getStoreInsights(orders.length, products.length);
      setAiInsights(insight);
    };
    fetchInsights();
  }, [orders.length, products.length]);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          {sidebarOpen && <span className="text-2xl font-bold luxury-font tracking-tighter">SHINY<span className="text-amber-500">.</span>Admin</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-white/10 rounded">
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <nav className="flex-grow mt-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link 
                key={item.name} 
                to={item.path}
                className={`flex items-center p-3 rounded-xl transition ${
                  isActive ? 'bg-amber-500 text-white' : 'hover:bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span className="ml-3 font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center p-3 text-gray-400 hover:text-white transition">
            <ExternalLink className="w-5 h-5" />
            {sidebarOpen && <span className="ml-3 font-medium">View Store</span>}
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center p-3 text-red-400 hover:text-red-300 transition"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {/* Header */}
        <header className="bg-white border-b h-16 flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-gray-800">
            {navItems.find(i => i.path === location.pathname)?.name || 'Dashboard'}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">{currentUser?.name}</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{currentUser?.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold border-2 border-white shadow-sm">
              {currentUser?.name[0]}
            </div>
          </div>
        </header>

        <div className="p-8 flex-grow">
          {location.pathname === '/admin' ? (
            <div className="space-y-8">
              {/* AI Insights Card */}
              <div className="bg-amber-900 text-white rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8">
                  <MessageSquare className="w-16 h-16 text-amber-500 opacity-20" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center mb-4">
                    <span className="bg-amber-500 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md mr-3">Gemini AI</span>
                    <h3 className="text-xl font-bold">Intelligent Retail Insights</h3>
                  </div>
                  <div className="text-amber-100 leading-relaxed max-w-2xl whitespace-pre-line">
                    {aiInsights}
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Revenue', value: `$${orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Active Orders', value: orders.filter(o => o.status === 'PENDING').length, icon: ShoppingCart, color: 'text-amber-600', bg: 'bg-amber-50' },
                  { label: 'Total Products', value: products.length, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Inventory Value', value: `$${products.reduce((acc, p) => acc + (p.price * p.stock), 0).toLocaleString()}`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs text-gray-400 font-medium">All Time</span>
                    </div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Fix: Explicitly render the Inventory component */}
              <Inventory />
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
