
import React, { useState } from 'react';
import { useStore } from '../../store';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Wand2 } from 'lucide-react';
import { Product } from '../../types';
import { generateProductDescription } from '../../geminiService';

const Inventory: React.FC = () => {
  const { products, updateProduct, deleteProduct, addProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      description: '',
      price: 0,
      stock: 0,
      category: 'Skincare',
      isVisible: true,
      images: ['https://picsum.photos/800/800?random=' + Math.floor(Math.random() * 100)]
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingProduct?.id) {
      const isNew = !products.find(p => p.id === editingProduct.id);
      if (isNew) addProduct(editingProduct as Product);
      else updateProduct(editingProduct as Product);
      setIsModalOpen(false);
    }
  };

  const aiFillDescription = async () => {
    if (editingProduct?.name && editingProduct?.category) {
      setIsGenerating(true);
      const desc = await generateProductDescription(editingProduct.name, editingProduct.category);
      setEditingProduct(prev => ({ ...prev, description: desc }));
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search inventory..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <button 
          onClick={handleAdd}
          className="bg-black text-white px-6 py-2 rounded-xl font-semibold hover:bg-gray-800 transition flex items-center justify-center"
        >
          <Plus className="w-5 h-5 mr-2" /> Add Product
        </button>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Product</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Stock</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredProducts.map(product => (
              <tr key={product.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img src={product.images[0]} className="w-10 h-10 rounded-lg mr-3 object-cover" />
                    <div>
                      <p className="font-bold text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-400">ID: {product.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <span className={`${product.stock < 10 ? 'text-red-500 font-bold' : 'text-gray-600'}`}>
                    {product.stock} units
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold">${product.price}</td>
                <td className="px-6 py-4">
                  {product.isVisible ? (
                    <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Visible</span>
                  ) : (
                    <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Hidden</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button onClick={() => handleEdit(product)} className="p-2 text-gray-400 hover:text-amber-500 transition"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => updateProduct({...product, isVisible: !product.isVisible})} className="p-2 text-gray-400 hover:text-blue-500 transition">
                      {product.isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button onClick={() => deleteProduct(product.id)} className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product Modal */}
      {isModalOpen && editingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-2xl relative z-10 overflow-hidden">
            <div className="p-8 border-b">
              <h3 className="text-2xl font-bold">Manage Product</h3>
            </div>
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Name</label>
                  <input 
                    type="text" 
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    className="w-full bg-gray-50 border rounded-xl py-2 px-4" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Category</label>
                  <select 
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                    className="w-full bg-gray-50 border rounded-xl py-2 px-4"
                  >
                    <option>Skincare</option>
                    <option>Makeup</option>
                    <option>Accessories</option>
                    <option>Fragrance</option>
                    <option>Beauty Tools</option>
                    <option>Men</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Price ($)</label>
                  <input 
                    type="number" 
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                    className="w-full bg-gray-50 border rounded-xl py-2 px-4" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Stock Level</label>
                  <input 
                    type="number" 
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})}
                    className="w-full bg-gray-50 border rounded-xl py-2 px-4" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Featured</label>
                  <div className="flex items-center space-x-3 mt-2">
                    <input 
                      type="checkbox" 
                      checked={editingProduct.isFeatured}
                      onChange={(e) => setEditingProduct({...editingProduct, isFeatured: e.target.checked})}
                    />
                    <span className="text-sm">Highlight on homepage</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                   <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                   <button 
                    onClick={aiFillDescription}
                    disabled={isGenerating}
                    className="text-[10px] font-bold uppercase tracking-widest text-amber-600 flex items-center hover:bg-amber-50 px-2 py-1 rounded transition"
                  >
                    <Wand2 className="w-3 h-3 mr-1" /> {isGenerating ? 'Drafting...' : 'Magic Draft (AI)'}
                  </button>
                </div>
                <textarea 
                  rows={4}
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                  className="w-full bg-gray-50 border rounded-xl py-2 px-4" 
                ></textarea>
              </div>
            </div>
            <div className="p-8 bg-gray-50 border-t flex justify-end space-x-4">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 text-gray-500 font-bold">Cancel</button>
              <button onClick={handleSave} className="bg-black text-white px-8 py-2 rounded-xl font-bold">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
