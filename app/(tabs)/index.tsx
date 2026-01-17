// Dashboard - Main screen with keto day counter
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Card, Button, ProgressRing } from '../../src/ui/components';
import { useAuthStore, useKetoStore } from '../../src/stores';
import { getKetoDayInfo } from '../../src/domain/ketoData';
import { colors, fontSize, fontWeight, spacing } from '../../src/ui/theme/tokens';

export default function DashboardScreen() {
    const { theme } = useTheme();
    const { user } = useAuthStore();
    const { session, dayCount, isLoading, fetchSession, startSession, endSession } = useKetoStore();

    useEffect(() => {
        fetchSession();
    }, []);

    const dayInfo = getKetoDayInfo(dayCount);
    const progress = Math.min(dayCount / 30, 1); // Max at 30 days for ring

    const getEnergyLabel = (level: 'low' | 'medium' | 'high') => {
        const labels = { low: '😴 Faible', medium: '😐 Moyenne', high: '⚡ Élevée' };
        return labels[level];
    };

    const getHungerLabel = (level: 'low' | 'medium' | 'high') => {
        const labels = { low: '✅ Faible', medium: '😐 Moyenne', high: '🍽️ Élevée' };
        return labels[level];
    };

    const getClarityLabel = (level: 'low' | 'medium' | 'high') => {
        const labels = { low: '🌫️ Faible', medium: '😐 Moyenne', high: '🧠 Optimale' };
        return labels[level];
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={[styles.greeting, { color: theme.colors.textSecondary }]}>
                        Bonjour{user?.firstName ? `, ${user.firstName}` : ''} 👋
                    </Text>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Votre parcours keto
                    </Text>
                </Animated.View>

                {/* Day counter */}
                <Card animated animationDelay={200} style={styles.counterCard}>
                    <View style={styles.counterContent}>
                        <ProgressRing
                            progress={progress}
                            value={dayCount}
                            label={dayCount === 1 ? 'jour' : 'jours'}
                            size={180}
                            color={colors.primary[500]}
                        />
                    </View>

                    {session ? (
                        <View style={styles.sessionInfo}>
                            <Text style={[styles.dayTitle, { color: theme.colors.text }]}>
                                {dayInfo.title}
                            </Text>
                            <TouchableOpacity
                                onPress={endSession}
                                style={styles.resetButton}
                            >
                                <Text style={[styles.resetText, { color: colors.error }]}>
                                    Réinitialiser le compteur
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.startContainer}>
                            <Text style={[styles.noSessionText, { color: theme.colors.textSecondary }]}>
                                Prêt à commencer votre régime cétogène ?
                            </Text>
                            <Button
                                title="Démarrer le compteur"
                                onPress={startSession}
                                loading={isLoading}
                            />
                        </View>
                    )}
                </Card>

                {/* Day info card - only show if session active */}
                {session && dayCount > 0 && (
                    <>
                        {/* What's happening */}
                        <Card animated animationDelay={300} style={styles.infoCard}>
                            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                                📖 Ce qui se passe
                            </Text>
                            <Text style={[styles.cardText, { color: theme.colors.textSecondary }]}>
                                {dayInfo.bodyChanges}
                            </Text>
                        </Card>

                        {/* Status indicators */}
                        <Animated.View entering={FadeInDown.delay(400)} style={styles.statusGrid}>
                            <Card style={styles.statusCard}>
                                <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>
                                    Énergie
                                </Text>
                                <Text style={[styles.statusValue, { color: theme.colors.text }]}>
                                    {getEnergyLabel(dayInfo.energy)}
                                </Text>
                            </Card>
                            <Card style={styles.statusCard}>
                                <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>
                                    Faim
                                </Text>
                                <Text style={[styles.statusValue, { color: theme.colors.text }]}>
                                    {getHungerLabel(dayInfo.hunger)}
                                </Text>
                            </Card>
                            <Card style={styles.statusCard}>
                                <Text style={[styles.statusLabel, { color: theme.colors.textSecondary }]}>
                                    Clarté mentale
                                </Text>
                                <Text style={[styles.statusValue, { color: theme.colors.text }]}>
                                    {getClarityLabel(dayInfo.mentalClarity)}
                                </Text>
                            </Card>
                        </Animated.View>

                        {/* Symptoms */}
                        {dayInfo.symptoms.length > 0 && (
                            <Card animated animationDelay={500} style={styles.infoCard}>
                                <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                                    ⚠️ Symptômes possibles
                                </Text>
                                {dayInfo.symptoms.map((symptom, index) => (
                                    <Text
                                        key={index}
                                        style={[styles.listItem, { color: theme.colors.textSecondary }]}
                                    >
                                        • {symptom}
                                    </Text>
                                ))}
                            </Card>
                        )}

                        {/* Tips */}
                        <Card animated animationDelay={600} style={[styles.infoCard, styles.tipsCard]}>
                            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                                💡 Conseils du jour
                            </Text>
                            {dayInfo.tips.map((tip, index) => (
                                <Text
                                    key={index}
                                    style={[styles.listItem, { color: theme.colors.textSecondary }]}
                                >
                                    • {tip}
                                </Text>
                            ))}
                        </Card>
                    </>
                )}

                <View style={styles.bottomSpacer} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: spacing.lg,
    },
    header: {
        marginBottom: spacing.lg,
    },
    greeting: {
        fontSize: fontSize.md,
        marginBottom: spacing.xs,
    },
    title: {
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
    },
    counterCard: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
        marginBottom: spacing.lg,
    },
    counterContent: {
        marginBottom: spacing.lg,
    },
    sessionInfo: {
        alignItems: 'center',
    },
    dayTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    resetButton: {
        padding: spacing.sm,
    },
    resetText: {
        fontSize: fontSize.sm,
    },
    startContainer: {
        alignItems: 'center',
        gap: spacing.md,
    },
    noSessionText: {
        fontSize: fontSize.md,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    infoCard: {
        marginBottom: spacing.md,
    },
    tipsCard: {
        backgroundColor: colors.primary[50],
    },
    cardTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        marginBottom: spacing.sm,
    },
    cardText: {
        fontSize: fontSize.md,
        lineHeight: 24,
    },
    listItem: {
        fontSize: fontSize.md,
        lineHeight: 24,
        marginLeft: spacing.xs,
    },
    statusGrid: {
        flexDirection: 'row',
        gap: spacing.sm,
        marginBottom: spacing.md,
    },
    statusCard: {
        flex: 1,
        padding: spacing.md,
        alignItems: 'center',
    },
    statusLabel: {
        fontSize: fontSize.xs,
        marginBottom: spacing.xs,
    },
    statusValue: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.medium,
        textAlign: 'center',
    },
    bottomSpacer: {
        height: spacing.xxl,
    },
});
