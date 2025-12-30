import { useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  serverTimestamp,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/constants/firebase';
import { useAuth } from './use-auth';
import { useUserProfile } from './use-user-profile';
import { Suspect, SuspectFormData } from '@/types/suspect';

export function useSuspects() {
  const { user } = useAuth();
  const { profile } = useUserProfile();
  const [suspects, setSuspects] = useState<Suspect[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !profile?.organizationId) {
      setSuspects([]);
      setLoading(false);
      return;
    }

    const fetchSuspects = async () => {
      try {
        const suspectsRef = collection(db, 'suspects');
        const q = query(
          suspectsRef,
          where('organizationId', '==', profile.organizationId),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const suspectsData: Suspect[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Suspect[];

        setSuspects(suspectsData);
      } catch (error) {
        console.error('Error fetching suspects:', error);
        setSuspects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSuspects();
  }, [user, profile?.organizationId]);

  const addSuspect = async (formData: SuspectFormData) => {
    if (!user || !profile) {
      throw new Error('User not authenticated or profile not loaded');
    }

    try {
      const suspectsRef = collection(db, 'suspects');
      
      // Parse behaviors from comma-separated string
      const behaviors = formData.behaviors
        .split(',')
        .map(b => b.trim())
        .filter(b => b.length > 0);

      // Parse aliases from comma-separated string
      const aliases = formData.aliases
        .split(',')
        .map(a => a.trim())
        .filter(a => a.length > 0);

      // Parse tags from comma-separated string
      const tags = formData.tags
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      const suspectData = {
        organizationId: profile.organizationId,
        name: formData.name.trim(),
        aliases: aliases.length > 0 ? aliases : undefined,
        age: formData.age ? parseInt(formData.age) : undefined,
        physicalDescription: formData.physicalDescription.trim() || undefined,
        behaviors,
        details: formData.details.trim(),
        notes: formData.notes.trim() || undefined,
        tags: tags.length > 0 ? tags : undefined,
        createdBy: user.uid,
        createdByUsername: profile.username,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const docRef = await addDoc(suspectsRef, suspectData);
      
      // Return the created suspect with ID
      return {
        id: docRef.id,
        ...suspectData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      } as Suspect;
    } catch (error) {
      console.error('Error adding suspect:', error);
      throw error;
    }
  };

  return {
    suspects,
    loading,
    addSuspect,
  };
}

