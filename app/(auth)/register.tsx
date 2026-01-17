// Register screen
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Button, TextInput, Card } from '../../src/ui/components';
import { useAuthStore } from '../../src/stores';
import { colors, fontSize, fontWeight, spacing } from '../../src/ui/theme/tokens';

export default function RegisterScreen() {
    const router = useRouter();
    const { theme } = useTheme();
    const { signUp, isLoading, error, clearError } = useAuthStore();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const errors: Record<string, string> = {};

        if (!firstName.trim()) {
            errors.firstName = 'Prénom requis';
        }

        if (!email) {
            errors.email = 'Email requis';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Email invalide';
        }

        if (!password) {
            errors.password = 'Mot de passe requis';
        } else if (password.length < 6) {
            errors.password = 'Minimum 6 caractères';
        }

        if (password !== confirmPassword) {
            errors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleRegister = async () => {
        clearError();
        if (!validate()) return;

        const success = await signUp(email, password, firstName, lastName);
        if (success) {
            router.replace('/onboarding');
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header */}
                    <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                        <Text style={[styles.logo, { color: colors.primary[500] }]}>🥑</Text>
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            Créer un compte
                        </Text>
                        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                            Commencez votre parcours keto
                        </Text>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View entering={FadeInDown.delay(200)}>
                        <Card style={styles.card}>
                            {error && (
                                <View style={styles.errorContainer}>
                                    <Text style={styles.errorText}>{error}</Text>
                                </View>
                            )}

                            <View style={styles.nameRow}>
                                <View style={styles.nameField}>
                                    <TextInput
                                        label="Prénom"
                                        placeholder="Jean"
                                        autoComplete="given-name"
                                        value={firstName}
                                        onChangeText={(text) => {
                                            setFirstName(text);
                                            setValidationErrors((prev) => { const { firstName: _, ...rest } = prev; return rest; });
                                        }}
                                        error={validationErrors.firstName}
                                    />
                                </View>
                                <View style={styles.nameField}>
                                    <TextInput
                                        label="Nom (optionnel)"
                                        placeholder="Dupont"
                                        autoComplete="family-name"
                                        value={lastName}
                                        onChangeText={setLastName}
                                    />
                                </View>
                            </View>

                            <TextInput
                                label="Email"
                                placeholder="votre@email.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    setValidationErrors((prev) => { const { email: _, ...rest } = prev; return rest; });
                                }}
                                error={validationErrors.email}
                            />

                            <TextInput
                                label="Mot de passe"
                                placeholder="••••••••"
                                secureTextEntry
                                autoComplete="new-password"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    setValidationErrors((prev) => { const { password: _, ...rest } = prev; return rest; });
                                }}
                                error={validationErrors.password}
                                hint="Minimum 6 caractères"
                            />

                            <TextInput
                                label="Confirmer le mot de passe"
                                placeholder="••••••••"
                                secureTextEntry
                                value={confirmPassword}
                                onChangeText={(text) => {
                                    setConfirmPassword(text);
                                    setValidationErrors((prev) => { const { confirmPassword: _, ...rest } = prev; return rest; });
                                }}
                                error={validationErrors.confirmPassword}
                            />

                            <Button
                                title="Créer mon compte"
                                onPress={handleRegister}
                                loading={isLoading}
                                fullWidth
                                style={styles.button}
                            />

                            <View style={styles.footer}>
                                <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
                                    Déjà un compte ?
                                </Text>
                                <TouchableOpacity onPress={() => router.back()}>
                                    <Text style={[styles.linkText, { color: colors.primary[500] }]}>
                                        Se connecter
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </Card>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        padding: spacing.lg,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    logo: {
        fontSize: 48,
        marginBottom: spacing.md,
    },
    title: {
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    subtitle: {
        fontSize: fontSize.md,
    },
    card: {
        padding: spacing.xl,
    },
    nameRow: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    nameField: {
        flex: 1,
    },
    errorContainer: {
        backgroundColor: colors.error + '15',
        padding: spacing.md,
        borderRadius: 8,
        marginBottom: spacing.md,
    },
    errorText: {
        color: colors.error,
        fontSize: fontSize.sm,
        textAlign: 'center',
    },
    button: {
        marginTop: spacing.md,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.lg,
        gap: spacing.xs,
    },
    footerText: {
        fontSize: fontSize.sm,
    },
    linkText: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
    },
});
