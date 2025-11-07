
import { Firestore, collection, writeBatch, doc } from 'firebase/firestore';
import { CASE_STUDIES } from './case-studies-data';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { CaseStudy } from './types';

export async function seedCaseStudies(db: Firestore) {
  const caseStudiesCollection = collection(db, 'case-studies');
  const batch = writeBatch(db);

  CASE_STUDIES.forEach(study => {
    const docRef = doc(caseStudiesCollection, (study as CaseStudy).id);

    const dataToSet = {
      ...study,
      created_at: new Date(study.created_at),
      updated_at: new Date(study.updated_at),
    };
    
    batch.set(docRef, dataToSet);
  });

  // Use a .catch block to handle permission errors specifically
  return batch.commit().catch(error => {
    // We can't know which specific doc in the batch failed,
    // so we'll report the error on the collection path.
    const contextualError = new FirestorePermissionError({
      operation: 'create', // Batch writes are 'create' or 'update' operations
      path: caseStudiesCollection.path,
      requestResourceData: { note: 'Batch write to multiple documents' },
    });

    errorEmitter.emit('permission-error', contextualError);
    // Also re-throw the original error to be caught by the component's try/catch
    throw error;
  });
}
