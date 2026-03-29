import React from 'react';
import { View, StyleSheet } from 'react-native';
import TileComponent from './Tile';
import { Board } from '../types';

interface BoardProps {
    board: Board;
    onTilePress: (row: number, col: number) => void;
    selected: { row: number, col: number } | null;
}

const BoardComponent: React.FC<BoardProps> = ({ board, onTilePress, selected }) => {
    return (
        <View style={styles.board}>
            {board.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((tile, colIndex) => (
                        <TileComponent
                            key={tile ? tile.id : `${rowIndex}-${colIndex}`}
                            tile={tile}
                            onPress={() => onTilePress(rowIndex, colIndex)}
                            isSelected={selected?.row === rowIndex && selected?.col === colIndex}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    board: {
        alignSelf: 'center',
    },
    row: {
        flexDirection: 'row',
    },
});

export default BoardComponent;