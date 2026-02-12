
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../store';
import { ShoppingBag, ChevronLeft, Minus, Plus, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="text-amber-600 font-bold">Back to Collection</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        <Link to="/shop" className="inline-flex items-center text-gray-400 hover:text-amber-600 transition mb-12 font-bold text-xs uppercase tracking-widest">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Images */}
          <div className="space-y-6">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-gray-100 shadow-xl">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-6">
              {product.images.slice(0, 3).map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer border-2 border-transparent hover:border-amber-500 transition">
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="sticky top-32">
            <div className="mb-8">
              <span className="text-amber-600 font-bold uppercase tracking-[0.2em] text-xs">{product.category}</span>
              <h1 className="text-5xl font-bold luxury-font mt-4 mb-4">{product.name}</h1>
              <p className="text-3xl font-bold text-gray-900">${product.price}</p>
            </div>

            <p className="text-gray-600 leading-relaxed mb-10 text-lg font-light">
              {product.description}
            </p>

            <div className="flex items-center space-x-6 mb-12">
              <div className="flex items-center bg-gray-100 rounded-full px-6 py-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 hover:text-amber-600 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="mx-6 font-bold w-4 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 hover:text-amber-600 transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(product.id);
                }}
                className="flex-grow bg-black text-white py-5 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition shadow-xl flex items-center justify-center group"
              >
                <ShoppingBag className="w-5 h-5 mr-3 group-hover:scale-110 transition" /> Add to Shopping Bag
              </button>
              <button className="p-5 border border-gray-200 rounded-full hover:bg-gray-50 transition">
                <Heart className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-y border-gray-100">
              <div className="flex flex-col items-center text-center">
                <Truck className="w-6 h-6 text-amber-500 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Complimentary Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <RotateCcw className="w-6 h-6 text-amber-500 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="w-6 h-6 text-amber-500 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Authentic Luxury</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
