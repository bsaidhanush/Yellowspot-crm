// src/components/TopBar.tsx
import React from 'react';
import { Plus, Sun, Bell, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const TopBar: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 bg-yellowspot-primary backdrop-blur-md border-b border-yellowspot-gold h-16 flex items-center justify-between px-4 sm:px-6 shadow-sm transition-all duration-200">
      {/* Left: Mobile Branding / Search Placeholder */}
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center gap-2 md:hidden">
          <div className="bg-black p-1.5 rounded-lg">
             <Sun className="h-5 w-5 text-yellowspot-primary fill-current" />
          </div>
          <span className="font-bold text-lg tracking-tight text-black">YellowSpot</span>
        </div>
        
        {/* Search Bar (Desktop) */}
        <div className="hidden md:flex items-center relative max-w-md w-full">
          <Search className="absolute left-3 h-4 w-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search leads, surveys, customers..." 
            className="w-full pl-10 pr-4 py-2 bg-white/90 border-transparent rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellowspot-orange/50 focus:bg-white transition-all text-gray-900 placeholder-gray-500 shadow-sm"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 sm:gap-5">
        <button className="relative p-2 text-black hover:bg-white/20 rounded-full transition-all">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-yellowspot-primary"></span>
        </button>
        
        <div className="h-6 w-px bg-black/10 hidden sm:block"></div>

        <button className="flex items-center gap-2 bg-black hover:bg-gray-900 text-yellowspot-primary font-semibold py-2 px-4 rounded-lg shadow-sm hover:shadow-lg transition-all active:scale-95 text-sm border border-yellowspot-orange">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Create New</span>
        </button>
      </div>
    </header>
  );
};