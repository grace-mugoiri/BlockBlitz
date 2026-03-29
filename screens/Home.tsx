import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface HomeProps {
    onPlay: () => void;
}

const Home: React.FC<HomeProps> = ({ onPlay }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>BlockBlitz</Text>
            <Text style={styles.subtitle}>Learn Bitcoin Through Gameplay</Text>
            <TouchableOpacity style={styles.playButton} onPress={onPlay}>
                <Text style={styles.playButtonText}>Play</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
    },
    title: {
        fontSize: 48,
        color: '#f7931a',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#ffffff',
        marginBottom: 40,
    },
    playButton: {
        backgroundColor: '#f7931a',
        paddingHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 10,
    },
    playButtonText: {
        fontSize: 24,
        color: '#000000',
        fontWeight: 'bold',
    },
});

export default Home;