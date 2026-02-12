
import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

const CartPage: React.FC = () => {
  const { cart, products, removeFromCart, placeOrder } = useStore();

  const cartItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.productId)!
  }));

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 text-center container mx-auto px-6">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="text-3xl font-bold luxury-font mb-4">Your bag is empty</h2>
          <p className="text-gray-500 mb-10">Refinement awaits. Begin your journey through our exclusive collections.</p>
          <Link to="/shop" className="inline-block bg-black text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold luxury-font mb-12">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-10">
            {cartItems.map((item) => (
              <div key={item.productId} className="flex gap-8 pb-10 border-b border-gray-100">
                <div className="w-32 h-40 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img src={item.product.images[0]} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{item.product.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        className="text-gray-400 hover:text-red-500 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-400 uppercase tracking-widest">{item.product.category}</p>
                    <p className="text-sm text-gray-500 mt-2">Quantity: {item.quantity}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <p className="text-lg font-bold">${item.product.price * item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-8">Order Summary</h3>
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Standard Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Estimated Tax</span>
                  <span>Calculated at next step</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toLocaleString()}</span>
                </div>
              </div>
              <button 
                onClick={placeOrder}
                className="w-full bg-black text-white py-5 rounded-full font-bold uppercase tracking-widest mt-10 hover:bg-gray-800 transition flex items-center justify-center group"
              >
                Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
              </button>
            </div>

            <div className="flex items-center justify-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              <ShieldCheck className="w-4 h-4 mr-2 text-amber-500" /> Secure Encryption Guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
