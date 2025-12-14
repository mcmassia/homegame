import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Home, Member } from '../types';
import * as firestoreService from '../lib/firestoreService';
import type { Unsubscribe } from 'firebase/firestore';

interface HomeState {
    currentHome: Home | null;
    members: Member[];
    selectedMemberId: string | null;
    loading: boolean;
    unsubscribeMembers: Unsubscribe | null;

    // Actions
    setHome: (home: Home | null) => void;
    createHome: (name: string, adminUserId: string) => Promise<void>;
    joinHome: (code: string, userId: string) => Promise<boolean>;
    leaveHome: () => void;
    selectMember: (odId: string) => void;
    addMember: (member: Omit<Member, 'id' | 'joinedAt'>) => Promise<void>;
    removeMember: (odId: string) => Promise<void>;
    updateMember: (odId: string, updates: Partial<Member>) => Promise<void>;
    loadHomeData: (homeId: string) => Promise<void>;
    cleanup: () => void;
}

export const useHomeStore = create<HomeState>()(
    persist(
        (set, get) => ({
            currentHome: null,
            members: [],
            selectedMemberId: null,
            loading: false,
            unsubscribeMembers: null,

            setHome: (home) => set({ currentHome: home }),

            createHome: async (name, adminUserId) => {
                set({ loading: true });
                try {
                    const code = firestoreService.generateHomeCode();
                    const homeId = await firestoreService.createHome({
                        name,
                        code,
                        adminId: adminUserId,
                    });

                    const home: Home = {
                        id: homeId,
                        name,
                        code,
                        adminId: adminUserId,
                        createdAt: new Date(),
                    };

                    // Save user's homeId
                    await firestoreService.saveUserProfile(adminUserId, {
                        email: '',
                        displayName: '',
                        homeId,
                    });

                    set({ currentHome: home, members: [], loading: false });

                    // Start listening for members
                    get().loadHomeData(homeId);
                } catch (error) {
                    console.error('Error creating home:', error);
                    set({ loading: false });
                    throw error;
                }
            },

            joinHome: async (code, userId) => {
                set({ loading: true });
                try {
                    const home = await firestoreService.getHomeByCode(code);
                    if (!home) {
                        set({ loading: false });
                        return false;
                    }

                    // Save user's homeId
                    await firestoreService.saveUserProfile(userId, {
                        email: '',
                        displayName: '',
                        homeId: home.id,
                    });

                    set({
                        currentHome: {
                            id: home.id,
                            name: home.name,
                            code: home.code,
                            adminId: home.adminId,
                            createdAt: home.createdAt,
                        },
                        loading: false,
                    });

                    // Start listening for members
                    get().loadHomeData(home.id);
                    return true;
                } catch (error) {
                    console.error('Error joining home:', error);
                    set({ loading: false });
                    throw error;
                }
            },

            leaveHome: () => {
                const { unsubscribeMembers } = get();
                if (unsubscribeMembers) {
                    unsubscribeMembers();
                }
                set({
                    currentHome: null,
                    members: [],
                    selectedMemberId: null,
                    unsubscribeMembers: null,
                });
            },

            selectMember: (odId) => {
                set({ selectedMemberId: odId });
            },

            addMember: async (memberData) => {
                const { currentHome } = get();
                if (!currentHome) throw new Error('No home selected');

                set({ loading: true });
                try {
                    await firestoreService.addMember(currentHome.id, memberData);
                    // Member will be added via subscription
                    set({ loading: false });
                } catch (error) {
                    console.error('Error adding member:', error);
                    set({ loading: false });
                    throw error;
                }
            },

            removeMember: async (odId) => {
                set({ loading: true });
                try {
                    // In production, delete from Firestore
                    set((state) => ({
                        members: state.members.filter((m) => m.odId !== odId),
                        selectedMemberId: state.selectedMemberId === odId ? null : state.selectedMemberId,
                        loading: false,
                    }));
                } catch (error) {
                    set({ loading: false });
                    throw error;
                }
            },

            updateMember: async (odId, updates) => {
                set({ loading: true });
                try {
                    set((state) => ({
                        members: state.members.map((m) =>
                            m.odId === odId ? { ...m, ...updates } : m
                        ),
                        loading: false,
                    }));
                } catch (error) {
                    set({ loading: false });
                    throw error;
                }
            },

            loadHomeData: async (homeId) => {
                const { unsubscribeMembers } = get();

                // Cleanup existing subscription
                if (unsubscribeMembers) {
                    unsubscribeMembers();
                }

                // Subscribe to members
                const unsubscribe = firestoreService.subscribeToMembers(homeId, (members) => {
                    set({ members });
                });

                set({ unsubscribeMembers: unsubscribe });
            },

            cleanup: () => {
                const { unsubscribeMembers } = get();
                if (unsubscribeMembers) {
                    unsubscribeMembers();
                }
                set({ unsubscribeMembers: null });
            },
        }),
        {
            name: 'homegame-home',
            partialize: (state) => ({
                currentHome: state.currentHome,
                selectedMemberId: state.selectedMemberId,
                // Don't persist members, they come from Firestore
            }),
        }
    )
);
