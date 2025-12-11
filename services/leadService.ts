// src/services/leadService.ts
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  Timestamp,
  doc,
  updateDoc
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Lead } from '../types';

const LEADS_COLLECTION = 'leads';

export const leadService = {
  /**
   * Add a new lead to Firestore
   */
  addLead: async (leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const docRef = await addDoc(collection(db, LEADS_COLLECTION), {
        ...leadData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error("Error adding lead: ", error);
      throw error;
    }
  },

  /**
   * Get all leads, optionally filtered
   */
  getLeads: async () => {
    try {
      const q = query(
        collection(db, LEADS_COLLECTION), 
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const leads: Lead[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        leads.push({
          id: doc.id,
          ...data,
          // Convert Firestore timestamps to JS dates if needed in UI, 
          // but keeping as is for now or converting to Date object
          createdAt: data.createdAt, 
          updatedAt: data.updatedAt
        } as Lead);
      });
      
      return leads;
    } catch (error) {
      console.error("Error getting leads: ", error);
      throw error;
    }
  },

  /**
   * Update an existing lead
   */
  updateLead: async (id: string, data: Partial<Lead>) => {
    try {
      const leadRef = doc(db, LEADS_COLLECTION, id);
      await updateDoc(leadRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error updating lead: ", error);
      throw error;
    }
  }
};