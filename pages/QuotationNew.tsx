// src/pages/QuotationNew.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, DollarSign, Calculator, Loader2 } from 'lucide-react';
import { quotationService } from '../services/quotationService';
import { useLeads } from '../hooks/useLeads';
import { useAuth } from '../contexts/AuthContext';
import { AppRoutes, QuotationStatus, QuotationItem } from '../types';

const QuotationNew: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const { leads } = useLeads(userProfile?.role, userProfile?.uid);
  
  const [isLoading, setIsLoading] = useState(false);
  const [leadId, setLeadId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [validUntil, setValidUntil] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [status, setStatus] = useState<QuotationStatus>('Draft');
  
  const [items, setItems] = useState<QuotationItem[]>([
    { id: '1', name: 'Solar Panel Installation (System Size 10kW)', quantity: 1, price: 15000, amount: 15000 }
  ]);

  // When a lead is selected, auto-fill the customer name
  useEffect(() => {
    if (leadId) {
      const selectedLead = leads.find(l => l.id === leadId);
      if (selectedLead) {
        setCustomerName(selectedLead.businessName);
      }
    }
  }, [leadId, leads]);

  const updateItem = (id: string, field: keyof QuotationItem, value: string | number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        // Recalculate amount if qty or price changes
        if (field === 'quantity' || field === 'price') {
          updated.amount = Number(updated.quantity) * Number(updated.price);
        }
        return updated;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems(prev => [
      ...prev, 
      { 
        id: Date.now().toString(), 
        name: '', 
        quantity: 1, 
        price: 0, 
        amount: 0 
      }
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length === 1) return; // Prevent removing last item
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    setIsLoading(true);

    try {
      await quotationService.addQuotation({
        leadId: leadId || undefined,
        customerName,
        totalAmount: calculateTotal(),
        status,
        validUntil,
        items,
        createdBy: currentUser.uid
      });
      navigate(AppRoutes.QUOTATIONS);
    } catch (error) {
      console.error("Failed to create quotation", error);
      alert("Error creating quotation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(AppRoutes.QUOTATIONS)}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-yellowspot-black">New Quotation</h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
           <Calculator className="h-4 w-4" />
           <span>Total: </span>
           <span className="font-bold text-black">${calculateTotal().toLocaleString()}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Client Info Card */}
        <div className="bg-white rounded-xl shadow-card border border-gray-200 p-6">
           <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Client Details</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Select Lead (Optional)</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                  value={leadId}
                  onChange={(e) => setLeadId(e.target.value)}
                >
                  <option value="">-- Manual Entry --</option>
                  {leads.map(lead => (
                    <option key={lead.id} value={lead.id}>
                      {lead.businessName} ({lead.contactPerson})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Customer / Business Name <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  required
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Sunrise Apartments HOA"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Valid Until <span className="text-red-500">*</span></label>
                <input 
                  type="date"
                  required
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as QuotationStatus)}
                >
                  <option value="Draft">Draft</option>
                  <option value="Sent">Sent</option>
                  <option value="Approved">Approved</option>
                </select>
              </div>
           </div>
        </div>

        {/* Line Items Card */}
        <div className="bg-white rounded-xl shadow-card border border-gray-200 overflow-hidden">
           <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <h2 className="text-lg font-bold text-gray-900">Line Items</h2>
             <button 
               type="button" 
               onClick={addItem}
               className="text-sm font-bold text-yellowspot-black bg-yellowspot-primary hover:bg-yellowspot-gold px-3 py-1.5 rounded-lg flex items-center transition-colors shadow-sm"
             >
               <Plus className="h-4 w-4 mr-1" /> Add Item
             </button>
           </div>
           
           <div className="p-6">
             <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      <th className="pb-3 w-[40%]">Description</th>
                      <th className="pb-3 w-[15%]">Quantity</th>
                      <th className="pb-3 w-[20%]">Unit Price</th>
                      <th className="pb-3 w-[20%] text-right">Amount</th>
                      <th className="pb-3 w-[5%]"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.map((item) => (
                      <tr key={item.id} className="group">
                        <td className="py-3 pr-4 align-top">
                          <input 
                            type="text"
                            required
                            placeholder="Item description"
                            className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                            value={item.name}
                            onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          />
                        </td>
                        <td className="py-3 pr-4 align-top">
                          <input 
                            type="number"
                            required
                            min="1"
                            className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className="py-3 pr-4 align-top">
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-gray-400 text-sm">$</span>
                            <input 
                              type="number"
                              required
                              min="0"
                              className="w-full border border-gray-300 rounded-lg p-2 pl-6 text-sm focus:ring-yellowspot-primary focus:border-yellowspot-primary"
                              value={item.price}
                              onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                            />
                          </div>
                        </td>
                        <td className="py-3 align-top text-right">
                          <div className="py-2 text-sm font-bold text-gray-900">
                            ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="py-3 align-top text-right">
                          <button 
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                            disabled={items.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>

             {/* Summary */}
             <div className="mt-8 flex justify-end">
                <div className="w-full max-w-xs space-y-3">
                   <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span>${calculateTotal().toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm text-gray-600 border-b border-gray-200 pb-3">
                      <span>Tax (0%)</span>
                      <span>$0.00</span>
                   </div>
                   <div className="flex justify-between items-center text-lg font-bold text-yellowspot-black">
                      <span>Total</span>
                      <span>${calculateTotal().toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                   </div>
                </div>
             </div>
           </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate(AppRoutes.QUOTATIONS)}
              className="px-6 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex justify-center px-6 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-bold text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="-ml-1 mr-2 h-4 w-4" />
                  Save Quotation
                </>
              )}
            </button>
        </div>
      </form>
    </div>
  );
};

export default QuotationNew;