// src/components/QuickAddLeadModal.tsx
import React, { useState } from 'react';
import { X, Save, Loader2, Sparkles } from 'lucide-react';
import { leadService } from '../services/leadService';
import { ProductInterest } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface QuickAddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const QuickAddLeadModal: React.FC<QuickAddLeadModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    product: 'Parking' as ProductInterest,
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await leadService.addLead({
        ...formData,
        status: 'New',
        assignedTo: currentUser?.uid
      });
      setFormData({
        businessName: '',
        contactPerson: '',
        phone: '',
        email: '',
        product: 'Parking',
      });
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to create lead", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-yellowspot-black/70 backdrop-blur-sm transition-opacity" 
          aria-hidden="true" 
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-glow transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-200">
          
          {/* Header */}
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                 <div className="p-2 bg-yellowspot-primary rounded-lg text-black">
                    <Sparkles className="h-5 w-5" />
                 </div>
                 <h3 className="text-lg leading-6 font-bold text-gray-900" id="modal-title">
                   Quick Add Lead
                 </h3>
              </div>
              <button 
                onClick={onClose} 
                className="text-gray-400 hover:text-black hover:bg-yellowspot-primary p-2 rounded-full transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} id="quick-add-form" className="px-4 py-5 sm:p-6 space-y-5">
            <div>
              <label htmlFor="businessName" className="block text-sm font-bold text-gray-700">Lead / Business Name <span className="text-yellowspot-orange">*</span></label>
              <input
                type="text"
                name="businessName"
                id="businessName"
                required
                className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="e.g. Sunrise Apartments"
              />
            </div>

            <div>
              <label htmlFor="contactPerson" className="block text-sm font-bold text-gray-700">Contact Person <span className="text-yellowspot-orange">*</span></label>
              <input
                type="text"
                name="contactPerson"
                id="contactPerson"
                required
                className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                value={formData.contactPerson}
                onChange={handleChange}
                placeholder="e.g. Jane Doe"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-700">Phone <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="product" className="block text-sm font-bold text-gray-700">Requirement <span className="text-yellowspot-orange">*</span></label>
              <select
                id="product"
                name="product"
                className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm rounded-lg transition-all"
                value={formData.product}
                onChange={handleChange}
              >
                <option value="Parking">Solar Parking Structure</option>
                <option value="EV">EV Chargers</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </form>
          
          <div className="bg-gray-50 px-4 py-4 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-200">
            <button
              type="submit"
              form="quick-add-form"
              disabled={isLoading}
              className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-yellowspot-primary text-base font-bold text-black hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="-ml-1 mr-2 h-4 w-4" />
                  Save Lead
                </>
              )}
            </button>
            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-all"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};