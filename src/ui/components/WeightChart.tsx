// Simple weight chart component (pure React Native)
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { colors, fontSize, fontWeight, spacing } from '../theme/tokens';
import type { WeightEntry, WeightTrends } from '../../domain/entities';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface WeightChartProps {
    data: WeightEntry[];
    trends: WeightTrends | null;
}

export function WeightChart({ data, trends }: WeightChartProps) {
    const { theme } = useTheme();

    if (data.length === 0) {
        return (
            <View style={[styles.emptyContainer, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                    Aucune donnée de poids
                </Text>
                <Text style={[styles.emptyHint, { color: theme.colors.textSecondary }]}>
                    Ajoutez votre premier poids pour voir le graphique
                </Text>
            </View>
        );
    }

    // Get last 7 entries for simple visualization
    const recentData = [...data].slice(0, 7).reverse();
    const weights = recentData.map((d: WeightEntry) => d.weightKg);
    const minWeight = Math.min(...weights) - 0.5;
    const maxWeight = Math.max(...weights) + 0.5;
    const range = maxWeight - minWeight || 1;

    return (
        <View style={styles.container}>
            {/* Trends summary */}
            {trends && (
                <View style={styles.trendsContainer}>
                    <View style={styles.trendItem}>
                        <Text style={[styles.trendValue, { color: theme.colors.text }]}>
                            {trends.latestWeight?.toFixed(1) ?? '-'} kg
                        </Text>
                        <Text style={[styles.trendLabel, { color: theme.colors.textSecondary }]}>
                            Actuel
                        </Text>
                    </View>
                    <View style={styles.trendItem}>
                        <Text style={[styles.trendValue, { color: theme.colors.text }]}>
                            {trends.avg3Days?.toFixed(1) ?? '-'} kg
                        </Text>
                        <Text style={[styles.trendLabel, { color: theme.colors.textSecondary }]}>
                            Moy. 3j
                        </Text>
                    </View>
                    <View style={styles.trendItem}>
                        <Text style={[styles.trendValue, { color: theme.colors.text }]}>
                            {trends.avg7Days?.toFixed(1) ?? '-'} kg
                        </Text>
                        <Text style={[styles.trendLabel, { color: theme.colors.textSecondary }]}>
                            Moy. 7j
                        </Text>
                    </View>
                    {trends.weightChange7d !== null && (
                        <View style={styles.trendItem}>
                            <Text style={[styles.trendValue, {
                                color: trends.weightChange7d < 0 ? colors.success
                                    : trends.weightChange7d > 0 ? colors.warning
                                        : theme.colors.text,
                            }]}>
                                {trends.weightChange7d > 0 ? '+' : ''}{trends.weightChange7d.toFixed(1)} kg
                            </Text>
                            <Text style={[styles.trendLabel, { color: theme.colors.textSecondary }]}>
                                7 jours
                            </Text>
                        </View>
                    )}
                </View>
            )}

            {/* Simple bar chart */}
            <View style={styles.chartContainer}>
                <View style={styles.barsContainer}>
                    {recentData.map((entry: WeightEntry) => {
                        const height = ((entry.weightKg - minWeight) / range) * 100;
                        return (
                            <View key={entry.id} style={styles.barWrapper}>
                                <View style={[styles.bar, {
                                    height: `${Math.max(height, 5)}%`,
                                    backgroundColor: colors.primary[500],
                                }]} />
                                <Text style={[styles.barLabel, { color: theme.colors.textSecondary }]}>
                                    {format(entry.recordedAt, 'd/M', { locale: fr })}
                                </Text>
                            </View>
                        );
                    })}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginVertical: spacing.md },
    trendsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.lg, paddingHorizontal: spacing.sm },
    trendItem: { alignItems: 'center' },
    trendValue: { fontSize: fontSize.lg, fontWeight: fontWeight.bold },
    trendLabel: { fontSize: fontSize.xs, marginTop: 2 },
    chartContainer: { height: 150, paddingHorizontal: spacing.sm },
    barsContainer: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around' },
    barWrapper: { flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end', marginHorizontal: 4 },
    bar: { width: '80%', borderRadius: 4, minHeight: 8 },
    barLabel: { fontSize: 10, marginTop: 4 },
    emptyContainer: { padding: spacing.xl, borderRadius: 16, alignItems: 'center', justifyContent: 'center', minHeight: 200 },
    emptyText: { fontSize: fontSize.lg, fontWeight: fontWeight.medium, marginBottom: spacing.xs },
    emptyHint: { fontSize: fontSize.sm, textAlign: 'center' },
});
