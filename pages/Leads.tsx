// src/pages/Leads.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Phone, Mail, Zap, Car, CalendarClock, ChevronDown } from 'lucide-react';
import { useLeads } from '../hooks/useLeads';
import { useAuth } from '../contexts/AuthContext';
import { AppRoutes } from '../types';
import { QuickAddLeadModal } from '../components/QuickAddLeadModal';

const Leads: React.FC = () => {
  const { userProfile } = useAuth();
  const { leads, loading } = useLeads(userProfile?.role, userProfile?.uid);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeStyles = (status: string) => {
    switch (status) {
      case 'New': return 'bg-yellowspot-primary text-black border-yellowspot-gold';
      case 'Contacted': return 'bg-yellowspot-100 text-yellowspot-orange border-yellowspot-200';
      case 'Site Survey': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Proposal': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Won': return 'bg-black text-yellowspot-primary border-yellowspot-primary';
      case 'Lost': return 'bg-gray-100 text-gray-500 border-gray-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-yellowspot-black tracking-tight">Leads Pipeline</h1>
          <p className="text-sm text-gray-500">Manage your potential solar projects</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsQuickAddOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Quick Add
          </button>
          <Link 
            to={AppRoutes.LEADS_NEW}
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-colors"
          >
            Full Form
          </Link>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl shadow-card border border-gray-200 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-[72px] z-10">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search leads by name, phone..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
           <div className="relative">
             <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
             <select 
               className="block w-full pl-9 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors appearance-none text-gray-700"
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
             >
               <option value="All">All Statuses</option>
               <option value="New">New</option>
               <option value="Contacted">Contacted</option>
               <option value="Site Survey">Site Survey</option>
               <option value="Proposal">Proposal</option>
               <option value="Won">Won</option>
               <option value="Lost">Lost</option>
             </select>
             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
           </div>
        </div>
      </div>

      {/* Leads List */}
      <div className="bg-white rounded-xl shadow-card border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 animate-pulse">Loading leads data...</div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-16 text-center flex flex-col items-center justify-center">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <Search className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No leads found</h3>
            <p className="text-gray-500 mt-1 max-w-sm">
              We couldn't find any leads matching your criteria. Try adjusting filters or create a new lead.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Business / Contact</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact Info</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Next Step</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-yellowspot-50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                         <div className="h-10 w-10 rounded-full bg-yellowspot-black text-yellowspot-primary flex items-center justify-center font-bold text-sm mr-3 border border-gray-200">
                           {lead.businessName.charAt(0)}
                         </div>
                         <div className="flex flex-col">
                           <span className="text-sm font-semibold text-gray-900">{lead.businessName}</span>
                           <span className="text-xs text-gray-500">{lead.contactPerson}</span>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {lead.product === 'Parking' && <Car className="h-4 w-4 text-gray-500" />}
                        {lead.product === 'EV' && <Zap className="h-4 w-4 text-yellowspot-orange" />}
                        {lead.product === 'Both' && (
                          <div className="flex -space-x-1">
                            <Car className="h-4 w-4 text-gray-500" />
                            <Zap className="h-4 w-4 text-yellowspot-orange" />
                          </div>
                        )}
                        <span className="text-sm text-gray-700 font-medium">{lead.product}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border ${getStatusBadgeStyles(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center text-sm text-gray-600 group-hover:text-black transition-colors">
                          <Phone className="h-3.5 w-3.5 mr-2 text-gray-400" />
                          {lead.phone}
                        </div>
                        {lead.email && (
                          <div className="flex items-center text-sm text-gray-600 group-hover:text-black transition-colors">
                            <Mail className="h-3.5 w-3.5 mr-2 text-gray-400" />
                            {lead.email}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {lead.followUpDate ? (
                        <div className="flex items-center text-gray-700 bg-gray-50 px-2 py-1 rounded-lg w-fit border border-gray-200">
                          <CalendarClock className="h-3.5 w-3.5 mr-1.5 text-yellowspot-orange" />
                          {lead.followUpDate}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 italic">No date set</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <QuickAddLeadModal 
        isOpen={isQuickAddOpen} 
        onClose={() => setIsQuickAddOpen(false)}
        onSuccess={() => {/* handled by realtime listener */}}
      />
    </div>
  );
};

export default Leads;