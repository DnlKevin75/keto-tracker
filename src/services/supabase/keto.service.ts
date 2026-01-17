// Keto session tracking service
import { supabase } from './client';
import type { KetoSession } from '../../domain/entities';
import { differenceInDays } from 'date-fns';

export const ketoService = {
    /**
     * Start a new keto session
     */
    async startSession(): Promise<{ data: KetoSession | null; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: null, error: new Error('No authenticated user') };
        }

        // End any existing active session first
        await this.endCurrentSession();

        const { data, error } = await supabase
            .from('keto_sessions')
            .insert({
                user_id: user.id,
                started_at: new Date().toISOString(),
                is_active: true,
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
                startedAt: new Date(data.started_at),
                endedAt: null,
                isActive: data.is_active,
                createdAt: new Date(data.created_at),
            },
            error: null,
        };
    },

    /**
     * End the current active session
     */
    async endCurrentSession(): Promise<{ error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { error: new Error('No authenticated user') };
        }

        const { error } = await supabase
            .from('keto_sessions')
            .update({
                is_active: false,
                ended_at: new Date().toISOString(),
            })
            .eq('user_id', user.id)
            .eq('is_active', true);

        return { error };
    },

    /**
     * Get the current active session
     */
    async getCurrentSession(): Promise<{ data: KetoSession | null; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: null, error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .from('keto_sessions')
            .select('*')
            .eq('user_id', user.id)
            .eq('is_active', true)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
            return { data: null, error };
        }

        if (!data) {
            return { data: null, error: null };
        }

        return {
            data: {
                id: data.id,
                userId: data.user_id,
                startedAt: new Date(data.started_at),
                endedAt: data.ended_at ? new Date(data.ended_at) : null,
                isActive: data.is_active,
                createdAt: new Date(data.created_at),
            },
            error: null,
        };
    },

    /**
     * Get the number of days in the current keto session
     */
    async getCurrentDayCount(): Promise<{ days: number; session: KetoSession | null; error: Error | null }> {
        const { data: session, error } = await this.getCurrentSession();

        if (error) {
            return { days: 0, session: null, error };
        }

        if (!session) {
            return { days: 0, session: null, error: null };
        }

        const days = differenceInDays(new Date(), session.startedAt) + 1;
        return { days, session, error: null };
    },

    /**
     * Get session history
     */
    async getSessionHistory(limit = 10): Promise<{ data: KetoSession[]; error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { data: [], error: new Error('No authenticated user') };
        }

        const { data, error } = await supabase
            .from('keto_sessions')
            .select('*')
            .eq('user_id', user.id)
            .order('started_at', { ascending: false })
            .limit(limit);

        if (error) {
            return { data: [], error };
        }

        return {
            data: data.map((session) => ({
                id: session.id,
                userId: session.user_id,
                startedAt: new Date(session.started_at),
                endedAt: session.ended_at ? new Date(session.ended_at) : null,
                isActive: session.is_active,
                createdAt: new Date(session.created_at),
            })),
            error: null,
        };
    },
};
