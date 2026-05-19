import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Pendulum from "./pages/pendulum";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/маятник" element={<Pendulum />} />
    </Routes>
  );
}

export default App;
