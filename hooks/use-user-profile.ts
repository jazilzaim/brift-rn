import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, serverTimestamp, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { db } from '@/constants/firebase';
import { useAuth } from './use-auth';

export interface UserProfile {
  username: string;
  organizationId: string;
  organizationName: string;
  createdAt: any;
  updatedAt: any;
}

export interface Organization {
  id: string;
  name: string;
  normalizedName: string;
  createdAt: any;
  createdBy: string;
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

  const findOrCreateOrganization = async (organizationName: string): Promise<{ id: string; name: string }> => {
    if (!user) throw new Error('User not authenticated');

    const normalizedName = organizationName.trim().toLowerCase().replace(/\s+/g, '-');
    
    // Search for existing organization by normalized name
    const orgsRef = collection(db, 'organizations');
    const q = query(orgsRef, where('normalizedName', '==', normalizedName));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // Organization exists, return it
      const orgDoc = querySnapshot.docs[0];
      return {
        id: orgDoc.id,
        name: orgDoc.data().name,
      };
    } else {
      // Organization doesn't exist, create it
      const newOrgRef = await addDoc(orgsRef, {
        name: organizationName.trim(),
        normalizedName,
        createdAt: serverTimestamp(),
        createdBy: user.uid,
      });

      return {
        id: newOrgRef.id,
        name: organizationName.trim(),
      };
    }
  };

  const setUsernameAndOrganization = async (username: string, organizationName: string) => {
    if (!user) throw new Error('User not authenticated');

    try {
      // Find or create organization
      const organization = await findOrCreateOrganization(organizationName);

      // Update user profile with username and organization
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        username,
        organizationId: organization.id,
        organizationName: organization.name,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }, { merge: true });

      // Update local state
      setProfile({
        username,
        organizationId: organization.id,
        organizationName: organization.name,
        createdAt: null,
        updatedAt: null,
      });
    } catch (error) {
      console.error('Error setting username and organization:', error);
      throw error;
    }
  };

  return {
    profile,
    loading,
    hasUsername: !!(profile?.username && profile?.organizationId),
    setUsernameAndOrganization,
  };
}

