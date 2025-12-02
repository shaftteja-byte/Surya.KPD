import React, { useState } from 'react';
import { Menu, X, Search, Bell, User } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-gk-red font-bold' : 'text-gray-200 hover:text-white';

  return (
    <header className="bg-gk-black text-white sticky top-0 z-40 border-b-4 border-gk-red shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top Utility Bar */}
        <div className="flex justify-between items-center py-2 text-xs text-gray-400 border-b border-gray-800">
          <div className="flex gap-4">
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="hidden md:inline">Temp: 24°C | AQI: 85 (Moderate)</span>
          </div>
          <div className="flex gap-4 items-center">
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
            <Link to="/careers" className="hover:text-white">Careers</Link>
            <div className="flex gap-2 ml-4">
               <Bell size={14} className="hover:text-gk-red cursor-pointer" />
               <User size={14} className="hover:text-gk-red cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex flex-col leading-none">
            <h1 className="text-3xl md:text-5xl font-serif font-black tracking-tighter">GK<span className="text-gk-red">NEWS</span></h1>
            <span className="text-[10px] md:text-xs tracking-widest uppercase text-gray-400 mt-1">Breaking Updates & Public Voice</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex gap-6 text-sm font-semibold uppercase tracking-wide">
             <Link to="/" className={isActive('/')}>Home</Link>
             <Link to="/politics" className={isActive('/politics')}>Politics</Link>
             <Link to="/public-voice" className={isActive('/public-voice')}>Public Voice</Link>
             <Link to="/ceo-desk" className={isActive('/ceo-desk')}>CEO Desk</Link>
             <Link to="/submit-issue" className="bg-gk-red text-white px-4 py-1 rounded hover:bg-red-700 transition">Report Issue</Link>
          </nav>

          {/* Search & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <input type="text" placeholder="Search news..." className="bg-gray-800 text-white rounded-full pl-4 pr-10 py-1 focus:outline-none focus:ring-1 focus:ring-gk-red w-48 transition-all focus:w-64" />
              <Search size={16} className="absolute right-3 top-2 text-gray-400" />
            </div>
            <button className="xl:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-gk-dark border-t border-gray-800 absolute w-full left-0 animate-fade-in-down shadow-2xl">
          <div className="container mx-auto px-4 py-6 grid grid-cols-2 gap-4 text-sm font-semibold">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-800 text-gk-red">Home</Link>
            <Link to="/ceo-desk" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-800">CEO Desk</Link>
            <Link to="/public-voice" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-800">Public Voice</Link>
            <Link to="/submit-issue" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-800 text-gk-red">Submit Issue</Link>
            {NAV_ITEMS.map((item) => (
              <Link key={item} to={`/category/${item.toLowerCase().replace(' ', '-')}`} onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-800 hover:text-gk-red">
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
