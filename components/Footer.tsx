import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gk-black text-white pt-16 pb-6 border-t-4 border-gk-red">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-serif font-black tracking-tighter mb-4">GK<span className="text-gk-red">NEWS</span></h2>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Leading the way in digital journalism. We bring you the truth, unbiased and real-time. The voice of the public, for the public.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gk-red transition"><Facebook size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gk-red transition"><Twitter size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gk-red transition"><Youtube size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gk-red transition"><Instagram size={16} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-b border-gray-800 pb-2">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-gk-red transition">About GK News</a></li>
              <li><a href="#" className="hover:text-gk-red transition">CEO Desk</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Advertising</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Careers</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-b border-gray-800 pb-2">Top Categories</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-gk-red transition">Politics</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Public Voice</a></li>
              <li><a href="#" className="hover:text-gk-red transition">National News</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Technology</a></li>
              <li><a href="#" className="hover:text-gk-red transition">Sports</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-b border-gray-800 pb-2">Contact Us</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gk-red mt-1" />
                <span>GK Media Tower, Plot 42, News City, State Capital - 500001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gk-red" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gk-red" />
                <span>editor@gknews.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-xs">
          <p>&copy; 2025 GK News. All Rights Reserved. Disclaimer: Content is for informational purposes only.</p>
        </div>
      </div>
    </footer>
  );
};
