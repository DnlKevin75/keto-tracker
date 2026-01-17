// Fixed tab layout with proper icons
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '../../src/ui/theme';
import { colors } from '../../src/ui/theme/tokens';

export default function TabsLayout() {
    const { theme } = useTheme();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.colors.surface,
                    borderTopColor: theme.colors.border,
                    borderTopWidth: 1,
                    height: 85,
                    paddingTop: 8,
                    paddingBottom: 28,
                },
                tabBarActiveTintColor: colors.primary[500],
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Accueil',
                    tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>🔥</Text>,
                }}
            />
            <Tabs.Screen
                name="weight"
                options={{
                    title: 'Poids',
                    tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>⚖️</Text>,
                }}
            />
            <Tabs.Screen
                name="hydration"
                options={{
                    title: 'Eau',
                    tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>💧</Text>,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profil',
                    tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>👤</Text>,
                }}
            />
        </Tabs>
    );
}
