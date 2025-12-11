// src/pages/LeadNew.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Loader2 } from 'lucide-react';
import { leadService } from '../services/leadService';
import { useAuth } from '../contexts/AuthContext';
import { AppRoutes, ProductInterest, LeadStatus } from '../types';

const LeadNew: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    product: 'Parking' as ProductInterest,
    status: 'New' as LeadStatus,
    source: 'Web',
    address: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await leadService.addLead({
        ...formData,
        assignedTo: currentUser?.uid
      });
      navigate(AppRoutes.LEADS);
    } catch (error) {
      console.error("Failed to create lead", error);
      // alert("Error creating lead");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(AppRoutes.LEADS)}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-yellowspot-black">Create New Lead</h1>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow-card border border-gray-200 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
          
          {/* Section: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Client Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">Business / Lead Name <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="text"
                  name="businessName"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.businessName}
                  onChange={handleChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700">Contact Person <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="text"
                  name="contactPerson"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.contactPerson}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Source</label>
                <select
                  name="source"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.source}
                  onChange={handleChange}
                >
                  <option value="Web">Web Website</option>
                  <option value="Referral">Referral</option>
                  <option value="Cold Call">Cold Call</option>
                  <option value="Event">Event / Trade Show</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Phone <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">Address</label>
                <input
                  type="text"
                  name="address"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  placeholder="Street, City, State, Zip"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Section: Project Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Project Requirements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700">Product Interest <span className="text-yellowspot-orange">*</span></label>
                <select
                  name="product"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.product}
                  onChange={handleChange}
                >
                  <option value="Parking">Solar Parking Structure</option>
                  <option value="EV">EV Charging Station</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Status</label>
                <select
                  name="status"
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Site Survey">Site Survey Scheduled</option>
                  <option value="Proposal">Proposal Sent</option>
                  <option value="Won">Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">Notes / Requirements</label>
                <textarea
                  name="notes"
                  rows={4}
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  placeholder="Any specific details about the project..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => navigate(AppRoutes.LEADS)}
              className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-bold text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="-ml-1 mr-2 h-4 w-4" />
                  Create Lead
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadNew;