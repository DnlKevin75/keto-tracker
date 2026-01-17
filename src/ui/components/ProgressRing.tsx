// Animated circular progress ring for keto day counter
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedProps,
    useDerivedValue,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../theme';
import { colors, fontSize, fontWeight } from '../theme/tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ProgressRingProps {
    progress: number; // 0 to 1
    size?: number;
    strokeWidth?: number;
    value: number | string;
    label?: string;
    color?: string;
}

export function ProgressRing({
    progress,
    size = 200,
    strokeWidth = 12,
    value,
    label,
    color = colors.primary[500],
}: ProgressRingProps) {
    const { theme } = useTheme();

    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    const animatedProgress = useDerivedValue(() => {
        return withTiming(progress, {
            duration: 1000,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        });
    }, [progress]);

    const animatedProps = useAnimatedProps(() => {
        const strokeDashoffset = circumference * (1 - animatedProgress.value);
        return {
            strokeDashoffset,
        };
    });

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size}>
                {/* Background circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={theme.colors.border}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                />
                {/* Progress circle */}
                <AnimatedCircle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    animatedProps={animatedProps}
                    strokeLinecap="round"
                    rotation={-90}
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            <View style={styles.textContainer}>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                    {value}
                </Text>
                {label && (
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
                        {label}
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
    },
    value: {
        fontSize: fontSize.display,
        fontWeight: fontWeight.bold,
    },
    label: {
        fontSize: fontSize.md,
        marginTop: 4,
    },
});
