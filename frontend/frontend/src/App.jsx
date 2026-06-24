import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AiModule from "./pages/AiModule";
import History from "./pages/History";
import RoutesPage from "./pages/Routes";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Monitors from "./pages/Monitors";
import Students from "./pages/Students";

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/rutas" element={<RoutesPage />} />
        <Route path="/vehiculos" element={<Vehicles />} />
        <Route path="/conductores" element={<Drivers />} />
        <Route path="/monitoras" element={<Monitors />} />
        <Route path="/estudiantes" element={<Students />} />
        <Route path="/ia" element={<AiModule />} />
        <Route path="/historial" element={<History />} />
      </Routes>
    </div>
  );
}

export default App;