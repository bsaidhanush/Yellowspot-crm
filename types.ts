// src/types.ts

export enum AppRoutes {
  DASHBOARD = '/',
  LEADS = '/leads',
  LEADS_NEW = '/leads/new',
  SITE_SURVEYS = '/site-surveys',
  SITE_SURVEYS_NEW = '/site-surveys/new',
  QUOTATIONS = '/quotations',
  QUOTATIONS_NEW = '/quotations/new',
  LOGIN = '/login',
}

export interface NavItem {
  label: string;
  path: AppRoutes;
  icon: React.ElementType;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'sales' | 'surveyor' | 'installer';
  photoURL?: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Site Survey' | 'Proposal' | 'Won' | 'Lost';
export type ProductInterest = 'Parking' | 'EV' | 'Both';

export interface Lead {
  id?: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  product: ProductInterest;
  status: LeadStatus;
  source?: string;
  address?: string;
  notes?: string;
  followUpDate?: string; // ISO date YYYY-MM-DD
  assignedTo?: string; // User ID
  createdAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
}

export interface SiteSurvey {
  id?: string;
  clientName: string;
  address: string;
  surveyDate: string; // ISO date string YYYY-MM-DD
  measurements: string;
  notes?: string;
  photos: string[]; // Array of download URLs
  createdBy: string; // User ID
  createdAt: any;
}

export interface QuotationItem {
  id: string; // Temp ID for UI handling
  name: string;
  quantity: number;
  price: number;
  amount: number;
}

export type QuotationStatus = 'Draft' | 'Sent' | 'Approved' | 'Rejected' | 'Converted';

export interface Quotation {
  id?: string;
  leadId?: string; // Optional link to a lead
  customerName: string;
  totalAmount: number;
  status: QuotationStatus;
  validUntil: string; // ISO Date
  items: QuotationItem[];
  createdBy: string; // User ID
  createdAt: any;
}