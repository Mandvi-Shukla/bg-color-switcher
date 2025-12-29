import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("#f9a8d4") // soft pink (default)

  return (
    <div
      className="w-full h-screen duration-300"
      style={{ backgroundColor: color }}
    >
      <div className="fixed bottom-12 inset-x-0 flex justify-center px-2">
        <div className="flex flex-wrap justify-center gap-3 bg-white/90 backdrop-blur-md px-4 py-3 rounded-3xl shadow-2xl">

          <button
            onClick={() => setColor("#ef4444")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#ef4444" }}
          >
            Red
          </button>

          <button
            onClick={() => setColor("#22c55e")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#22c55e" }}
          >
            Green
          </button>

          <button
            onClick={() => setColor("#3b82f6")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#3b82f6" }}
          >
            Blue
          </button>

          <button
            onClick={() => setColor("#c4b5fd")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#c4b5fd" }}
          >
            Lavender
          </button>

          <button
            onClick={() => setColor("#fb7185")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#fb7185" }}
          >
            Peach
          </button>

          <button
            onClick={() => setColor("#6ee7b7")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#6ee7b7" }}
          >
            Mint
          </button>

          <button
            onClick={() => setColor("#14b8a6")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#14b8a6" }}
          >
            Teal
          </button>

          <button
            onClick={() => setColor("#1f2933")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg 
                       hover:scale-110 active:scale-95 transition-all duration-200"
            style={{ backgroundColor: "#1f2933" }}
          >
            Dark
          </button>

        </div>
      </div>
    </div>
  )
}

export default App
