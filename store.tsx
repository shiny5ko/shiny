
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppState, User, Product, Order, UserRole, ActivityLog, OrderStatus } from './types';
import { INITIAL_PRODUCTS, INITIAL_USERS } from './constants';

interface StoreContextType extends AppState {
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string) => void;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeOrder: () => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addProduct: (product: Product) => void;
  promoteUser: (userId: string, role: UserRole) => void;
  toggleBan: (userId: string) => void;
  logs: ActivityLog[];
  addLog: (action: string, details: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('shiny_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shiny_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('shiny_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('shiny_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<{ productId: string; quantity: number }[]>(() => {
    const saved = localStorage.getItem('shiny_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('shiny_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shiny_users', JSON.stringify(users));
    localStorage.setItem('shiny_products', JSON.stringify(products));
    localStorage.setItem('shiny_orders', JSON.stringify(orders));
    localStorage.setItem('shiny_current_user', JSON.stringify(currentUser));
    localStorage.setItem('shiny_cart', JSON.stringify(cart));
    localStorage.setItem('shiny_logs', JSON.stringify(logs));
  }, [users, products, orders, currentUser, cart, logs]);

  const addLog = useCallback((action: string, details: string) => {
    if (!currentUser) return;
    const newLog: ActivityLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      action,
      details,
      timestamp: new Date().toISOString()
    };
    setLogs(prev => [newLog, ...prev]);
  }, [currentUser]);

  const login = async (email: string, password?: string) => {
    const saEmail = process.env.SUPER_ADMIN_EMAIL;
    const saPass = process.env.SUPER_ADMIN_PASSWORD_HASH;

    if (saEmail && email === saEmail) {
      if (password === saPass) {
        const saUser: User = {
          id: 'root-0',
          email: saEmail,
          name: 'System Controller',
          role: UserRole.SUPER_ADMIN,
          createdAt: new Date().toISOString()
        };
        setCurrentUser(saUser);
        addLog('AUTH_ELEVATED', `Super Admin access granted via ENV credentials.`);
        return true;
      }
      return false;
    }

    const user = users.find(u => u.email === email);
    if (user && !user.isBanned) {
      setCurrentUser(user);
      addLog('LOGIN', `User ${user.email} logged in.`);
      return true;
    }
    return false;
  };

  const logout = () => {
    if (currentUser) addLog('LOGOUT', `Session terminated.`);
    setCurrentUser(null);
    setCart([]);
  };

  const register = (name: string, email: string) => {
    if (email === process.env.SUPER_ADMIN_EMAIL) return;
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role: UserRole.CUSTOMER,
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
  };

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    if (!currentUser || cart.length === 0) return;
    const total = cart.reduce((acc, item) => {
      const product = products.find(p => p.id === item.productId);
      return acc + (product ? product.price * item.quantity : 0);
    }, 0);

    const newOrder: Order = {
      id: 'ORD-' + Math.random().toString(36).toUpperCase().substr(2, 6),
      userId: currentUser.id,
      items: cart.map(c => ({ productId: c.productId, quantity: c.quantity, price: products.find(p => p.id === c.productId)?.price || 0 })),
      total,
      status: OrderStatus.PENDING,
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    addLog('ORDER_PLACED', `New order created: ${newOrder.id}`);
    clearCart();
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    addLog('PRODUCT_UPDATE', `Updated product: ${product.name}`);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addLog('PRODUCT_DELETE', `Purged product ID: ${id}`);
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
    addLog('PRODUCT_ADD', `Added new product: ${product.name}`);
  };

  const promoteUser = (userId: string, role: UserRole) => {
    if (role === UserRole.SUPER_ADMIN) return;
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
    addLog('ROLE_CHANGE', `User ${userId} permissions updated.`);
  };

  const toggleBan = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user?.role === UserRole.SUPER_ADMIN) return;
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, isBanned: !u.isBanned } : u));
    addLog('ACCESS_LOCK', `Access toggled for ${userId}`);
  };

  return (
    <StoreContext.Provider value={{
      users, products, orders, currentUser, cart, logs,
      login, logout, register, addToCart, removeFromCart, clearCart, placeOrder,
      updateProduct, deleteProduct, addProduct, promoteUser, toggleBan, addLog
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
