// Profile screen with settings and account management
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../../src/ui/theme';
import { Card, Button } from '../../src/ui/components';
import { useAuthStore } from '../../src/stores';
import { colors, fontSize, fontWeight, spacing, borderRadius } from '../../src/ui/theme/tokens';

export default function ProfileScreen() {
    const router = useRouter();
    const { theme, isDark, toggleTheme } = useTheme();
    const { user, signOut, deleteAccount, isLoading } = useAuthStore();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        router.replace('/(auth)/login');
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            'Supprimer le compte',
            'Cette action est irréversible. Toutes vos données seront supprimées.',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer', style: 'destructive', onPress: async () => {
                        setIsDeleting(true);
                        const success = await deleteAccount();
                        setIsDeleting(false);
                        if (success) router.replace('/(auth)/login');
                    }
                },
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>Profil</Text>
                </Animated.View>

                {/* User info */}
                <Card animated animationDelay={200} style={styles.card}>
                    <View style={styles.avatarContainer}>
                        <View style={[styles.avatar, { backgroundColor: colors.primary[100] }]}>
                            <Text style={styles.avatarText}>
                                {user?.firstName?.charAt(0).toUpperCase() || '?'}
                            </Text>
                        </View>
                    </View>
                    <Text style={[styles.userName, { color: theme.colors.text }]}>
                        {user?.firstName} {user?.lastName}
                    </Text>
                    <Text style={[styles.userEmail, { color: theme.colors.textSecondary }]}>
                        {user?.email}
                    </Text>
                </Card>

                {/* Settings */}
                <Card animated animationDelay={300} style={styles.card}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Paramètres</Text>

                    <TouchableOpacity style={styles.settingRow} onPress={toggleTheme}>
                        <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Mode sombre</Text>
                        <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>
                            {isDark ? '🌙 Activé' : '☀️ Désactivé'}
                        </Text>
                    </TouchableOpacity>
                </Card>

                {/* About */}
                <Card animated animationDelay={400} style={styles.card}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>À propos</Text>
                    <Text style={[styles.aboutText, { color: theme.colors.textSecondary }]}>
                        Keto Tracker v1.0.0{'\n'}
                        Suivi de régime cétogène{'\n\n'}
                        ⚠️ Cette application est fournie à titre informatif uniquement et ne constitue pas un avis médical.
                    </Text>
                </Card>

                {/* Actions */}
                <Card animated animationDelay={500} style={styles.card}>
                    <Button
                        title="Se déconnecter"
                        variant="secondary"
                        onPress={handleSignOut}
                        fullWidth
                        style={styles.logoutButton}
                    />
                    <Button
                        title="Supprimer mon compte"
                        variant="danger"
                        onPress={handleDeleteAccount}
                        loading={isDeleting}
                        fullWidth
                    />
                    <Text style={[styles.deleteHint, { color: theme.colors.textSecondary }]}>
                        Conformément au RGPD, vous pouvez supprimer votre compte et toutes vos données à tout moment.
                    </Text>
                </Card>

                <View style={styles.bottomSpacer} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: spacing.lg },
    header: { marginBottom: spacing.lg },
    title: { fontSize: fontSize.xxl, fontWeight: fontWeight.bold },
    card: { marginBottom: spacing.lg },
    avatarContainer: { alignItems: 'center', marginBottom: spacing.md },
    avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center' },
    avatarText: { fontSize: 32, fontWeight: fontWeight.bold, color: colors.primary[500] },
    userName: { fontSize: fontSize.xl, fontWeight: fontWeight.semibold, textAlign: 'center' },
    userEmail: { fontSize: fontSize.md, textAlign: 'center', marginTop: spacing.xs },
    cardTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, marginBottom: spacing.md },
    settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
    settingLabel: { fontSize: fontSize.md },
    settingValue: { fontSize: fontSize.md },
    aboutText: { fontSize: fontSize.sm, lineHeight: 20 },
    logoutButton: { marginBottom: spacing.md },
    deleteHint: { fontSize: fontSize.xs, textAlign: 'center', marginTop: spacing.md },
    bottomSpacer: { height: spacing.xxl },
});
