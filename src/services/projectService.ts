import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SolarProject } from '../types';

const COLLECTION_NAME = 'solar_projects';

export const projectService = {
  async saveProject(project: SolarProject): Promise<void> {
    const projectRef = doc(db, COLLECTION_NAME, project.id);
    await setDoc(projectRef, {
      ...project,
      updatedAt: Timestamp.now()
    }, { merge: true });
  },

  async getProject(projectId: string): Promise<SolarProject | null> {
    const projectRef = doc(db, COLLECTION_NAME, projectId);
    const docSnap = await getDoc(projectRef);
    if (docSnap.exists()) {
      return docSnap.data() as SolarProject;
    }
    return null;
  },

  async getUserProjects(userId: string): Promise<SolarProject[]> {
    const projectsRef = collection(db, COLLECTION_NAME);
    const q = query(
      projectsRef,
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as SolarProject);
  }
};
