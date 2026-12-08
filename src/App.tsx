import './App.css' 
import { useState } from 'react'
import { generateRandomRoom } from './engine/room'
import RoomCanvas from './components/RoomCanvas';

function App() {
  const [rooms, setRooms] = useState( ()=> generateRandomRoom(20,15));

    function handleGenerateRoom() {
        const newRoom = generateRandomRoom(20, 15)
        setRooms(newRoom)
    }

  return (
    <main className="App">
      <header className="App-header">
        <h1>Room Generator</h1>
      </header>

      <section className="App-content">
        <div className="App-intro">
          <RoomCanvas room={rooms} />
        </div>
        <aside className="App-sidebar">
          <h2>Generation Options</h2>
          <button onClick={handleGenerateRoom} className="generate-button">Generate Room</button>
        </aside>
      </section>

    </main>
  )
}

export default App