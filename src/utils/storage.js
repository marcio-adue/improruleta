import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  writeBatch
} from 'firebase/firestore';
import { db } from '../config/firebase';

const COLLECTION_NAME = 'submissions';

// Save a new submission
export const saveSubmission = async (data) => {
  try {
    const submissionData = {
      ...data,
      createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, COLLECTION_NAME), submissionData);
    return { id: docRef.id, ...submissionData };
  } catch (error) {
    console.error('Error saving submission:', error);
    throw error;
  }
};

// Get all submissions
export const getSubmissions = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const submissions = [];
    querySnapshot.forEach((doc) => {
      submissions.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return submissions;
  } catch (error) {
    console.error('Error getting submissions:', error);
    return [];
  }
};

// Get field values for a specific field
export const getFieldValues = async (fieldName) => {
  try {
    const submissions = await getSubmissions();
    return submissions
      .map(submission => submission[fieldName])
      .filter(value => value && value.trim() !== '');
  } catch (error) {
    console.error('Error getting field values:', error);
    return [];
  }
};

// Clear all submissions
export const clearAllSubmissions = async () => {
  try {
    const submissions = await getSubmissions();
    const batch = writeBatch(db);
    
    submissions.forEach((submission) => {
      const docRef = doc(db, COLLECTION_NAME, submission.id);
      batch.delete(docRef);
    });
    
    await batch.commit();
  } catch (error) {
    console.error('Error clearing all submissions:', error);
    throw error;
  }
};

// Clear field values for a specific field
export const clearFieldValues = async (fieldName) => {
  try {
    const submissions = await getSubmissions();
    const batch = writeBatch(db);
    
    submissions.forEach((submission) => {
      const docRef = doc(db, COLLECTION_NAME, submission.id);
      batch.update(docRef, { [fieldName]: '' });
    });
    
    await batch.commit();
  } catch (error) {
    console.error('Error clearing field values:', error);
    throw error;
  }
};

// Clear all field values from all submissions
export const clearAllFieldValues = async () => {
  try {
    const submissions = await getSubmissions();
    const fieldNames = ['titulo', 'vinculo', 'profesion', 'situacion'];
    const batch = writeBatch(db);
    
    submissions.forEach((submission) => {
      const docRef = doc(db, COLLECTION_NAME, submission.id);
      const updates = {};
      fieldNames.forEach(field => {
        updates[field] = '';
      });
      batch.update(docRef, updates);
    });
    
    await batch.commit();
  } catch (error) {
    console.error('Error clearing all field values:', error);
    throw error;
  }
};

