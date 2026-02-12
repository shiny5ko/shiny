
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold luxury-font tracking-tighter">SHINY<span className="text-amber-500">.</span></h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Elevating personal care through meticulous design and refined formulations. Experience the Shiny standard.
            </p>
            <div className="flex space-x-4">
              <Instagram className="w-5 h-5 text-gray-400 hover:text-amber-600 cursor-pointer transition" />
              <Facebook className="w-5 h-5 text-gray-400 hover:text-amber-600 cursor-pointer transition" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-amber-600 cursor-pointer transition" />
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Maison</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="hover:text-amber-600 cursor-pointer transition">The Collection</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Limited Releases</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Skincare Elixirs</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Our Story</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="hover:text-amber-600 cursor-pointer transition">Complimentary Shipping</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Returns & Exchanges</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Bespoke Gifting</li>
              <li className="hover:text-amber-600 cursor-pointer transition">Track Order</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Inquiries</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-amber-500" /> Avenue Montaigne, Paris</li>
              <li className="flex items-center"><Phone className="w-4 h-4 mr-3 text-amber-500" /> +33 1 23 45 67 89</li>
              <li className="flex items-center"><Mail className="w-4 h-4 mr-3 text-amber-500" /> concierge@shiny.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <p>© 2024 SHINY MAISON DE BEAUTÉ. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <span className="hover:text-amber-600 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-amber-600 cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-amber-600 cursor-pointer transition">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
