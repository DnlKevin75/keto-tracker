// Primary Button component with Swile-like styling
import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../theme';
import { colors, borderRadius, fontSize, fontWeight, spacing } from '../theme/tokens';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export function Button({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    style,
    textStyle,
}: ButtonProps) {
    const { theme, isDark } = useTheme();
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(0.97);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const getBackgroundColor = () => {
        if (disabled) return colors.gray[300];
        switch (variant) {
            case 'primary':
                return colors.primary[500];
            case 'secondary':
                return isDark ? colors.secondary[700] : colors.gray[100];
            case 'ghost':
                return 'transparent';
            case 'danger':
                return colors.error;
            default:
                return colors.primary[500];
        }
    };

    const getTextColor = () => {
        if (disabled) return colors.gray[500];
        switch (variant) {
            case 'primary':
            case 'danger':
                return '#FFFFFF';
            case 'secondary':
                return isDark ? '#FFFFFF' : colors.text.primary;
            case 'ghost':
                return colors.primary[500];
            default:
                return '#FFFFFF';
        }
    };

    const getSizeStyles = (): ViewStyle => {
        switch (size) {
            case 'sm':
                return { paddingVertical: spacing.sm, paddingHorizontal: spacing.md };
            case 'lg':
                return { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl };
            default:
                return { paddingVertical: spacing.md, paddingHorizontal: spacing.lg };
        }
    };

    const getFontSize = () => {
        switch (size) {
            case 'sm':
                return fontSize.sm;
            case 'lg':
                return fontSize.lg;
            default:
                return fontSize.md;
        }
    };

    return (
        <AnimatedTouchable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={disabled || loading}
            activeOpacity={0.8}
            style={[
                styles.base,
                getSizeStyles(),
                { backgroundColor: getBackgroundColor() },
                fullWidth && styles.fullWidth,
                variant === 'ghost' && styles.ghost,
                animatedStyle,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} size="small" />
            ) : (
                <Text
                    style={[
                        styles.text,
                        { color: getTextColor(), fontSize: getFontSize() },
                        textStyle,
                    ]}
                >
                    {title}
                </Text>
            )}
        </AnimatedTouchable>
    );
}

const styles = StyleSheet.create({
    base: {
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    fullWidth: {
        width: '100%',
    },
    ghost: {
        borderWidth: 0,
    },
    text: {
        fontWeight: fontWeight.semibold,
        textAlign: 'center',
    },
});
