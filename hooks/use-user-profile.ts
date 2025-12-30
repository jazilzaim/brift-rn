import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/constants/firebase';
import { useAuth } from './use-auth';

export interface UserProfile {
  username: string;
  createdAt: any;
  updatedAt: any;
}

export function useUserProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        } else {
          setProfile(null);
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const setUsername = async (username: string) => {
    if (!user) throw new Error('User not authenticated');

    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        username,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }, { merge: true });

      // Update local state
      setProfile({
        username,
        createdAt: null,
        updatedAt: null,
      });
    } catch (error) {
      console.error('Error setting username:', error);
      throw error;
    }
  };

  return {
    profile,
    loading,
    hasUsername: !!profile?.username,
    setUsername,
  };
}

