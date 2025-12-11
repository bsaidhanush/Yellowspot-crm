// src/services/quotationService.ts
import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Quotation } from '../types';

const QUOTES_COLLECTION = 'quotations';

export const quotationService = {
  addQuotation: async (data: Omit<Quotation, 'id' | 'createdAt'>) => {
    try {
      const docRef = await addDoc(collection(db, QUOTES_COLLECTION), {
        ...data,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error("Error adding quotation: ", error);
      throw error;
    }
  }
};
