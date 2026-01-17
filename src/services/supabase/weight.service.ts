// Weight tracking service
import { supabase } from './client';
import type { WeightEntry, WeightTrends } from '../../domain/entities';

export const weightService = {
    /**
     * Add a new weight entry
     */
    async addWeight(weightKg: number): Promise<{ data: WeightEntry | null; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: null, error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .from('weights')
            .insert({
                user_id: user.id,
                weight_kg: weightKg,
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
                weightKg: data.weight_kg,
                recordedAt: new Date(data.recorded_at),
                createdAt: new Date(data.created_at),
            },
            error: null,
        };
    },

    /**
     * Get weight history for the current user
     */
    async getWeightHistory(limit = 30): Promise<{ data: WeightEntry[]; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: [], error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .from('weights')
            .select('*')
            .eq('user_id', user.id)
            .order('recorded_at', { ascending: false })
            .limit(limit);

        if (error) {
            return { data: [], error };
        }

        return {
            data: data.map((entry) => ({
                id: entry.id,
                userId: entry.user_id,
                weightKg: entry.weight_kg,
                recordedAt: new Date(entry.recorded_at),
                createdAt: new Date(entry.created_at),
            })),
            error: null,
        };
    },

    /**
     * Get weight trends (3-day and 7-day averages)
     */
    async getWeightTrends(): Promise<{ data: WeightTrends | null; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: null, error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .rpc('get_weight_trends', { p_user_id: user.id });

        if (error) {
            return { data: null, error };
        }

        const result = data?.[0];
        return {
            data: result ? {
                avg3Days: result.avg_3_days,
                avg7Days: result.avg_7_days,
                latestWeight: result.latest_weight,
                weightChange7d: result.weight_change_7d,
            } : null,
            error: null,
        };
    },

    /**
     * Delete a weight entry
     */
    async deleteWeight(id: string): Promise<{ error: Error | null }> {
        const { error } = await supabase
            .from('weights')
            .delete()
            .eq('id', id);

        return { error };
    },
};
