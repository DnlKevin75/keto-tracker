// Swile-inspired design tokens
// Modern, warm, and accessible color palette

export const colors = {
    // Primary - Warm orange (Swile signature)
    primary: {
        50: '#FFF4ED',
        100: '#FFE6D5',
        200: '#FFCAAB',
        300: '#FFA875',
        400: '#FF7F3E',
        500: '#FF6B35', // Main primary
        600: '#ED4F0F',
        700: '#C53A0A',
        800: '#9C3010',
        900: '#7E2A11',
    },

    // Secondary - Deep blue/night
    secondary: {
        50: '#F0F1F8',
        100: '#E0E2F0',
        200: '#C7CCE3',
        300: '#A3ABCE',
        400: '#7A84B5',
        500: '#5D679E',
        600: '#4B5283',
        700: '#3F446B',
        800: '#373B59',
        900: '#1A1A2E', // Main secondary (dark mode bg)
    },

    // Accent - Success green
    accent: {
        50: '#ECFDF5',
        100: '#D1FAE5',
        200: '#A7F3D0',
        300: '#6EE7B7',
        400: '#34D399',
        500: '#00D9A5', // Main accent
        600: '#059669',
        700: '#047857',
        800: '#065F46',
        900: '#064E3B',
    },

    // Neutral grays
    gray: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
    },

    // Semantic colors
    success: '#00D9A5',
    warning: '#FBBF24',
    error: '#EF4444',
    info: '#3B82F6',

    // Background colors
    background: {
        light: '#F8F9FA',
        dark: '#0F0F1A',
    },

    // Text colors
    text: {
        primary: '#1A1A2E',
        secondary: '#6B7280',
        muted: '#9CA3AF',
        inverse: '#FFFFFF',
    },
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const borderRadius = {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
};

export const fontSize = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 40,
};

export const fontWeight = {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
};

export const shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
};

// Theme object for light/dark mode
export const lightTheme = {
    colors: {
        ...colors,
        background: colors.background.light,
        surface: '#FFFFFF',
        text: colors.text.primary,
        textSecondary: colors.text.secondary,
        border: colors.gray[200],
    },
};

export const darkTheme = {
    colors: {
        ...colors,
        background: colors.background.dark,
        surface: colors.secondary[800],
        text: colors.text.inverse,
        textSecondary: colors.gray[400],
        border: colors.secondary[700],
    },
};

export type Theme = typeof lightTheme;
