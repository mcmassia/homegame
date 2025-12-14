import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/index';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut as firebaseSignOut, onAuthStateChanged } from 'firebase/auth';

interface AuthState {
    user: User | null;
    loading: boolean;
    initialized: boolean;
    signInWithGoogle: () => Promise<void>;
    signOut: () => Promise<void>;
    setUser: (user: User | null) => void;
    initialize: () => () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            loading: false,
            initialized: false,

            signInWithGoogle: async () => {
                set({ loading: true });
                try {
                    const result = await signInWithPopup(auth, googleProvider);
                    const firebaseUser = result.user;

                    const user: User = {
                        id: firebaseUser.uid,
                        email: firebaseUser.email || '',
                        displayName: firebaseUser.displayName || 'Usuario',
                        photoURL: firebaseUser.photoURL || undefined,
                        createdAt: new Date(),
                    };

                    set({ user, loading: false });
                } catch (error) {
                    console.error('Error signing in with Google:', error);
                    set({ loading: false });
                    throw error;
                }
            },

            signOut: async () => {
                set({ loading: true });
                try {
                    await firebaseSignOut(auth);
                    set({ user: null, loading: false });
                } catch (error) {
                    console.error('Error signing out:', error);
                    set({ loading: false });
                    throw error;
                }
            },

            setUser: (user) => set({ user }),

            initialize: () => {
                const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
                    if (firebaseUser) {
                        const user: User = {
                            id: firebaseUser.uid,
                            email: firebaseUser.email || '',
                            displayName: firebaseUser.displayName || 'Usuario',
                            photoURL: firebaseUser.photoURL || undefined,
                            createdAt: new Date(),
                        };
                        set({ user, initialized: true, loading: false });
                    } else {
                        set({ user: null, initialized: true, loading: false });
                    }
                });

                return unsubscribe;
            },
        }),
        {
            name: 'homegame-auth',
            partialize: (state) => ({ user: state.user }),
        }
    )
);
