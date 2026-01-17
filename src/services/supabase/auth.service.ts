// Authentication service for Supabase
import { supabase } from './client';
import type { User } from '../../domain/entities';

export interface AuthCredentials {
    email: string;
    password: string;
}

export interface RegisterData extends AuthCredentials {
    firstName?: string;
    lastName?: string;
}

export const authService = {
    /**
     * Sign up a new user with email and password
     */
    async signUp({ email, password, firstName, lastName }: RegisterData): Promise<{ user: User | null; error: Error | null }> {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            return { user: null, error };
        }

        // Update profile with additional info if provided
        if (data.user && (firstName || lastName)) {
            await supabase
                .from('profiles')
                .update({
                    first_name: firstName,
                    last_name: lastName,
                })
                .eq('id', data.user.id);
        }

        return { user: data.user ? await this.getCurrentUser() : null, error: null };
    },

    /**
     * Sign in with email and password
     */
    async signIn({ email, password }: AuthCredentials): Promise<{ user: User | null; error: Error | null }> {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            return { user: null, error };
        }

        return { user: data.user ? await this.getCurrentUser() : null, error: null };
    },

    /**
     * Sign out the current user
     */
    async signOut(): Promise<{ error: Error | null }> {
        const { error } = await supabase.auth.signOut();
        return { error };
    },

    /**
     * Get the current authenticated user with profile data
     */
    async getCurrentUser(): Promise<User | null> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return null;

        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

        if (!profile) return null;

        return {
            id: user.id,
            firstName: profile.first_name,
            lastName: profile.last_name,
            email: user.email || '',
            birthDate: profile.birth_date ? new Date(profile.birth_date) : null,
            initialWeightKg: profile.initial_weight_kg,
            bottleSizeMl: profile.bottle_size_ml || 500,
            onboardingCompleted: profile.onboarding_completed || false,
            createdAt: new Date(profile.created_at),
            updatedAt: new Date(profile.updated_at),
        };
    },

    /**
     * Delete the current user's account (RGPD compliance)
     */
    async deleteAccount(): Promise<{ error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { error: new Error('No authenticated user') };
        }

        // Note: This requires a Supabase Edge Function with service_role key
        // to actually delete the auth user. Here we just delete the profile
        // which will cascade delete all related data.
        const { error } = await supabase.rpc('delete_user_account');

        if (error) {
            return { error };
        }

        await this.signOut();
        return { error: null };
    },

    /**
     * Update user profile
     */
    async updateProfile(updates: Partial<{
        firstName: string;
        lastName: string;
        birthDate: Date;
        initialWeightKg: number;
        bottleSizeMl: 500 | 1000;
        onboardingCompleted: boolean;
    }>): Promise<{ error: Error | null }> {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { error: new Error('No authenticated user') };
        }

        const { error } = await supabase
            .from('profiles')
            .update({
                first_name: updates.firstName,
                last_name: updates.lastName,
                birth_date: updates.birthDate?.toISOString(),
                initial_weight_kg: updates.initialWeightKg,
                bottle_size_ml: updates.bottleSizeMl,
                onboarding_completed: updates.onboardingCompleted,
            })
            .eq('id', user.id);

        return { error };
    },

    /**
     * Listen to auth state changes
     */
    onAuthStateChange(callback: (user: User | null) => void) {
        return supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                const user = await this.getCurrentUser();
                callback(user);
            } else {
                callback(null);
            }
        });
    },
};
