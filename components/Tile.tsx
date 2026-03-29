import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Tile } from '../types';

interface TileProps {
    tile: Tile | null;
    onPress: () => void;
    isSelected: boolean;
}

const TileComponent: React.FC<TileProps> = ({ tile, onPress, isSelected }) => {
    if (!tile) return <View style={styles.empty} />;
    const getEmoji = (type: string) => {
        switch (type) {
            case 'coin': return '🪙';
            case 'block': return '⬜';
            case 'lightning': return '⚡';
            case 'pickaxe': return '⛏️';
            case 'wallet': return '👛';
            case 'transaction': return '💸';
            default: return '?';
        }
    };
    return (
        <TouchableOpacity
            style={[styles.tile, isSelected && styles.selected]}
            onPress={onPress}
        >
            <Text style={styles.emoji}>{getEmoji(tile.type)}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    tile: {
        width: 40,
        height: 40,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 1,
        borderRadius: 5,
    },
    selected: {
        borderWidth: 2,
        borderColor: '#f7931a',
    },
    empty: {
        width: 40,
        height: 40,
        margin: 1,
    },
    emoji: {
        fontSize: 24,
    },
});

export default TileComponent;