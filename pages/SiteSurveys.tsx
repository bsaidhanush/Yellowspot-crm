// src/pages/SiteSurveys.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Calendar, Image as ImageIcon, Ruler, ChevronRight } from 'lucide-react';
import { useSiteSurveys } from '../hooks/useSiteSurveys';
import { useAuth } from '../contexts/AuthContext';
import { AppRoutes } from '../types';

const SiteSurveys: React.FC = () => {
  const { userProfile } = useAuth();
  const { surveys, loading } = useSiteSurveys(userProfile?.role, userProfile?.uid);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-yellowspot-black tracking-tight">Site Surveys</h1>
          <p className="text-sm text-gray-500">Manage site visits and technical measurements</p>
        </div>
        <Link 
          to={AppRoutes.SITE_SURVEYS_NEW}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-yellowspot-primary hover:bg-yellowspot-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellowspot-primary transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Survey
        </Link>
      </div>

      {/* Grid Content */}
      <div className="min-h-[400px]">
        {loading ? (
          <div className="flex items-center justify-center h-64 text-gray-500 animate-pulse">Loading surveys...</div>
        ) : surveys.length === 0 ? (
          <div className="bg-white rounded-xl shadow-card border border-gray-200 p-16 text-center flex flex-col items-center justify-center">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <MapPin className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No surveys found</h3>
            <p className="text-gray-500 mt-1 max-w-sm mb-6">Create a new site survey to start documenting installation sites.</p>
            <Link 
              to={AppRoutes.SITE_SURVEYS_NEW}
              className="text-sm font-bold text-yellowspot-orange hover:text-yellowspot-black hover:underline"
            >
              Create your first survey &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surveys.map((survey) => (
              <div key={survey.id} className="bg-white border border-gray-200 rounded-xl shadow-card hover:shadow-soft transition-all duration-300 group flex flex-col overflow-hidden">
                
                {/* Header */}
                <div className="p-5 border-b border-gray-100 bg-gray-50 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-yellowspot-primary"></div>
                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <h3 className="font-bold text-gray-900 truncate text-lg">{survey.clientName}</h3>
                    <span className="text-xs font-bold text-gray-600 bg-white px-2 py-1 rounded-md border border-gray-200 shadow-sm flex items-center">
                      <Calendar className="h-3 w-3 mr-1.5 text-yellowspot-orange" />
                      {survey.surveyDate}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600 relative z-10">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                    <p className="line-clamp-1">{survey.address}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col gap-4">
                  {/* Notes / Measurements Preview */}
                  <div className="flex-1">
                     <div className="flex items-center gap-2 mb-2">
                        <Ruler className="h-3 w-3 text-yellowspot-gold" />
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Tech Data</p>
                     </div>
                     <p className="text-sm text-gray-600 line-clamp-3 bg-gray-50 p-3 rounded-lg border border-gray-100 italic">
                       {survey.measurements || survey.notes || "No technical notes recorded."}
                     </p>
                  </div>

                  {/* Photos Indicator */}
                  <div className="flex items-center gap-3">
                     {survey.photos && survey.photos.length > 0 ? (
                        <div className="flex -space-x-2">
                           {survey.photos.slice(0,3).map((_, i) => (
                              <div key={i} className="h-8 w-8 rounded-full ring-2 ring-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                 <ImageIcon className="h-4 w-4 text-gray-500" />
                              </div>
                           ))}
                           {survey.photos.length > 3 && (
                             <div className="h-8 w-8 rounded-full ring-2 ring-white bg-yellowspot-primary flex items-center justify-center text-xs font-bold text-black">
                               +{survey.photos.length - 3}
                             </div>
                           )}
                        </div>
                     ) : (
                       <div className="text-xs text-gray-400 flex items-center bg-gray-50 px-2 py-1 rounded">
                         <ImageIcon className="h-3 w-3 mr-1.5" />
                         No photos
                       </div>
                     )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 group-hover:bg-yellowspot-50 transition-colors">
                  <button className="w-full flex items-center justify-center text-sm font-bold text-gray-600 group-hover:text-black transition-colors">
                    View Details
                    <ChevronRight className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 text-yellowspot-orange" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SiteSurveys;