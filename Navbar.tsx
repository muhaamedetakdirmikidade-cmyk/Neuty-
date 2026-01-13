
import React from 'react';
import { View } from '../types';
import { ShoppingBag, Sparkles, User, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems: { label: string; value: View }[] = [
    { label: 'Início', value: 'home' },
    { label: 'Masculino', value: 'men' },
    { label: 'Feminino', value: 'women' },
    { label: 'AI Stylist', value: 'ai-stylist' },
  ];

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <button 
              onClick={() => setView('home')}
              className="text-2xl font-bold tracking-tighter text-black"
            >
              B-S32 <span className="text-blue-600">STORE</span>
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setView(item.value)}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  currentView === item.value ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-black">
              <User size={20} />
            </button>
            <button 
              onClick={() => setView('cart')}
              className="relative text-gray-500 hover:text-black"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden text-gray-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b absolute w-full left-0 animate-in fade-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setView(item.value);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
