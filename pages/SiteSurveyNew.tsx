// src/pages/SiteSurveyNew.tsx
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Loader2, Upload, X, Image as ImageIcon } from 'lucide-react';
import { siteSurveyService } from '../services/siteSurveyService';
import { useAuth } from '../contexts/AuthContext';
import { AppRoutes } from '../types';

const SiteSurveyNew: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    clientName: '',
    address: '',
    surveyDate: new Date().toISOString().split('T')[0],
    measurements: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...newFiles]);

      // Create previews
      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => {
      // Revoke URL to prevent memory leaks
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    setIsLoading(true);

    try {
      // 1. Upload photos first
      const photoUrls: string[] = [];
      
      if (selectedFiles.length > 0) {
        const uploadPromises = selectedFiles.map(file => {
          const path = `surveys/${currentUser.uid}/${Date.now()}_${file.name}`;
          return siteSurveyService.uploadPhoto(file, path);
        });
        
        const urls = await Promise.all(uploadPromises);
        photoUrls.push(...urls);
      }

      // 2. Save survey data to Firestore
      await siteSurveyService.addSurvey({
        ...formData,
        photos: photoUrls,
        createdBy: currentUser.uid
      });

      navigate(AppRoutes.SITE_SURVEYS);
    } catch (error) {
      console.error("Failed to create survey", error);
      alert("Error creating survey. Please try again.");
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
            onClick={() => navigate(AppRoutes.SITE_SURVEYS)}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-yellowspot-black">New Site Survey</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card border border-gray-200 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
          
          {/* Section: Site Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Site Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">Client / Site Name <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="text"
                  name="clientName"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.clientName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe Residence or Downtown Plaza"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">Site Address <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="text"
                  name="address"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700">Survey Date <span className="text-yellowspot-orange">*</span></label>
                <input
                  type="date"
                  name="surveyDate"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                  value={formData.surveyDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Section: Technical Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Technical Details</h3>
            
            <div>
              <label className="block text-sm font-bold text-gray-700">Measurements & Dimensions</label>
              <textarea
                name="measurements"
                rows={4}
                className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                placeholder="e.g. Roof area 50x20ft, azimuth 180, pitch 20 deg..."
                value={formData.measurements}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700">Installer / Surveyor Notes</label>
              <textarea
                name="notes"
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:ring-yellowspot-primary focus:border-yellowspot-primary sm:text-sm transition-all"
                placeholder="Any obstructions, shading issues, or access details..."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Section: Photos */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Site Photos</h3>
            
            <div className="flex flex-col gap-4">
              <div 
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-yellowspot-primary hover:bg-yellowspot-50 transition-colors bg-gray-50"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-10 w-10 text-gray-400 mb-2" />
                <p className="text-sm font-medium text-gray-600">Click to upload site photos</p>
                <p className="text-xs text-gray-500 mt-1">JPG, PNG up to 10MB</p>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  multiple 
                  accept="image/*"
                  onChange={handleFileSelect}
                />
              </div>

              {selectedFiles.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                  {previews.map((preview, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200">
                      <img src={preview} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => navigate(AppRoutes.SITE_SURVEYS)}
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
                  Save Survey
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SiteSurveyNew;