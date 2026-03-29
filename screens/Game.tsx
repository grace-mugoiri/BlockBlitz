import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Board, Tile } from '../types';
import { createBoard, createTile } from '../utils/boardGenerator';
import { TILE_TYPES, BOARD_SIZE } from '../constants';
import BoardComponent from '../components/Board';

const Game: React.FC = () => {
    const [board, setBoard] = useState<Board>(createBoard());
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState<{ row: number, col: number } | null>(null);

    const handleTilePress = (row: number, col: number) => {
        if (selected) {
            if (selected.row === row && selected.col === col) {
                setSelected(null);
                return;
            }
            const isAdjacent = (Math.abs(selected.row - row) === 1 && selected.col === col) || (Math.abs(selected.col - col) === 1 && selected.row === row);
            if (isAdjacent) {
                const newBoard = board.map(r => r.slice());
                const temp = newBoard[selected.row][selected.col];
                newBoard[selected.row][selected.col] = newBoard[row][col];
                newBoard[row][col] = temp;
                const matches = findMatches(newBoard);
                if (matches.length > 0) {
                    clearMatches(newBoard, matches);
                    dropTiles(newBoard);
                    refillBoard(newBoard);
                    setBoard(newBoard);
                    setScore(prev => prev + matches.length * 10);
                } else {
                    setBoard(board);
                }
            }
            setSelected(null);
        } else {
            setSelected({ row, col });
        }
    };

    const findMatches = (board: Board): { row: number, col: number }[] => {
        const matches: { row: number, col: number }[] = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE - 2; col++) {
                if (board[row][col] && board[row][col + 1] && board[row][col + 2] && board[row][col]!.type === board[row][col + 1]!.type && board[row][col]!.type === board[row][col + 2]!.type) {
                    matches.push({ row: row, col: col });
                    matches.push({ row: row, col: col + 1 });
                    matches.push({ row: row, col: col + 2 });
                }
            }
        }
        for (let col = 0; col < BOARD_SIZE; col++) {
            for (let row = 0; row < BOARD_SIZE - 2; row++) {
                if (board[row][col] && board[row + 1][col] && board[row + 2][col] && board[row][col]!.type === board[row + 1][col]!.type && board[row][col]!.type === board[row + 2][col]!.type) {
                    matches.push({ row: row, col: col });
                    matches.push({ row: row + 1, col: col });
                    matches.push({ row: row + 2, col: col });
                }
            }
        }
        return matches;
    };

    const clearMatches = (board: Board, matches: { row: number, col: number }[]) => {
        matches.forEach(match => {
            board[match.row][match.col] = null;
        });
    };

    const dropTiles = (board: Board) => {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const newColumn: (Tile | null)[] = [];
            for (let row = BOARD_SIZE - 1; row >= 0; row--) {
                if (board[row][col] !== null) {
                    newColumn.push(board[row][col]);
                }
            }
            for (let i = 0; i < newColumn.length; i++) {
                board[BOARD_SIZE - 1 - i][col] = newColumn[i];
            }
            for (let i = newColumn.length; i < BOARD_SIZE; i++) {
                board[BOARD_SIZE - 1 - i][col] = null;
            }
        }
    };

    const refillBoard = (board: Board) => {
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE; col++) {
                if (board[row][col] === null) {
                    board[row][col] = createTile(TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)]);
                }
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.score}>Score: {score}</Text>
            <BoardComponent board={board} onTilePress={handleTilePress} selected={selected} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        paddingTop: 50,
    },
    score: {
        fontSize: 24,
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 20,
    },
});

export default Game;