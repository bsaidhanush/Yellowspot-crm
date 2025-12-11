// src/App.tsx
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { AuthProvider } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import LeadNew from './pages/LeadNew';
import SiteSurveys from './pages/SiteSurveys';
import SiteSurveyNew from './pages/SiteSurveyNew';
import Quotations from './pages/Quotations';
import QuotationNew from './pages/QuotationNew';
import { AppRoutes } from './types';

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path={AppRoutes.LOGIN} element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path={AppRoutes.LEADS} element={<Leads />} />
              <Route path={AppRoutes.LEADS_NEW} element={<LeadNew />} />
              <Route path={AppRoutes.SITE_SURVEYS} element={<SiteSurveys />} />
              <Route path={AppRoutes.SITE_SURVEYS_NEW} element={<SiteSurveyNew />} />
              <Route path={AppRoutes.QUOTATIONS} element={<Quotations />} />
              <Route path={AppRoutes.QUOTATIONS_NEW} element={<QuotationNew />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;