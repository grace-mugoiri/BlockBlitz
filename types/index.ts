export type TileType = 'coin' | 'block' | 'lightning' | 'pickaxe' | 'wallet' | 'transaction';

export type Tile = {
    type: TileType;
    id: string;
};

export type Board = (Tile | null)[][];