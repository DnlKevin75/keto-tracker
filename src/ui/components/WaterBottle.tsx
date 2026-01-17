// Interactive water bottle animation component
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withSequence,
    withTiming,
    Easing,
    interpolate,
    runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../theme';
import { colors, borderRadius, fontSize, fontWeight, spacing } from '../theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface WaterBottleProps {
    currentMl: number;
    goalMl: number;
    bottleSizeMl: 500 | 1000;
    onAddWater: (ml: number) => void;
    onUndo?: () => void;
}

export function WaterBottle({
    currentMl,
    goalMl,
    bottleSizeMl,
    onAddWater,
    onUndo,
}: WaterBottleProps) {
    const { theme, isDark } = useTheme();
    const fillPercentage = Math.min(currentMl / goalMl, 1);
    const scale = useSharedValue(1);
    const splash = useSharedValue(0);
    const fillHeight = useSharedValue(fillPercentage);

    React.useEffect(() => {
        fillHeight.value = withTiming(fillPercentage, {
            duration: 600,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        });
    }, [fillPercentage]);

    const handlePress = () => {
        // Bounce animation
        scale.value = withSequence(
            withSpring(0.95, { damping: 10 }),
            withSpring(1.05, { damping: 8 }),
            withSpring(1, { damping: 12 })
        );

        // Splash animation
        splash.value = withSequence(
            withTiming(1, { duration: 300 }),
            withTiming(0, { duration: 300 })
        );

        onAddWater(bottleSizeMl);
    };

    const bottleStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const waterStyle = useAnimatedStyle(() => ({
        height: `${fillHeight.value * 100}%`,
    }));

    const splashStyle = useAnimatedStyle(() => ({
        opacity: splash.value,
        transform: [
            { scale: interpolate(splash.value, [0, 1], [0.5, 1.2]) },
            { translateY: interpolate(splash.value, [0, 1], [0, -20]) },
        ],
    }));

    const bottleColor = isDark ? colors.secondary[700] : colors.gray[100];
    const waterColor = colors.info;

    return (
        <View style={styles.container}>
            {/* Main bottle tap area */}
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.9}
                style={styles.bottleWrapper}
            >
                <Animated.View style={[styles.bottle, bottleStyle, { backgroundColor: bottleColor }]}>
                    {/* Bottle neck */}
                    <View style={[styles.neck, { backgroundColor: bottleColor }]} />

                    {/* Water fill */}
                    <View style={styles.waterContainer}>
                        <Animated.View
                            style={[
                                styles.water,
                                { backgroundColor: waterColor },
                                waterStyle,
                            ]}
                        />
                    </View>

                    {/* Splash effect */}
                    <Animated.View style={[styles.splash, splashStyle]}>
                        <View style={[styles.splashDrop, { backgroundColor: waterColor }]} />
                    </Animated.View>

                    {/* Bottle size indicator */}
                    <View style={styles.sizeIndicator}>
                        <Text style={[styles.sizeText, { color: theme.colors.textSecondary }]}>
                            +{bottleSizeMl / 1000}L
                        </Text>
                    </View>
                </Animated.View>
            </TouchableOpacity>

            {/* Stats */}
            <View style={styles.stats}>
                <Text style={[styles.currentAmount, { color: theme.colors.text }]}>
                    {(currentMl / 1000).toFixed(1)}L
                </Text>
                <Text style={[styles.goalText, { color: theme.colors.textSecondary }]}>
                    / {(goalMl / 1000).toFixed(1)}L objectif
                </Text>
            </View>

            {/* Progress bar */}
            <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}>
                <Animated.View
                    style={[
                        styles.progressFill,
                        {
                            backgroundColor: waterColor,
                            width: `${fillPercentage * 100}%`,
                        },
                    ]}
                />
            </View>

            {/* Undo button */}
            {onUndo && currentMl > 0 && (
                <TouchableOpacity onPress={onUndo} style={styles.undoButton}>
                    <Text style={[styles.undoText, { color: colors.error }]}>
                        Annuler dernière entrée
                    </Text>
                </TouchableOpacity>
            )}

            {/* Tap hint */}
            <Text style={[styles.hint, { color: theme.colors.textSecondary }]}>
                Appuyez sur la bouteille pour ajouter de l'eau
            </Text>
        </View>
    );
}

const BOTTLE_WIDTH = SCREEN_WIDTH * 0.35;
const BOTTLE_HEIGHT = BOTTLE_WIDTH * 1.8;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
    },
    bottleWrapper: {
        marginBottom: spacing.xl,
    },
    bottle: {
        width: BOTTLE_WIDTH,
        height: BOTTLE_HEIGHT,
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        position: 'relative',
        alignItems: 'center',
    },
    neck: {
        width: BOTTLE_WIDTH * 0.4,
        height: BOTTLE_HEIGHT * 0.08,
        borderTopLeftRadius: borderRadius.md,
        borderTopRightRadius: borderRadius.md,
        position: 'absolute',
        top: -BOTTLE_HEIGHT * 0.06,
    },
    waterContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '100%',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        borderRadius: borderRadius.xl,
    },
    water: {
        width: '100%',
        borderBottomLeftRadius: borderRadius.xl,
        borderBottomRightRadius: borderRadius.xl,
    },
    splash: {
        position: 'absolute',
        top: '30%',
        alignItems: 'center',
    },
    splashDrop: {
        width: 20,
        height: 20,
        borderRadius: 10,
    },
    sizeIndicator: {
        position: 'absolute',
        bottom: spacing.md,
        alignItems: 'center',
    },
    sizeText: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
    },
    stats: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: spacing.md,
    },
    currentAmount: {
        fontSize: fontSize.xxxl,
        fontWeight: fontWeight.bold,
    },
    goalText: {
        fontSize: fontSize.md,
        marginLeft: spacing.xs,
    },
    progressBar: {
        width: '80%',
        height: 8,
        borderRadius: borderRadius.full,
        overflow: 'hidden',
        marginBottom: spacing.lg,
    },
    progressFill: {
        height: '100%',
        borderRadius: borderRadius.full,
    },
    undoButton: {
        padding: spacing.sm,
        marginBottom: spacing.sm,
    },
    undoText: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.medium,
    },
    hint: {
        fontSize: fontSize.sm,
        textAlign: 'center',
    },
});
