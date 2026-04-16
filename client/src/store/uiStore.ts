import { create } from 'zustand';

interface UIState {
    activeCardId: string | null;
    openCard: (id: string) => void;
    closeCard: () => void;

    searchQuery: string;
    setSearchQuery: (q: string) => void;

    filters: {
        labelIds: string[];
        memberIds: string[];
        dateFilter: 'overdue' | 'next-day' | 'next-week' | 'next-month' | 'none' | null;
    };
    setFilter: (key: keyof UIState['filters'], value: any) => void;
    clearFilters: () => void;

    isFilterBarOpen: boolean;
    toggleFilterBar: () => void;

    toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[];
    addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
    removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
    activeCardId: null,
    openCard: (id) => set({ activeCardId: id }),
    closeCard: () => set({ activeCardId: null }),

    searchQuery: '',
    setSearchQuery: (q) => set({ searchQuery: q }),

    filters: {
        labelIds: [],
        memberIds: [],
        dateFilter: null,
    },
    setFilter: (key, value) => set((state) => ({
        filters: { ...state.filters, [key]: value }
    })),
    clearFilters: () => set({
        filters: { labelIds: [], memberIds: [], dateFilter: null }
    }),

    isFilterBarOpen: false,
    toggleFilterBar: () => set((state) => ({ isFilterBarOpen: !state.isFilterBarOpen })),

    toasts: [],
    addToast: (message, type = 'success') => {
        const id = Math.random().toString(36).substring(2, 9);
        set((state) => ({
            toasts: [...state.toasts, { id, message, type }]
        }));
        // Auto remove after 3s
        setTimeout(() => {
            set((state) => ({
                toasts: state.toasts.filter((t) => t.id !== id)
            }));
        }, 3000);
    },
    removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
    })),
}));
