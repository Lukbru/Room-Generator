import type { Room, Tile } from '../types/room'

export function createRoom(width: number, height: number): Room {
    const tiles: Tile[][] = []
    for ( let y = 0; y < height; y++) {
        const row: Tile[] = []

        for ( let x = 0; x < width; x++) {
           row.push({ x, y, type: 'wall',})
        }
        tiles.push(row)
    }
    return { width, height, tiles }
}

export function carveRoom( tiles: Tile[][], x: number, y: number, width: number, height: number): void {
    const gridHeight = tiles.length
    const gridWidth = tiles[0]?.length ?? 0

    if ( x < 0 || y < 0 || x + width > gridWidth || y + height > gridHeight) {
        return
    }
    for (let row = y; row < y + height; row++) {
        for (let col = x; col < x + width; col++) {
            tiles[row][col].type = 'floor'
        }
    }
}

function randomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateRandomRoom(
    gridWidth: number,
    gridHeight: number
): Room {
    const room = createRoom(gridWidth, gridHeight)
    const roomWidth = randomNumber(4, Math.min(10, gridWidth - 2))
    const roomHeight = randomNumber(4, Math.min(8, gridHeight - 2))
    const x = randomNumber(1, gridWidth - roomWidth - 1)
    const y = randomNumber(1, gridHeight - roomHeight - 1)

    carveRoom( room.tiles, x, y, roomWidth, roomHeight )
    return room
}