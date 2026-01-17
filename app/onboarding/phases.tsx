// Onboarding Step 2: Keto Phases
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Button, Card } from '../../src/ui/components';
import { KETO_EDUCATION } from '../../src/domain/ketoData';
import { colors, fontSize, fontWeight, spacing, borderRadius } from '../../src/ui/theme/tokens';

const PHASES = [
    { days: '1-3', title: 'Transition', icon: '🔄', color: colors.warning },
    { days: '4-7', title: 'Keto Flu', icon: '😴', color: colors.error },
    { days: '7-14', title: 'Amélioration', icon: '📈', color: colors.info },
    { days: '14-30', title: 'Adaptation', icon: '⚡', color: colors.success },
];

export default function OnboardingPhases() {
    const router = useRouter();
    const { theme } = useTheme();
    const { phases } = KETO_EDUCATION;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={styles.emoji}>📅</Text>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Les phases d'adaptation
                    </Text>
                    <View style={styles.progressDots}>
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                        <View style={[styles.dot, styles.dotActive]} />
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                    </View>
                </Animated.View>

                {/* Timeline */}
                <View style={styles.timeline}>
                    {PHASES.map((phase, index) => (
                        <Animated.View
                            key={phase.days}
                            entering={FadeInDown.delay(200 + index * 100)}
                            style={styles.phaseItem}
                        >
                            <View style={[styles.phaseIcon, { backgroundColor: phase.color + '20' }]}>
                                <Text style={styles.phaseEmoji}>{phase.icon}</Text>
                            </View>
                            <View style={styles.phaseContent}>
                                <Text style={[styles.phaseDays, { color: phase.color }]}>
                                    Jours {phase.days}
                                </Text>
                                <Text style={[styles.phaseTitle, { color: theme.colors.text }]}>
                                    {phase.title}
                                </Text>
                            </View>
                            {index < PHASES.length - 1 && (
                                <View style={[styles.phaseLine, { backgroundColor: theme.colors.border }]} />
                            )}
                        </Animated.View>
                    ))}
                </View>

                {/* Explanation */}
                <Card animated animationDelay={600} style={styles.card}>
                    <Text style={[styles.cardContent, { color: theme.colors.textSecondary }]}>
                        {phases.content}
                    </Text>
                </Card>

                {/* Tip */}
                <Card animated animationDelay={700} style={[styles.card, styles.tipCard]}>
                    <Text style={styles.tipEmoji}>💡</Text>
                    <Text style={[styles.tipText, { color: theme.colors.text }]}>
                        L'application vous accompagnera jour après jour en vous expliquant ce qui se passe dans votre corps.
                    </Text>
                </Card>

                <View style={styles.spacer} />
            </ScrollView>

            {/* Bottom buttons */}
            <Animated.View
                entering={FadeInUp.delay(400)}
                style={[styles.bottomContainer, { backgroundColor: theme.colors.background }]}
            >
                <View style={styles.buttonRow}>
                    <Button
                        title="Retour"
                        variant="secondary"
                        onPress={() => router.back()}
                        style={styles.backButton}
                    />
                    <Button
                        title="Suivant"
                        onPress={() => router.push('/onboarding/disclaimer')}
                        style={styles.nextButton}
                    />
                </View>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: spacing.lg,
        paddingBottom: 120,
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
        paddingTop: spacing.lg,
    },
    emoji: {
        fontSize: 48,
        marginBottom: spacing.md,
    },
    title: {
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    progressDots: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    dotActive: {
        backgroundColor: colors.primary[500],
        width: 24,
    },
    timeline: {
        marginBottom: spacing.lg,
    },
    phaseItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.lg,
        position: 'relative',
    },
    phaseIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    phaseEmoji: {
        fontSize: 24,
    },
    phaseContent: {
        marginLeft: spacing.md,
    },
    phaseDays: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
    },
    phaseTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.medium,
    },
    phaseLine: {
        position: 'absolute',
        left: 23,
        top: 52,
        width: 2,
        height: spacing.lg,
    },
    card: {
        marginBottom: spacing.md,
    },
    cardContent: {
        fontSize: fontSize.md,
        lineHeight: 24,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: colors.primary[50],
    },
    tipEmoji: {
        fontSize: 24,
        marginRight: spacing.sm,
    },
    tipText: {
        flex: 1,
        fontSize: fontSize.sm,
        lineHeight: 20,
    },
    spacer: {
        height: spacing.xxl,
    },
    bottomContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    backButton: {
        flex: 1,
    },
    nextButton: {
        flex: 2,
    },
});
