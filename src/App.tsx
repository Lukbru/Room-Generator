import './App.css' 

function App() {
  return (
    <main className="App">
      <header className="App-header">
        <h1>Room Generator</h1>
      </header>

      <section className="App-content">
        <div className="App-intro">
          <p>Current Rooms</p>
        </div>
        <aside className="App-sidebar">
          <h2>Generation Options</h2>
          <button className="generate-button">Generate Room</button>
        </aside>
      </section>

    </main>
  )
}

export default App