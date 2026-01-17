// Water intake tracking service
import { supabase } from './client';
import type { WaterIntake } from '../../domain/entities';
import { startOfDay, endOfDay } from 'date-fns';

export const waterService = {
    /**
     * Add water intake
     */
    async addWaterIntake(quantityMl: number): Promise<{ data: WaterIntake | null; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: null, error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .from('water_intake')
            .insert({
                user_id: user.id,
                quantity_ml: quantityMl,
                recorded_at: new Date().toISOString(),
            })
            .select()
            .single();

        if (error) {
            return { data: null, error };
        }

        return {
            data: {
                id: data.id,
                userId: data.user_id,
                quantityMl: data.quantity_ml,
                recordedAt: new Date(data.recorded_at),
                createdAt: new Date(data.created_at),
            },
            error: null,
        };
    },

    /**
     * Get today's total water intake
     */
    async getTodayWaterIntake(): Promise<{ totalMl: number; entries: WaterIntake[]; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { totalMl: 0, entries: [], error: new Error('No authenticated user') };
        }

        const today = new Date();
        const { data, error } = await supabase
            .from('water_intake')
            .select('*')
            .eq('user_id', user.id)
            .gte('recorded_at', startOfDay(today).toISOString())
            .lte('recorded_at', endOfDay(today).toISOString())
            .order('recorded_at', { ascending: true });

        if (error) {
            return { totalMl: 0, entries: [], error };
        }

        const entries = data.map((entry) => ({
            id: entry.id,
            userId: entry.user_id,
            quantityMl: entry.quantity_ml,
            recordedAt: new Date(entry.recorded_at),
            createdAt: new Date(entry.created_at),
        }));

        const totalMl = entries.reduce((sum, entry) => sum + entry.quantityMl, 0);

        return { totalMl, entries, error: null };
    },

    /**
     * Get water intake history by day
     */
    async getWaterHistory(days = 7): Promise<{ data: { date: Date; totalMl: number }[]; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: [], error: new Error('No authenticated user') };
        }

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const { data, error } = await supabase
            .from('water_intake')
            .select('quantity_ml, recorded_at')
            .eq('user_id', user.id)
            .gte('recorded_at', startOfDay(startDate).toISOString())
            .order('recorded_at', { ascending: true });

        if (error) {
            return { data: [], error };
        }

        // Group by day
        const byDay = new Map<string, number>();
        data.forEach((entry) => {
            const dateKey = new Date(entry.recorded_at).toDateString();
            byDay.set(dateKey, (byDay.get(dateKey) || 0) + entry.quantity_ml);
        });

        const result = Array.from(byDay.entries()).map(([dateStr, totalMl]) => ({
            date: new Date(dateStr),
            totalMl,
        }));

        return { data: result, error: null };
    },

    /**
     * Undo last water intake entry for today
     */
    async undoLastEntry(): Promise<{ error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { error: new Error('No authenticated user') };
        }

        const today = new Date();
        const { data } = await supabase
            .from('water_intake')
            .select('id')
            .eq('user_id', user.id)
            .gte('recorded_at', startOfDay(today).toISOString())
            .order('recorded_at', { ascending: false })
            .limit(1)
            .single();

        if (!data) {
            return { error: new Error('No entries to undo') };
        }

        const { error } = await supabase
            .from('water_intake')
            .delete()
            .eq('id', data.id);

        return { error };
    },
};
