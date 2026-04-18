/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  auth, 
  db, 
  googleProvider, 
  handleFirestoreError, 
  OperationType 
} from '@/src/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut, 
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  onSnapshot, 
  collection, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { User, Crop, Harvest, Activity } from '@/src/types';

interface FirebaseContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  logout: () => Promise<void>;
  crops: Crop[];
  harvests: Harvest[];
  activities: Activity[];
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUser(userDoc.data() as User);
          } else {
            // Create default user profile if it doesn't exist
            const newUser: User = {
              id: firebaseUser.uid,
              name: firebaseUser.displayName || 'Farmer',
              email: firebaseUser.email || '',
              role: 'Farmer',
              avatar: firebaseUser.photoURL || undefined
            };
            await setDoc(userDocRef, newUser);
            setUser(newUser);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  // Real-time listeners
  useEffect(() => {
    if (!user) {
      setCrops([]);
      setHarvests([]);
      setActivities([]);
      return;
    }

    const unsubCrops = onSnapshot(
      query(collection(db, 'crops'), orderBy('plantedDate', 'desc')),
      (snapshot) => {
        setCrops(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Crop)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'crops')
    );

    const unsubHarvests = onSnapshot(
      query(collection(db, 'harvests'), orderBy('date', 'desc')),
      (snapshot) => {
        setHarvests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Harvest)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'harvests')
    );

    const unsubActivities = onSnapshot(
      query(collection(db, 'activities'), orderBy('date', 'desc')),
      (snapshot) => {
        setActivities(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Activity)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'activities')
    );

    return () => {
      unsubCrops();
      unsubHarvests();
      unsubActivities();
    };
  }, [user]);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <FirebaseContext.Provider value={{ user, loading, signIn, logout, crops, harvests, activities }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}
