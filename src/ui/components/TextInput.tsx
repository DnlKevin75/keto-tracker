// Text Input component with validation and styling
import React, { useState } from 'react';
import {
    View,
    TextInput as RNTextInput,
    Text,
    StyleSheet,
    TextInputProps as RNTextInputProps,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../theme';
import { colors, borderRadius, fontSize, spacing } from '../theme/tokens';

interface TextInputProps extends RNTextInputProps {
    label?: string;
    error?: string;
    hint?: string;
}

export function TextInput({
    label,
    error,
    hint,
    style,
    ...props
}: TextInputProps) {
    const { theme, isDark } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const borderColor = useSharedValue(theme.colors.border);

    const animatedStyle = useAnimatedStyle(() => ({
        borderColor: borderColor.value,
    }));

    const handleFocus = () => {
        setIsFocused(true);
        borderColor.value = withTiming(colors.primary[500]);
    };

    const handleBlur = () => {
        setIsFocused(false);
        borderColor.value = withTiming(error ? colors.error : theme.colors.border);
    };

    React.useEffect(() => {
        if (error) {
            borderColor.value = withTiming(colors.error);
        } else if (!isFocused) {
            borderColor.value = withTiming(theme.colors.border);
        }
    }, [error, isFocused, theme.colors.border]);

    return (
        <View style={styles.container}>
            {label && (
                <Text style={[styles.label, { color: theme.colors.text }]}>
                    {label}
                </Text>
            )}
            <Animated.View style={[styles.inputContainer, animatedStyle]}>
                <RNTextInput
                    style={[
                        styles.input,
                        {
                            color: theme.colors.text,
                            backgroundColor: theme.colors.surface,
                        },
                        style,
                    ]}
                    placeholderTextColor={colors.gray[400]}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...props}
                />
            </Animated.View>
            {error && <Text style={styles.error}>{error}</Text>}
            {hint && !error && (
                <Text style={[styles.hint, { color: theme.colors.textSecondary }]}>
                    {hint}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    label: {
        fontSize: fontSize.sm,
        fontWeight: '500',
        marginBottom: spacing.xs,
    },
    inputContainer: {
        borderWidth: 1.5,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
    },
    input: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
        fontSize: fontSize.md,
    },
    error: {
        color: colors.error,
        fontSize: fontSize.sm,
        marginTop: spacing.xs,
    },
    hint: {
        fontSize: fontSize.xs,
        marginTop: spacing.xs,
    },
});
