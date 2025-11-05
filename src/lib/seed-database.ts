
import { Firestore, collection, writeBatch, doc } from 'firebase/firestore';
import { CASE_STUDIES } from './case-studies-data';

export async function seedCaseStudies(db: Firestore) {
  const caseStudiesCollection = collection(db, 'case-studies');
  const batch = writeBatch(db);

  CASE_STUDIES.forEach(study => {
    // In Firestore, you often use the document's own ID mechanism,
    // so we can omit `case_id` from the data we're setting unless you
    // want to enforce your own `case_id`. Here we use `case_id` as the doc ID.
    const docRef = doc(caseStudiesCollection, study.case_id);

    const dataToSet = {
      ...study,
      // Convert date strings to Firestore Timestamps for proper querying
      created_at: new Date(study.created_at),
      updated_at: new Date(study.updated_at),
    };
    
    batch.set(docRef, dataToSet);
  });

  await batch.commit();
  console.log('Case studies have been seeded to Firestore.');
}
