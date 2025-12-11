// src/hooks/useLeads.ts
import { useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Query 
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Lead } from '../types';

export const useLeads = (role?: string, userId?: string) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!role || !userId) {
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      let q: Query;
      const leadsRef = collection(db, 'leads');

      if (role === 'admin') {
        // Admins see all leads
        q = query(leadsRef, orderBy('createdAt', 'desc'));
      } else {
        // Others see only leads assigned to them
        // Note: You may need a composite index in Firestore for 'assignedTo' + 'createdAt'
        q = query(
          leadsRef, 
          where('assignedTo', '==', userId),
          orderBy('createdAt', 'desc')
        );
      }

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const leadsData: Lead[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          leadsData.push({
            id: doc.id,
            ...data,
          } as Lead);
        });
        setLeads(leadsData);
        setLoading(false);
      }, (err) => {
        console.error("Error fetching leads:", err);
        setError("Failed to load leads.");
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err: any) {
      console.error("Error setting up leads listener:", err);
      setError(err.message);
      setLoading(false);
    }
  }, [role, userId]);

  return { leads, loading, error };
};
