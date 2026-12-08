export type TileType = 'wall' | 'floor' | 'door'

export interface Tile {
    x: number
    y: number
    type: TileType
}

export interface Room {
    width: number
    height: number
    tiles: Tile[][]
}
