// src/pages/Dashboard.tsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { Users, FileText, ClipboardList, TrendingUp, Calendar, ArrowRight, ArrowUpRight, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppRoutes } from '../types';

const Dashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const { stats, loading } = useDashboardStats(userProfile?.role, userProfile?.uid);

  const StatCard = ({ title, value, icon: Icon, colorClass, bgClass, trend }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-card border-t-4 border-yellowspot-primary hover:shadow-soft transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl bg-yellowspot-50 text-yellowspot-black group-hover:bg-yellowspot-primary group-hover:scale-110 transition-all duration-300`}>
          <Icon className="h-6 w-6" />
        </div>
        {trend && (
           <div className="flex items-center gap-1 text-xs font-bold text-yellowspot-black bg-yellowspot-100 px-2 py-1 rounded-full">
             <TrendingUp className="h-3 w-3" />
             <span>{trend}</span>
           </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-yellowspot-black tracking-tight">
          {loading ? <span className="animate-pulse bg-gray-200 h-8 w-16 block rounded"></span> : value}
        </h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-yellowspot-black tracking-tight">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Overview for <span className="font-semibold text-yellowspot-orange">{userProfile?.displayName}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium bg-white px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 shadow-sm">
           <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
           Live Updates
        </div>
      </div>
      
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value={stats.totalLeads} 
          icon={Users} 
          trend="+12%"
        />
        <StatCard 
          title="Active Surveys" 
          value={stats.totalSurveys} 
          icon={ClipboardList} 
        />
        <StatCard 
          title="Quotes Sent" 
          value={stats.quotationSentCount} 
          icon={FileText} 
        />
        <StatCard 
          title="Pipeline Revenue" 
          value={`$${stats.totalRevenue.toLocaleString()}`} 
          icon={ArrowUpRight} 
          trend="+5.2%"
        />
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Today's Follow-Ups */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-card border border-gray-100 flex flex-col overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-yellowspot-orange" />
              <h3 className="font-bold text-yellowspot-black">Today's Follow-Ups</h3>
            </div>
            {stats.todayFollowUps.length > 0 && (
              <span className="text-xs bg-yellowspot-orange text-white px-2.5 py-1 rounded-full font-bold shadow-sm">
                {stats.todayFollowUps.length} Due
              </span>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {stats.todayFollowUps.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-gray-400">
                <div className="bg-gray-50 p-4 rounded-full mb-3">
                   <Calendar className="h-8 w-8 text-gray-300" />
                </div>
                <p className="text-sm font-medium">No follow-ups scheduled for today.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {stats.todayFollowUps.map(lead => (
                  <div key={lead.id} className="p-4 hover:bg-yellowspot-50 transition-colors flex items-center justify-between group">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-yellowspot-primary flex items-center justify-center text-yellowspot-black font-bold text-sm shrink-0 border border-yellowspot-gold">
                        {lead.businessName.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-semibold text-yellowspot-black group-hover:text-yellowspot-orange transition-colors">{lead.businessName}</h4>
                        <p className="text-sm text-gray-500 flex items-center gap-2">
                           {lead.contactPerson} 
                           <span className="w-1 h-1 bg-gray-300 rounded-full"></span> 
                           {lead.phone}
                        </p>
                      </div>
                    </div>
                    <Link 
                      to={AppRoutes.LEADS} 
                      className="opacity-0 group-hover:opacity-100 transition-all p-2 text-gray-400 hover:text-yellowspot-black hover:bg-yellowspot-primary rounded-lg"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
          {stats.todayFollowUps.length > 0 && (
            <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 text-center">
              <Link to={AppRoutes.LEADS} className="text-xs font-bold text-yellowspot-orange hover:text-yellowspot-black uppercase tracking-wide">
                View all leads
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions Panel */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-card border border-gray-100 flex flex-col overflow-hidden h-full">
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-yellowspot-black">Quick Actions</h3>
            </div>
            <div className="p-6 grid gap-4">
              <Link to={AppRoutes.LEADS_NEW} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:border-yellowspot-primary hover:shadow-md transition-all group">
                  <div className="p-2 bg-yellowspot-50 rounded-lg text-yellowspot-black group-hover:bg-yellowspot-primary transition-colors">
                    <PlusCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-yellowspot-black">New Lead</h4>
                    <p className="text-xs text-gray-500">Add a potential client</p>
                  </div>
              </Link>

              <Link to={AppRoutes.SITE_SURVEYS_NEW} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:border-yellowspot-primary hover:shadow-md transition-all group">
                  <div className="p-2 bg-yellowspot-50 rounded-lg text-yellowspot-black group-hover:bg-yellowspot-primary transition-colors">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-yellowspot-black">New Survey</h4>
                    <p className="text-xs text-gray-500">Record site details</p>
                  </div>
              </Link>

              <Link to={AppRoutes.QUOTATIONS} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:border-yellowspot-primary hover:shadow-md transition-all group">
                  <div className="p-2 bg-yellowspot-50 rounded-lg text-yellowspot-black group-hover:bg-yellowspot-primary transition-colors">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-yellowspot-black">Draft Quote</h4>
                    <p className="text-xs text-gray-500">Create a proposal</p>
                  </div>
              </Link>
            </div>
          </div>

          {/* Goals Widget */}
          <div className="bg-yellowspot-black rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-1 text-white">Weekly Goals</h3>
              <p className="text-gray-400 text-xs mb-4">You're 80% to your target!</p>
              <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
                <div className="bg-yellowspot-primary h-2 rounded-full w-[80%] shadow-glow"></div>
              </div>
              <p className="text-right text-xs font-mono text-yellowspot-primary">8/10 Surveys</p>
            </div>
            {/* Decoration */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-yellowspot-primary opacity-10 rounded-full"></div>
            <div className="absolute right-10 -top-10 w-24 h-24 bg-yellowspot-gold opacity-10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;