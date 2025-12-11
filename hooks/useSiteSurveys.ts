// src/hooks/useSiteSurveys.ts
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
import { SiteSurvey } from '../types';

export const useSiteSurveys = (role?: string, userId?: string) => {
  const [surveys, setSurveys] = useState<SiteSurvey[]>([]);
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
      const surveysRef = collection(db, 'site_surveys');

      if (role === 'admin') {
        // Admins see all surveys
        q = query(surveysRef, orderBy('createdAt', 'desc'));
      } else {
        // Others see only surveys created by them
        q = query(
          surveysRef, 
          where('createdBy', '==', userId),
          orderBy('createdAt', 'desc')
        );
      }

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const surveyData: SiteSurvey[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          surveyData.push({
            id: doc.id,
            ...data,
          } as SiteSurvey);
        });
        setSurveys(surveyData);
        setLoading(false);
      }, (err) => {
        console.error("Error fetching surveys:", err);
        setError("Failed to load site surveys.");
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err: any) {
      console.error("Error setting up surveys listener:", err);
      setError(err.message);
      setLoading(false);
    }
  }, [role, userId]);

  return { surveys, loading, error };
};
