import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category } from '../types';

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

    // Actions
    addCategory: (category: Omit<Category, 'id' | 'isCustom'>) => Promise<void>;
    updateCategory: (categoryId: string, updates: Partial<Category>) => Promise<void>;
    deleteCategory: (categoryId: string) => Promise<void>;
    getCategoryById: (categoryId: string) => Category | undefined;
}

export const useCategoryStore = create<CategoryState>()(
    persist(
        (set, get) => ({
            categories: defaultCategories,

            addCategory: async (categoryData) => {
                const category: Category = {
                    ...categoryData,
                    id: `cat_${Date.now()}`,
                    isCustom: true,
                };

                set((state) => ({
                    categories: [...state.categories, category],
                }));
            },

            updateCategory: async (categoryId, updates) => {
                set((state) => ({
                    categories: state.categories.map((c) =>
                        c.id === categoryId ? { ...c, ...updates } : c
                    ),
                }));
            },

            deleteCategory: async (categoryId) => {
                // Only allow deleting custom categories
                const category = get().categories.find((c) => c.id === categoryId);
                if (!category?.isCustom) return;

                set((state) => ({
                    categories: state.categories.filter((c) => c.id !== categoryId),
                }));
            },

            getCategoryById: (categoryId) => {
                return get().categories.find((c) => c.id === categoryId);
            },
        }),
        {
            name: 'homegame-categories',
            partialize: (state) => ({
                categories: state.categories,
            }),
        }
    )
);
