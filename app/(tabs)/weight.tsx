// Weight tracking screen
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Card, Button, TextInput, WeightChart } from '../../src/ui/components';
import { useWeightStore } from '../../src/stores';
import { colors, fontSize, fontWeight, spacing, borderRadius } from '../../src/ui/theme/tokens';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function WeightScreen() {
    const { theme } = useTheme();
    const { weights, trends, isLoading, fetchWeights, fetchTrends, addWeight, deleteWeight } = useWeightStore();

    const [newWeight, setNewWeight] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchWeights();
        fetchTrends();
    }, []);

    const handleAddWeight = async () => {
        setError('');

        const weight = parseFloat(newWeight.replace(',', '.'));

        if (isNaN(weight)) {
            setError('Veuillez entrer un poids valide');
            return;
        }

        if (weight < 20 || weight > 300) {
            setError('Le poids doit être entre 20 et 300 kg');
            return;
        }

        setIsSubmitting(true);
        const success = await addWeight(weight);
        setIsSubmitting(false);

        if (success) {
            setNewWeight('');
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header */}
                    <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            Suivi du poids
                        </Text>
                        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                            Suivez votre progression
                        </Text>
                    </Animated.View>

                    {/* Quick add weight */}
                    <Card animated animationDelay={200} style={styles.addCard}>
                        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                            Ajouter votre poids
                        </Text>
                        <View style={styles.inputRow}>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    placeholder="75.5"
                                    keyboardType="decimal-pad"
                                    value={newWeight}
                                    onChangeText={(text) => {
                                        setNewWeight(text);
                                        setError('');
                                    }}
                                    error={error}
                                    style={styles.weightInput}
                                />
                            </View>
                            <Text style={[styles.unit, { color: theme.colors.textSecondary }]}>kg</Text>
                            <Button
                                title="Ajouter"
                                onPress={handleAddWeight}
                                loading={isSubmitting}
                                size="md"
                            />
                        </View>
                    </Card>

                    {/* Chart */}
                    <Card animated animationDelay={300} style={styles.chartCard}>
                        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                            Évolution
                        </Text>
                        <WeightChart data={weights} trends={trends} />
                    </Card>

                    {/* History */}
                    {weights.length > 0 && (
                        <Card animated animationDelay={400} style={styles.historyCard}>
                            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                                Historique
                            </Text>
                            {weights.slice(0, 10).map((entry, index) => (
                                <View
                                    key={entry.id}
                                    style={[
                                        styles.historyItem,
                                        index < weights.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.colors.border
                                        },
                                    ]}
                                >
                                    <View>
                                        <Text style={[styles.historyWeight, { color: theme.colors.text }]}>
                                            {entry.weightKg.toFixed(1)} kg
                                        </Text>
                                        <Text style={[styles.historyDate, { color: theme.colors.textSecondary }]}>
                                            {format(entry.recordedAt, 'EEEE d MMMM, HH:mm', { locale: fr })}
                                        </Text>
                                    </View>
                                    <TouchableOpacity
                                        onPress={() => deleteWeight(entry.id)}
                                        style={styles.deleteButton}
                                    >
                                        <Text style={styles.deleteText}>🗑️</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </Card>
                    )}

                    <View style={styles.bottomSpacer} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flex: {
        flex: 1,
    },
    scrollContent: {
        padding: spacing.lg,
    },
    header: {
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    subtitle: {
        fontSize: fontSize.md,
    },
    addCard: {
        marginBottom: spacing.lg,
    },
    cardTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
        marginBottom: spacing.md,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.sm,
    },
    inputWrapper: {
        flex: 1,
    },
    weightInput: {
        textAlign: 'center',
        fontSize: fontSize.xl,
    },
    unit: {
        fontSize: fontSize.xl,
        marginTop: spacing.md,
        marginRight: spacing.xs,
    },
    chartCard: {
        marginBottom: spacing.lg,
    },
    historyCard: {
        marginBottom: spacing.lg,
    },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.md,
    },
    historyWeight: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
    },
    historyDate: {
        fontSize: fontSize.sm,
        marginTop: 2,
    },
    deleteButton: {
        padding: spacing.sm,
    },
    deleteText: {
        fontSize: 18,
    },
    bottomSpacer: {
        height: spacing.xxl,
    },
});
