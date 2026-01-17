// Onboarding Step 3: Health Disclaimer (App Store required)
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Button, Card } from '../../src/ui/components';
import { HEALTH_DISCLAIMER } from '../../src/domain/ketoData';
import { useAuthStore } from '../../src/stores';
import { colors, fontSize, fontWeight, spacing, borderRadius } from '../../src/ui/theme/tokens';

export default function OnboardingDisclaimer() {
    const router = useRouter();
    const { theme } = useTheme();
    const { updateProfile } = useAuthStore();
    const [accepted, setAccepted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleComplete = async () => {
        if (!accepted) return;

        setIsLoading(true);
        const success = await updateProfile({ onboardingCompleted: true });
        setIsLoading(false);

        if (success) {
            router.replace('/(tabs)');
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={styles.emoji}>⚠️</Text>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Avertissement santé
                    </Text>
                    <View style={styles.progressDots}>
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                        <View style={[styles.dot, styles.dotActive]} />
                    </View>
                </Animated.View>

                {/* Disclaimer content */}
                <Card animated animationDelay={200} style={[styles.card, styles.disclaimerCard]}>
                    <Text style={[styles.disclaimerText, { color: theme.colors.text }]}>
                        {HEALTH_DISCLAIMER}
                    </Text>
                </Card>

                {/* Accept checkbox */}
                <Animated.View entering={FadeInDown.delay(300)}>
                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setAccepted(!accepted)}
                        activeOpacity={0.7}
                    >
                        <View
                            style={[
                                styles.checkbox,
                                { borderColor: accepted ? colors.primary[500] : theme.colors.border },
                                accepted && { backgroundColor: colors.primary[500] },
                            ]}
                        >
                            {accepted && <Text style={styles.checkmark}>✓</Text>}
                        </View>
                        <Text style={[styles.checkboxLabel, { color: theme.colors.text }]}>
                            J'ai lu et compris cet avertissement. Je comprends que cette application ne remplace pas un avis médical.
                        </Text>
                    </TouchableOpacity>
                </Animated.View>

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
                        title="Commencer"
                        onPress={handleComplete}
                        disabled={!accepted}
                        loading={isLoading}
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
    card: {
        marginBottom: spacing.lg,
    },
    disclaimerCard: {
        backgroundColor: colors.warning + '15',
        borderWidth: 1,
        borderColor: colors.warning,
    },
    disclaimerText: {
        fontSize: fontSize.sm,
        lineHeight: 22,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: spacing.md,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: borderRadius.sm,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
        marginTop: 2,
    },
    checkmark: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: fontWeight.bold,
    },
    checkboxLabel: {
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
