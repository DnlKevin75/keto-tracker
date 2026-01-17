// Reusable Card component with Swile-like styling
import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../theme';
import { borderRadius, shadows, spacing } from '../theme/tokens';

interface CardProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'default' | 'elevated' | 'outlined';
    animated?: boolean;
    animationDelay?: number;
}

export function Card({
    children,
    style,
    variant = 'elevated',
    animated = false,
    animationDelay = 0,
}: CardProps) {
    const { theme } = useTheme();

    const cardStyle = [
        styles.base,
        { backgroundColor: theme.colors.surface },
        variant === 'elevated' && shadows.md,
        variant === 'outlined' && { borderWidth: 1, borderColor: theme.colors.border },
        style,
    ];

    if (animated) {
        return (
            <Animated.View
                entering={FadeInDown.delay(animationDelay).springify()}
                style={cardStyle}
            >
                {children}
            </Animated.View>
        );
    }

    return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
    base: {
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
    },
});
