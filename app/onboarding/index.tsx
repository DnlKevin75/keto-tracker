// Onboarding Step 1: What is Keto
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Button, Card } from '../../src/ui/components';
import { KETO_EDUCATION } from '../../src/domain/ketoData';
import { colors, fontSize, fontWeight, spacing } from '../../src/ui/theme/tokens';

export default function OnboardingIntro() {
    const router = useRouter();
    const { theme } = useTheme();
    const { whatIsKeto, benefits } = KETO_EDUCATION;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={styles.emoji}>🥑</Text>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Bienvenue dans{'\n'}Keto Tracker
                    </Text>
                    <View style={styles.progressDots}>
                        <View style={[styles.dot, styles.dotActive]} />
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                        <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                    </View>
                </Animated.View>

                {/* What is Keto */}
                <Card animated animationDelay={200} style={styles.card}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                        {whatIsKeto.title}
                    </Text>
                    <Text style={[styles.cardContent, { color: theme.colors.textSecondary }]}>
                        {whatIsKeto.content}
                    </Text>
                </Card>

                {/* Benefits */}
                <Card animated animationDelay={300} style={styles.card}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                        {benefits.title}
                    </Text>
                    <Text style={[styles.cardContent, { color: theme.colors.textSecondary }]}>
                        {benefits.content}
                    </Text>
                </Card>

                {/* Spacer */}
                <View style={styles.spacer} />
            </ScrollView>

            {/* Bottom button */}
            <Animated.View
                entering={FadeInUp.delay(400)}
                style={[styles.bottomContainer, { backgroundColor: theme.colors.background }]}
            >
                <Button
                    title="Suivant"
                    onPress={() => router.push('/onboarding/phases')}
                    fullWidth
                />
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
        paddingTop: spacing.xl,
    },
    emoji: {
        fontSize: 64,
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
        marginBottom: spacing.md,
    },
    cardTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        marginBottom: spacing.sm,
    },
    cardContent: {
        fontSize: fontSize.md,
        lineHeight: 24,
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
});
