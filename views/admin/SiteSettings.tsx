
import React, { useState } from 'react';
import { Save, Globe, Instagram, Facebook, Layout, Image as ImageIcon } from 'lucide-react';

const SiteSettings: React.FC = () => {
  const [storeName, setStoreName] = useState('Shiny Maison');
  const [isLive, setIsLive] = useState(true);

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-bold">Store Configuration</h3>
          <p className="text-gray-500 text-sm">Manage global settings, branding, and social integrations.</p>
        </div>
        <button className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center shadow-lg hover:bg-gray-800 transition">
          <Save className="w-4 h-4 mr-2" /> Save Configuration
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <div className="flex items-center space-x-3 mb-4">
            <Layout className="w-5 h-5 text-amber-600" />
            <h4 className="font-bold text-lg">General Maison</h4>
          </div>
          
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Store Identity</label>
            <input 
              type="text" 
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full bg-gray-50 border rounded-xl py-3 px-4 focus:ring-2 focus:ring-amber-500 outline-none transition"
            />
          </div>

          <div className="flex items-center justify-between py-4 border-y border-gray-50">
            <div>
              <p className="font-bold text-sm">Storefront Visibility</p>
              <p className="text-xs text-gray-400">Toggle public access to the catalog</p>
            </div>
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`w-12 h-6 rounded-full transition relative ${isLive ? 'bg-amber-500' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isLive ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>

        {/* Social Presence */}
        <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <div className="flex items-center space-x-3 mb-4">
            <Globe className="w-5 h-5 text-amber-600" />
            <h4 className="font-bold text-lg">Social Presence</h4>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Instagram className="w-5 h-5 text-gray-400" />
              <input type="text" placeholder="@shiny_maison" className="flex-grow bg-gray-50 border rounded-xl py-2 px-4 text-sm" />
            </div>
            <div className="flex items-center space-x-3">
              <Facebook className="w-5 h-5 text-gray-400" />
              <input type="text" placeholder="facebook.com/shinymaison" className="flex-grow bg-gray-50 border rounded-xl py-2 px-4 text-sm" />
            </div>
          </div>
        </div>

        {/* Branding Assets */}
        <div className="md:col-span-2 bg-white p-8 rounded-3xl border shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <ImageIcon className="w-5 h-5 text-amber-600" />
            <h4 className="font-bold text-lg">Branding Assets</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-amber-500 hover:bg-amber-50 transition cursor-pointer">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                <ImageIcon className="w-6 h-6 text-gray-300" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Primary Logo</p>
            </div>
            <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-amber-500 hover:bg-amber-50 transition cursor-pointer">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                <ImageIcon className="w-6 h-6 text-gray-300" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Hero Banner</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteSettings;
