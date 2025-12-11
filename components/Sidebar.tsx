// src/components/Sidebar.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ClipboardList, FileText, Sun, LogOut, ChevronRight } from 'lucide-react';
import { AppRoutes, NavItem } from '../types';
import { clsx } from 'clsx';
import { useAuth } from '../contexts/AuthContext';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: AppRoutes.DASHBOARD, icon: LayoutDashboard },
  { label: 'Leads', path: AppRoutes.LEADS, icon: Users },
  { label: 'Site Surveys', path: AppRoutes.SITE_SURVEYS, icon: ClipboardList },
  { label: 'Quotations', path: AppRoutes.QUOTATIONS, icon: FileText },
];

export const Sidebar: React.FC = () => {
  const { logout, userProfile } = useAuth();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0 left-0 z-30 transition-all duration-300 ease-in-out shadow-sm">
      {/* Branding */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="bg-yellowspot-primary p-1.5 rounded-lg shadow-sm">
            <Sun className="h-5 w-5 text-yellowspot-black fill-current" />
          </div>
          <span className="text-lg font-extrabold text-gray-900 tracking-tight">YellowSpot</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4 space-y-1">
        <p className="px-3 text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Main Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative',
                isActive
                  ? 'text-yellowspot-black bg-yellowspot-50 shadow-sm ring-1 ring-yellowspot-primary/20'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-3 relative z-10">
                  <item.icon
                    className={clsx(
                      'h-5 w-5 flex-shrink-0 transition-colors',
                      isActive ? 'text-yellowspot-orange' : 'text-gray-400 group-hover:text-yellowspot-gold'
                    )}
                  />
                  {item.label}
                </div>
                {isActive && <div className="h-2 w-2 rounded-full bg-yellowspot-primary"></div>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User / Footer */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-yellowspot-primary/50 hover:shadow-sm transition-all cursor-pointer group">
          <div className="h-9 w-9 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-sm shadow-sm ring-2 ring-white">
            {userProfile?.displayName?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate group-hover:text-yellowspot-orange transition-colors">
              {userProfile?.displayName || 'User'}
            </p>
            <p className="text-xs text-gray-500 truncate">{userProfile?.role}</p>
          </div>
          <button 
            onClick={() => logout()}
            className="text-gray-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};