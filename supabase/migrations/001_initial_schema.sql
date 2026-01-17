-- ============================================
-- KETO TRACKER - SUPABASE DATABASE SCHEMA
-- ============================================
-- Version: 1.0.0
-- Conformité: RGPD, App Store Guidelines
-- ============================================

-- Extension pour génération UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: profiles (extension de auth.users)
-- ============================================
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    first_name TEXT,
    last_name TEXT,
    birth_date DATE,
    initial_weight_kg NUMERIC(5, 2),
    bottle_size_ml INTEGER DEFAULT 500 CHECK (bottle_size_ml IN (500, 1000)),
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trigger pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- TABLE: weights (suivi du poids)
-- ============================================
CREATE TABLE public.weights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    weight_kg NUMERIC(5, 2) NOT NULL CHECK (weight_kg > 0 AND weight_kg < 500),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_weights_user_id ON public.weights(user_id);
CREATE INDEX idx_weights_recorded_at ON public.weights(user_id, recorded_at DESC);

-- ============================================
-- TABLE: water_intake (suivi hydratation)
-- ============================================
CREATE TABLE public.water_intake (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    quantity_ml INTEGER NOT NULL CHECK (quantity_ml > 0),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_water_intake_user_id ON public.water_intake(user_id);
CREATE INDEX idx_water_intake_recorded_at ON public.water_intake(user_id, recorded_at DESC);

-- ============================================
-- TABLE: keto_sessions (périodes de cétose)
-- ============================================
CREATE TABLE public.keto_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_keto_sessions_user_id ON public.keto_sessions(user_id);
CREATE UNIQUE INDEX idx_keto_sessions_active ON public.keto_sessions(user_id) WHERE is_active = TRUE;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.water_intake ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.keto_sessions ENABLE ROW LEVEL SECURITY;

-- PROFILES: L'utilisateur peut voir et modifier son propre profil
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
    ON public.profiles FOR DELETE
    USING (auth.uid() = id);

-- WEIGHTS: CRUD complet sur ses propres données
CREATE POLICY "Users can view own weights"
    ON public.weights FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own weights"
    ON public.weights FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own weights"
    ON public.weights FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own weights"
    ON public.weights FOR DELETE
    USING (auth.uid() = user_id);

-- WATER_INTAKE: CRUD complet sur ses propres données
CREATE POLICY "Users can view own water intake"
    ON public.water_intake FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own water intake"
    ON public.water_intake FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own water intake"
    ON public.water_intake FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own water intake"
    ON public.water_intake FOR DELETE
    USING (auth.uid() = user_id);

-- KETO_SESSIONS: CRUD complet sur ses propres sessions
CREATE POLICY "Users can view own keto sessions"
    ON public.keto_sessions FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own keto sessions"
    ON public.keto_sessions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own keto sessions"
    ON public.keto_sessions FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own keto sessions"
    ON public.keto_sessions FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- FONCTION: Créer profil après inscription
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id)
    VALUES (NEW.id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- FONCTION: Calcul tendance poids (3j, 7j)
-- ============================================
CREATE OR REPLACE FUNCTION public.get_weight_trends(p_user_id UUID)
RETURNS TABLE (
    avg_3_days NUMERIC,
    avg_7_days NUMERIC,
    latest_weight NUMERIC,
    weight_change_7d NUMERIC
) AS $$
DECLARE
    v_latest NUMERIC;
    v_oldest_7d NUMERIC;
BEGIN
    -- Moyenne 3 jours
    SELECT AVG(weight_kg) INTO avg_3_days
    FROM public.weights
    WHERE user_id = p_user_id
    AND recorded_at >= NOW() - INTERVAL '3 days';
    
    -- Moyenne 7 jours
    SELECT AVG(weight_kg) INTO avg_7_days
    FROM public.weights
    WHERE user_id = p_user_id
    AND recorded_at >= NOW() - INTERVAL '7 days';
    
    -- Dernier poids
    SELECT weight_kg INTO latest_weight
    FROM public.weights
    WHERE user_id = p_user_id
    ORDER BY recorded_at DESC
    LIMIT 1;
    
    -- Changement sur 7 jours
    SELECT weight_kg INTO v_oldest_7d
    FROM public.weights
    WHERE user_id = p_user_id
    AND recorded_at >= NOW() - INTERVAL '7 days'
    ORDER BY recorded_at ASC
    LIMIT 1;
    
    IF latest_weight IS NOT NULL AND v_oldest_7d IS NOT NULL THEN
        weight_change_7d := latest_weight - v_oldest_7d;
    ELSE
        weight_change_7d := NULL;
    END IF;
    
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- FONCTION: Hydratation du jour
-- ============================================
CREATE OR REPLACE FUNCTION public.get_today_water_intake(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
    total_ml INTEGER;
BEGIN
    SELECT COALESCE(SUM(quantity_ml), 0) INTO total_ml
    FROM public.water_intake
    WHERE user_id = p_user_id
    AND DATE(recorded_at AT TIME ZONE 'UTC') = CURRENT_DATE;
    
    RETURN total_ml;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- FONCTION: Jours en cétose
-- ============================================
CREATE OR REPLACE FUNCTION public.get_keto_days(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
    v_started_at TIMESTAMP WITH TIME ZONE;
    v_days INTEGER;
BEGIN
    SELECT started_at INTO v_started_at
    FROM public.keto_sessions
    WHERE user_id = p_user_id AND is_active = TRUE
    LIMIT 1;
    
    IF v_started_at IS NULL THEN
        RETURN 0;
    END IF;
    
    v_days := EXTRACT(DAY FROM (NOW() - v_started_at))::INTEGER + 1;
    RETURN v_days;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
