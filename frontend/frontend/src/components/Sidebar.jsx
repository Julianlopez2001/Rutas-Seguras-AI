import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-4 py-3 rounded-xl transition font-medium ${
      location.pathname === path
        ? "bg-white text-primary shadow"
        : "text-white hover:bg-secondary"
    }`;

  return (
    <div className="w-72 min-h-screen bg-primary text-white p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">RutaSegura AI</h1>
        <p className="text-sm text-blue-100 mt-2">
          Ejecutivos S.A.S. · Cali
        </p>
      </div>

      <ul className="space-y-3">
        <li>
          <Link to="/" className={linkClass("/")}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/rutas" className={linkClass("/rutas")}>
            Rutas
          </Link>
        </li>
        <li>
          <Link to="/vehiculos" className={linkClass("/vehiculos")}>
            Vehículos
          </Link>
        </li>
        <li>
          <Link to="/conductores" className={linkClass("/conductores")}>
            Conductores
          </Link>
        </li>
        <li>
          <Link to="/monitoras" className={linkClass("/monitoras")}>
            Monitoras
          </Link>
        </li>
        <li>
          <Link to="/estudiantes" className={linkClass("/estudiantes")}>
            Estudiantes
          </Link>
        </li>
        <li>
          <Link to="/ia" className={linkClass("/ia")}>
            IA
          </Link>
        </li>
        <li>
          <Link to="/historial" className={linkClass("/historial")}>
            Historial
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;