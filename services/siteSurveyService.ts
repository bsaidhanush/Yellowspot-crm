// src/services/siteSurveyService.ts
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';
import { db, storage } from '../firebaseConfig';
import { SiteSurvey } from '../types';

const SURVEYS_COLLECTION = 'site_surveys';

export const siteSurveyService = {
  /**
   * Upload a file to Firebase Storage and return the download URL
   */
  uploadPhoto: async (file: File, path: string): Promise<string> => {
    try {
      const storageRef = ref(storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.error("Error uploading file: ", error);
      throw error;
    }
  },

  /**
   * Add a new site survey to Firestore
   */
  addSurvey: async (surveyData: Omit<SiteSurvey, 'id' | 'createdAt'>) => {
    try {
      const docRef = await addDoc(collection(db, SURVEYS_COLLECTION), {
        ...surveyData,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error("Error adding survey: ", error);
      throw error;
    }
  },

  /**
   * Get all site surveys
   */
  getSurveys: async () => {
    try {
      const q = query(
        collection(db, SURVEYS_COLLECTION), 
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const surveys: SiteSurvey[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        surveys.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt
        } as SiteSurvey);
      });
      
      return surveys;
    } catch (error) {
      console.error("Error getting surveys: ", error);
      throw error;
    }
  }
};