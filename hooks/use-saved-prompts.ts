import { useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/constants/firebase';
import { useAuth } from './use-auth';
import { useUserProfile } from './use-user-profile';
import { SavedPrompt } from '@/types/saved-prompt';

export function useSavedPrompts() {
  const { user } = useAuth();
  const { profile } = useUserProfile();
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !profile?.organizationId) {
      setSavedPrompts([]);
      setLoading(false);
      return;
    }

    const fetchSavedPrompts = async () => {
      try {
        const promptsRef = collection(db, 'savedPrompts');
        const q = query(
          promptsRef,
          where('organizationId', '==', profile.organizationId),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const promptsData: SavedPrompt[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as SavedPrompt[];

        setSavedPrompts(promptsData);
      } catch (error) {
        console.error('Error fetching saved prompts:', error);
        setSavedPrompts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedPrompts();
  }, [user, profile?.organizationId]);

  const savePrompt = async (userQuery: string, aiResponse: string, tags?: string[]) => {
    if (!user || !profile) {
      throw new Error('User not authenticated or profile not loaded');
    }

    try {
      const promptsRef = collection(db, 'savedPrompts');
      
      const promptData = {
        organizationId: profile.organizationId,
        userId: user.uid,
        userQuery: userQuery.trim(),
        aiResponse: aiResponse.trim(),
        tags: tags || [],
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(promptsRef, promptData);
      
      // Add to local state
      const newPrompt: SavedPrompt = {
        id: docRef.id,
        ...promptData,
        createdAt: new Date(),
      };
      
      setSavedPrompts((prev) => [newPrompt, ...prev]);
      
      return docRef.id;
    } catch (error) {
      console.error('Error saving prompt:', error);
      throw error;
    }
  };

  const deletePrompt = async (promptId: string) => {
    if (!user) {
      throw new Error('User not authenticated');
    }

    try {
      const promptRef = doc(db, 'savedPrompts', promptId);
      await deleteDoc(promptRef);
      
      // Remove from local state
      setSavedPrompts((prev) => prev.filter((p) => p.id !== promptId));
    } catch (error) {
      console.error('Error deleting prompt:', error);
      throw error;
    }
  };

  return {
    savedPrompts,
    loading,
    savePrompt,
    deletePrompt,
  };
}

