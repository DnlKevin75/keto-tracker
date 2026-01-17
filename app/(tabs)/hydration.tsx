// Hydration tracking screen
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Card, WaterBottle } from '../../src/ui/components';
import { useWaterStore, useAuthStore } from '../../src/stores';
import { colors, fontSize, fontWeight, spacing, borderRadius } from '../../src/ui/theme/tokens';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const WATER_GOAL_ML = 2500;

export default function HydrationScreen() {
    const { theme } = useTheme();
    const { user, updateProfile } = useAuthStore();
    const { todayTotal, history, fetchToday, fetchHistory, addWater, undoLast } = useWaterStore();
    const [selectedBottleSize, setSelectedBottleSize] = useState<500 | 1000>(user?.bottleSizeMl || 500);

    useEffect(() => {
        fetchToday();
        fetchHistory();
    }, []);

    const handleAddWater = async (ml: number) => { await addWater(ml); };
    const handleBottleSizeChange = async (size: 500 | 1000) => {
        setSelectedBottleSize(size);
        await updateProfile({ bottleSizeMl: size });
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>Hydratation</Text>
                    <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                        Restez bien hydraté en cétose
                    </Text>
                </Animated.View>

                <Card animated animationDelay={200} style={styles.bottleCard}>
                    <WaterBottle
                        currentMl={todayTotal}
                        goalMl={WATER_GOAL_ML}
                        bottleSizeMl={selectedBottleSize}
                        onAddWater={handleAddWater}
                        onUndo={undoLast}
                    />
                </Card>

                <Card animated animationDelay={300} style={styles.selectorCard}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Taille de bouteille</Text>
                    <View style={styles.sizeButtons}>
                        {[500, 1000].map((size) => (
                            <TouchableOpacity
                                key={size}
                                style={[styles.sizeButton, {
                                    backgroundColor: selectedBottleSize === size ? colors.primary[500] : theme.colors.surface,
                                    borderColor: theme.colors.border,
                                }]}
                                onPress={() => handleBottleSizeChange(size as 500 | 1000)}
                            >
                                <Text style={[styles.sizeButtonText,
                                { color: selectedBottleSize === size ? '#FFF' : theme.colors.text }]}>
                                    {size / 1000} L
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Card>

                {history.length > 0 && (
                    <Card animated animationDelay={400} style={styles.historyCard}>
                        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Cette semaine</Text>
                        {history.map((day, i) => (
                            <View key={i} style={styles.historyItem}>
                                <Text style={[styles.historyDay, { color: theme.colors.textSecondary }]}>
                                    {format(day.date, 'EEE', { locale: fr })}
                                </Text>
                                <View style={[styles.historyBar, { backgroundColor: theme.colors.border }]}>
                                    <View style={[styles.historyBarFill, {
                                        width: `${Math.min((day.totalMl / WATER_GOAL_ML) * 100, 100)}%`,
                                        backgroundColor: day.totalMl >= WATER_GOAL_ML ? colors.success : colors.info,
                                    }]} />
                                </View>
                                <Text style={[styles.historyValue, { color: theme.colors.text }]}>
                                    {(day.totalMl / 1000).toFixed(1)}L
                                </Text>
                            </View>
                        ))}
                    </Card>
                )}
                <View style={styles.bottomSpacer} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: spacing.lg },
    header: { marginBottom: spacing.lg },
    title: { fontSize: fontSize.xxl, fontWeight: fontWeight.bold, marginBottom: spacing.xs },
    subtitle: { fontSize: fontSize.md },
    bottleCard: { marginBottom: spacing.lg, paddingVertical: spacing.md },
    selectorCard: { marginBottom: spacing.lg },
    cardTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, marginBottom: spacing.md },
    sizeButtons: { flexDirection: 'row', gap: spacing.md },
    sizeButton: { flex: 1, paddingVertical: spacing.md, borderRadius: borderRadius.lg, borderWidth: 1, alignItems: 'center' },
    sizeButtonText: { fontSize: fontSize.md, fontWeight: fontWeight.semibold },
    historyCard: { marginBottom: spacing.lg },
    historyItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
    historyDay: { width: 40, fontSize: fontSize.sm, textTransform: 'capitalize' },
    historyBar: { flex: 1, height: 12, borderRadius: borderRadius.full, overflow: 'hidden' },
    historyBarFill: { height: '100%', borderRadius: borderRadius.full },
    historyValue: { width: 45, fontSize: fontSize.sm, fontWeight: fontWeight.medium, textAlign: 'right' },
    bottomSpacer: { height: spacing.xxl },
});
