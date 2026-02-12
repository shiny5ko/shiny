
import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../../store';
import { CATEGORIES } from '../../constants';
import { Search, SlidersHorizontal, ArrowRight, Heart } from 'lucide-react';

const Shop: React.FC = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = currentCategory === 'All' || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && p.isVisible;
  });

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold luxury-font mb-6">The Collection</h1>
          <p className="text-gray-500 max-w-xl">Explore our curated selection of high-performance skincare, artisanal makeup, and timeless accessories.</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 pb-8 border-b border-gray-100">
          <div className="flex flex-wrap gap-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSearchParams(cat === 'All' ? {} : { category: cat })}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition ${
                  currentCategory === cat 
                    ? 'bg-black text-white' 
                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4 w-full lg:w-auto">
            <div className="relative flex-grow lg:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-full py-3 pl-12 pr-4 text-sm focus:ring-1 focus:ring-amber-500 outline-none"
              />
            </div>
            <button className="p-3 bg-gray-50 rounded-full hover:bg-gray-100 transition">
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl bg-gray-100">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
                <button className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-white">
                  <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
                </button>
                {product.isFeatured && (
                  <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Limited Edition
                  </div>
                )}
              </div>
              <div>
                <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.2em] mb-2">{product.category}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-gray-900">${product.price}</span>
                  {product.discountPrice && (
                    <span className="text-sm text-gray-400 line-through">${product.discountPrice}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <h3 className="text-2xl font-bold mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
