// src/hooks/useQuotations.ts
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
import { Quotation } from '../types';

export const useQuotations = (role?: string, userId?: string) => {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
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
      const quotesRef = collection(db, 'quotations');

      if (role === 'admin') {
        q = query(quotesRef, orderBy('createdAt', 'desc'));
      } else {
        q = query(
          quotesRef, 
          where('createdBy', '==', userId),
          orderBy('createdAt', 'desc')
        );
      }

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const quotesData: Quotation[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          quotesData.push({
            id: doc.id,
            ...data,
          } as Quotation);
        });
        setQuotations(quotesData);
        setLoading(false);
      }, (err) => {
        console.error("Error fetching quotations:", err);
        setError("Failed to load quotations.");
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err: any) {
      console.error("Error setting up quotations listener:", err);
      setError(err.message);
      setLoading(false);
    }
  }, [role, userId]);

  return { quotations, loading, error };
};
