import { Routes, Route, Link } from "react-router-dom";
import Leaderboard from "./components/leaderboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <nav className="mb-8 flex gap-4">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/leaderboard" className="hover:text-blue-400">Leaderboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1 className="text-3xl font-bold">Home Page</h1>} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </div>
  );
}

export default App;

