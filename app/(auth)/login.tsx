// Login screen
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

export default function LoginScreen() {
    const router = useRouter();
    const { theme } = useTheme();
    const { signIn, isLoading, error, clearError } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [validationErrors, setValidationErrors] = useState<{ email?: string; password?: string }>({});

    const validate = () => {
        const errors: { email?: string; password?: string } = {};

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

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleLogin = async () => {
        clearError();
        if (!validate()) return;

        const success = await signIn(email, password);
        if (success) {
            router.replace('/(tabs)');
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
                            Keto Tracker
                        </Text>
                        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                            Suivez votre parcours cétogène
                        </Text>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View entering={FadeInDown.delay(200)}>
                        <Card style={styles.card}>
                            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                                Connexion
                            </Text>

                            {error && (
                                <View style={styles.errorContainer}>
                                    <Text style={styles.errorText}>{error}</Text>
                                </View>
                            )}

                            <TextInput
                                label="Email"
                                placeholder="votre@email.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    setValidationErrors((prev) => ({ ...prev, email: undefined }));
                                }}
                                error={validationErrors.email}
                            />

                            <TextInput
                                label="Mot de passe"
                                placeholder="••••••••"
                                secureTextEntry
                                autoComplete="password"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    setValidationErrors((prev) => ({ ...prev, password: undefined }));
                                }}
                                error={validationErrors.password}
                            />

                            <Button
                                title="Se connecter"
                                onPress={handleLogin}
                                loading={isLoading}
                                fullWidth
                                style={styles.button}
                            />

                            <View style={styles.footer}>
                                <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
                                    Pas encore de compte ?
                                </Text>
                                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                                    <Text style={[styles.linkText, { color: colors.primary[500] }]}>
                                        Créer un compte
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
        fontSize: 64,
        marginBottom: spacing.md,
    },
    title: {
        fontSize: fontSize.xxxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    subtitle: {
        fontSize: fontSize.md,
    },
    card: {
        padding: spacing.xl,
    },
    cardTitle: {
        fontSize: fontSize.xl,
        fontWeight: fontWeight.semibold,
        marginBottom: spacing.lg,
        textAlign: 'center',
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
