import { Board, Tile, TileType } from '../types';
import { TILE_TYPES, BOARD_SIZE } from '../constants';

function createTile(type: TileType): Tile {
    return { type, id: Math.random().toString() };
}

export function createBoard(): Board {
    const board: Board = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
        const rowTiles: (Tile | null)[] = [];
        for (let col = 0; col < BOARD_SIZE; col++) {
            const randomType = TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
            rowTiles.push(createTile(randomType));
        }
        board.push(rowTiles);
    }
    return board;
}

export { createTile };