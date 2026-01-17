// Zustand stores for state management
import { create } from 'zustand';
import type { User, WeightEntry, WaterIntake, KetoSession, WeightTrends } from '../domain/entities';
import { authService, weightService, waterService, ketoService } from '../services';

// ============================================
// AUTH STORE
// ============================================
interface AuthState {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    error: string | null;

    // Actions
    initialize: () => Promise<void>;
    signIn: (email: string, password: string) => Promise<boolean>;
    signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<boolean>;
    signOut: () => Promise<void>;
    updateProfile: (updates: Partial<{
        firstName: string;
        lastName: string;
        birthDate: Date;
        initialWeightKg: number;
        bottleSizeMl: 500 | 1000;
        onboardingCompleted: boolean;
    }>) => Promise<boolean>;
    deleteAccount: () => Promise<boolean>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,

    initialize: async () => {
        try {
            const user = await authService.getCurrentUser();
            set({ user, isAuthenticated: !!user, isLoading: false });
        } catch (error) {
            set({ isLoading: false, error: 'Failed to initialize auth' });
        }
    },

    signIn: async (email, password) => {
        set({ isLoading: true, error: null });
        const { user, error } = await authService.signIn({ email, password });
        if (error) {
            set({ isLoading: false, error: error.message });
            return false;
        }
        set({ user, isAuthenticated: true, isLoading: false });
        return true;
    },

    signUp: async (email, password, firstName, lastName) => {
        set({ isLoading: true, error: null });
        const { user, error } = await authService.signUp({ email, password, firstName, lastName });
        if (error) {
            set({ isLoading: false, error: error.message });
            return false;
        }
        set({ user, isAuthenticated: !!user, isLoading: false });
        return true;
    },

    signOut: async () => {
        await authService.signOut();
        set({ user: null, isAuthenticated: false });
    },

    updateProfile: async (updates) => {
        const { error } = await authService.updateProfile(updates);
        if (error) {
            set({ error: error.message });
            return false;
        }
        const user = await authService.getCurrentUser();
        set({ user });
        return true;
    },

    deleteAccount: async () => {
        const { error } = await authService.deleteAccount();
        if (error) {
            set({ error: error.message });
            return false;
        }
        set({ user: null, isAuthenticated: false });
        return true;
    },

    clearError: () => set({ error: null }),
}));

// ============================================
// WEIGHT STORE
// ============================================
interface WeightState {
    weights: WeightEntry[];
    trends: WeightTrends | null;
    isLoading: boolean;
    error: string | null;

    fetchWeights: () => Promise<void>;
    fetchTrends: () => Promise<void>;
    addWeight: (weightKg: number) => Promise<boolean>;
    deleteWeight: (id: string) => Promise<boolean>;
}

export const useWeightStore = create<WeightState>((set, get) => ({
    weights: [],
    trends: null,
    isLoading: false,
    error: null,

    fetchWeights: async () => {
        set({ isLoading: true });
        const { data, error } = await weightService.getWeightHistory(30);
        set({ weights: data, isLoading: false, error: error?.message || null });
    },

    fetchTrends: async () => {
        const { data, error } = await weightService.getWeightTrends();
        set({ trends: data, error: error?.message || null });
    },

    addWeight: async (weightKg) => {
        const { data, error } = await weightService.addWeight(weightKg);
        if (error) {
            set({ error: error.message });
            return false;
        }
        if (data) {
            set((state) => ({ weights: [data, ...state.weights] }));
        }
        get().fetchTrends();
        return true;
    },

    deleteWeight: async (id) => {
        const { error } = await weightService.deleteWeight(id);
        if (error) {
            set({ error: error.message });
            return false;
        }
        set((state) => ({ weights: state.weights.filter((w) => w.id !== id) }));
        get().fetchTrends();
        return true;
    },
}));

// ============================================
// WATER STORE
// ============================================
interface WaterState {
    todayTotal: number;
    todayEntries: WaterIntake[];
    history: { date: Date; totalMl: number }[];
    isLoading: boolean;
    error: string | null;

    fetchToday: () => Promise<void>;
    fetchHistory: () => Promise<void>;
    addWater: (quantityMl: number) => Promise<boolean>;
    undoLast: () => Promise<boolean>;
}

export const useWaterStore = create<WaterState>((set, get) => ({
    todayTotal: 0,
    todayEntries: [],
    history: [],
    isLoading: false,
    error: null,

    fetchToday: async () => {
        set({ isLoading: true });
        const { totalMl, entries, error } = await waterService.getTodayWaterIntake();
        set({ todayTotal: totalMl, todayEntries: entries, isLoading: false, error: error?.message || null });
    },

    fetchHistory: async () => {
        const { data, error } = await waterService.getWaterHistory(7);
        set({ history: data, error: error?.message || null });
    },

    addWater: async (quantityMl) => {
        const { data, error } = await waterService.addWaterIntake(quantityMl);
        if (error) {
            set({ error: error.message });
            return false;
        }
        if (data) {
            set((state) => ({
                todayTotal: state.todayTotal + quantityMl,
                todayEntries: [...state.todayEntries, data],
            }));
        }
        return true;
    },

    undoLast: async () => {
        const { todayEntries } = get();
        if (todayEntries.length === 0) return false;

        const { error } = await waterService.undoLastEntry();
        if (error) {
            set({ error: error.message });
            return false;
        }

        const lastEntry = todayEntries[todayEntries.length - 1];
        set((state) => ({
            todayTotal: Math.max(0, state.todayTotal - lastEntry.quantityMl),
            todayEntries: state.todayEntries.slice(0, -1),
        }));
        return true;
    },
}));

// ============================================
// KETO STORE
// ============================================
interface KetoState {
    session: KetoSession | null;
    dayCount: number;
    isLoading: boolean;
    error: string | null;

    fetchSession: () => Promise<void>;
    startSession: () => Promise<boolean>;
    endSession: () => Promise<boolean>;
}

export const useKetoStore = create<KetoState>((set) => ({
    session: null,
    dayCount: 0,
    isLoading: false,
    error: null,

    fetchSession: async () => {
        set({ isLoading: true });
        const { days, session, error } = await ketoService.getCurrentDayCount();
        set({ session, dayCount: days, isLoading: false, error: error?.message || null });
    },

    startSession: async () => {
        set({ isLoading: true });
        const { data, error } = await ketoService.startSession();
        if (error) {
            set({ isLoading: false, error: error.message });
            return false;
        }
        set({ session: data, dayCount: 1, isLoading: false });
        return true;
    },

    endSession: async () => {
        const { error } = await ketoService.endCurrentSession();
        if (error) {
            set({ error: error.message });
            return false;
        }
        set({ session: null, dayCount: 0 });
        return true;
    },
}));
