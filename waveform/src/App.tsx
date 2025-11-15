import Header from "./components/Header"
import "./App.css"

function App() {
 return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main style={{ flex: 1, padding: "2rem" }}>
        {/* Placeholder so they know where to put content */}
        <h1>Content goes here</h1>
        <p>This area is for whoever builds the rest of the app.</p>
      </main>
    </div>
  )
}

export default App
