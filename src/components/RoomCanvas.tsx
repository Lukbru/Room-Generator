import type { Room } from '../types/room'
import './RoomCanvas.css' 

interface Props {
    room: Room
}

function RoomCanvas({ room }: Props) {
    return (
        <div className="Map-grid" style={{ gridTemplateColumns: `repeat(${room.width}, 2rem)`, width: 'fit-content' }}>
            {room.tiles.flat().map(tile => (
                <div key={`${tile.x}-${tile.y}`} className={`Map-tile room-tile--${tile.type}`} />
            ))}
        </div>
    )
}

export default RoomCanvas