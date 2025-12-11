// src/hooks/useDashboardStats.ts
import { useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot,
  orderBy
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Lead } from '../types';

export interface DashboardStats {
  totalLeads: number;
  totalSurveys: number;
  totalQuotations: number;
  quotationSentCount: number;
  approvedQuotationCount: number;
  todayFollowUps: Lead[];
  totalRevenue: number;
}

export const useDashboardStats = (role?: string, userId?: string) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    totalSurveys: 0,
    totalQuotations: 0,
    quotationSentCount: 0,
    approvedQuotationCount: 0,
    todayFollowUps: [],
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!role || !userId) return;

    setLoading(true);

    // Prepare Queries
    const leadsCollection = collection(db, 'leads');
    const surveysCollection = collection(db, 'site_surveys');
    const quotesCollection = collection(db, 'quotations');

    let leadsQuery, surveysQuery, quotesQuery;

    if (role === 'admin') {
      leadsQuery = query(leadsCollection, orderBy('createdAt', 'desc'));
      surveysQuery = query(surveysCollection);
      quotesQuery = query(quotesCollection);
    } else {
      leadsQuery = query(leadsCollection, where('assignedTo', '==', userId), orderBy('createdAt', 'desc'));
      surveysQuery = query(surveysCollection, where('createdBy', '==', userId));
      quotesQuery = query(quotesCollection, where('createdBy', '==', userId));
    }

    // Temporary storage for data
    let currentLeads: any[] = [];
    let currentSurveys: any[] = [];
    let currentQuotes: any[] = [];

    // Calculation function
    const recalculate = () => {
      const today = new Date().toISOString().split('T')[0];
      
      const sentQuotes = currentQuotes.filter(q => q.status === 'Sent');
      const approvedQuotes = currentQuotes.filter(q => q.status === 'Approved' || q.status === 'Converted');
      
      const revenue = approvedQuotes.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

      const followUps = currentLeads.filter(l => l.followUpDate === today);

      setStats({
        totalLeads: currentLeads.length,
        totalSurveys: currentSurveys.length,
        totalQuotations: currentQuotes.length,
        quotationSentCount: sentQuotes.length,
        approvedQuotationCount: approvedQuotes.length,
        todayFollowUps: followUps,
        totalRevenue: revenue,
      });
      setLoading(false);
    };

    // Subscriptions
    const unsubLeads = onSnapshot(leadsQuery, (snap) => {
      currentLeads = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      recalculate();
    });

    const unsubSurveys = onSnapshot(surveysQuery, (snap) => {
      currentSurveys = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      recalculate();
    });

    const unsubQuotes = onSnapshot(quotesQuery, (snap) => {
      currentQuotes = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      recalculate();
    });

    return () => {
      unsubLeads();
      unsubSurveys();
      unsubQuotes();
    };
  }, [role, userId]);

  return { stats, loading };
};
