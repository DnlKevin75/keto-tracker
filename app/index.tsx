// Minimal test to verify bundler works
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Index() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>🥑 Keto Tracker</Text>
            <Text style={styles.subtext}>Test - App fonctionne!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    text: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtext: {
        fontSize: 18,
        color: '#666',
        marginTop: 10,
    },
});
