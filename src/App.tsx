// src/App.tsx

import { Game } from "./components/Game/Game";
import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";

import "./App.css";

function App() {
  return (
    <main className="app">
      <div className="app__layout">
        <div className="app__toolbar">
          <ThemeToggle />
        </div>

        <Game />
      </div>
    </main>
  );
}

export default App;