// src/pages/Quotations.tsx
import React from 'react';
import { Plus, FileText, DollarSign, Calendar, Download } from 'lucide-react';
import { useQuotations } from '../hooks/useQuotations';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { AppRoutes } from '../types';

const Quotations: React.FC = () => {
  const { userProfile } = useAuth();
  const { quotations, loading } = useQuotations(userProfile?.role, userProfile?.uid);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'Sent': return 'bg-yellowspot-orange/10 text-yellowspot-orange border-yellowspot-orange/30';
      case 'Approved': return 'bg-black text-yellowspot-primary border-yellowspot-primary shadow-glow';
      case 'Rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-yellowspot-black tracking-tight">Quotations</h1>
          <p className="text-sm text-gray-500">Create and manage proposals</p>
        </div>
        <Link 
          to={AppRoutes.QUOTATIONS_NEW}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Quote
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 animate-pulse">Loading quotations...</div>
        ) : quotations.length === 0 ? (
          <div className="p-16 text-center flex flex-col items-center justify-center">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <FileText className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No quotations found</h3>
            <p className="text-gray-500 mt-1 max-w-sm">
              Create a quote for an existing lead to generate a PDF proposal.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Customer / Items</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Valid Until</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {quotations.map((quote) => (
                  <tr key={quote.id} className="hover:bg-yellowspot-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                         <div className="bg-yellowspot-100 text-yellowspot-orange p-2 rounded-lg">
                           <FileText className="h-5 w-5" />
                         </div>
                         <div>
                            <div className="text-sm font-bold text-gray-900">{quote.customerName}</div>
                            <div className="text-xs text-gray-500">{quote.items.length} Line Item{quote.items.length !== 1 && 's'}</div>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm font-bold text-gray-900">
                        <DollarSign className="h-3.5 w-3.5 text-gray-400 mr-0.5" />
                        {quote.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border ${getStatusColor(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                        {quote.validUntil}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-gray-400 hover:text-yellowspot-black transition-colors p-2 hover:bg-yellowspot-primary rounded-full" title="Download PDF">
                        <Download className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quotations;