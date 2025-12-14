import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category } from '../types';
import * as firestoreService from '../lib/firestoreService';
import { useHomeStore } from './homeStore';
import type { Unsubscribe } from 'firebase/firestore';

// Default categories (seed data)
export const defaultCategories: Category[] = [
    { id: 'kitchen', name: 'Cocina', icon: 'ChefHat', color: '#FF9600', isCustom: false },
    { id: 'cleaning', name: 'Limpieza', icon: 'Sparkles', color: '#1CB0F6', isCustom: false },
    { id: 'laundry', name: 'Colada', icon: 'Shirt', color: '#FF4B7E', isCustom: false },
    { id: 'outdoor', name: 'Exterior', icon: 'Sun', color: '#00CD9C', isCustom: false },
    { id: 'infantil', name: 'Infantil', icon: 'Baby', color: '#FFB6C1', isCustom: false },
    { id: 'other', name: 'Otros', icon: 'MoreHorizontal', color: '#CE82FF', isCustom: false },
];

interface CategoryState {
    categories: Category[];
    unsubscribeCategories: Unsubscribe | null;
    categoriesInitialized: boolean;

    // Actions
    addCategory: (category: Omit<Category, 'id' | 'isCustom'>) => Promise<void>;
    updateCategory: (categoryId: string, updates: Partial<Category>) => Promise<void>;
    deleteCategory: (categoryId: string) => Promise<void>;
    getCategoryById: (categoryId: string) => Category | undefined;
    loadCategories: (homeId: string) => void;
    initializeCategories: (homeId: string) => Promise<void>;
    cleanup: () => void;
}

export const useCategoryStore = create<CategoryState>()(
    persist(
        (set, get) => ({
            categories: defaultCategories,
            unsubscribeCategories: null,
            categoriesInitialized: false,

            addCategory: async (categoryData) => {
                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    console.error('No home selected');
                    return;
                }

                const category: Category = {
                    ...categoryData,
                    id: `cat_${Date.now()}`,
                    isCustom: true,
                };

                try {
                    await firestoreService.saveCategory(homeId, category);
                } catch (error) {
                    console.error('Error saving category:', error);
                    throw error;
                }
            },

            updateCategory: async (categoryId, updates) => {
                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    // Fallback to local-only update
                    set((state) => ({
                        categories: state.categories.map((c) =>
                            c.id === categoryId ? { ...c, ...updates } : c
                        ),
                    }));
                    return;
                }

                try {
                    await firestoreService.updateCategory(homeId, categoryId, updates);
                } catch (error) {
                    console.error('Error updating category:', error);
                    throw error;
                }
            },

            deleteCategory: async (categoryId) => {
                const category = get().categories.find((c) => c.id === categoryId);
                if (!category?.isCustom) return;

                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    // Fallback to local-only delete
                    set((state) => ({
                        categories: state.categories.filter((c) => c.id !== categoryId),
                    }));
                    return;
                }

                try {
                    await firestoreService.deleteCategory(homeId, categoryId);
                } catch (error) {
                    console.error('Error deleting category:', error);
                    throw error;
                }
            },

            getCategoryById: (categoryId) => {
                return get().categories.find((c) => c.id === categoryId);
            },

            loadCategories: (homeId) => {
                const { unsubscribeCategories } = get();
                if (unsubscribeCategories) {
                    unsubscribeCategories();
                }

                const unsubscribe = firestoreService.subscribeToCategories(homeId, (categories) => {
                    if (categories.length > 0) {
                        set({ categories, categoriesInitialized: true });
                    }
                });

                set({ unsubscribeCategories: unsubscribe });
            },

            initializeCategories: async (homeId) => {
                try {
                    const existingCategories = await firestoreService.getCategories(homeId);
                    if (existingCategories.length === 0) {
                        console.log('Initializing default categories in Firestore...');
                        await firestoreService.saveCategories(homeId, defaultCategories);
                    }
                } catch (error) {
                    console.error('Error initializing categories:', error);
                }
            },

            cleanup: () => {
                const { unsubscribeCategories } = get();
                if (unsubscribeCategories) {
                    unsubscribeCategories();
                }
                set({ unsubscribeCategories: null });
            },
        }),
        {
            name: 'homegame-categories',
            partialize: () => ({
                // Don't persist categories, they come from Firestore
            }),
        }
    )
);
