import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const getOccupancyBadge = (occupancy) => {
  if (occupancy?.includes("alta")) return "bg-red-100 text-red-700";
  if (occupancy?.includes("media")) return "bg-yellow-100 text-yellow-700";
  if (occupancy?.includes("baja")) return "bg-green-100 text-green-700";
  return "bg-gray-100 text-gray-700";
};

const History = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    image: "",
    event: "",
    occupancy: "",
  });

  const fetchRecords = async () => {
    try {
      const response = await axios.get("http://localhost:8002/records");
      setRecords(response.data);
    } catch (error) {
      console.error(error);
      alert("Error al cargar el historial.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const imageMatch = String(record.filename || "")
        .toLowerCase()
        .includes(filters.image.toLowerCase());

      const eventMatch = String(record.summary?.generated_event || "")
        .toLowerCase()
        .includes(filters.event.toLowerCase());

      const occupancyMatch = String(record.summary?.occupancy_estimation || "")
        .toLowerCase()
        .includes(filters.occupancy.toLowerCase());

      return imageMatch && eventMatch && occupancyMatch;
    });
  }, [records, filters]);

  return (
    <div className="flex-1 min-h-screen bg-slate-100 p-8">
      <div className="mb-8">
        <p className="text-sm text-gray-500 mb-2">Seguimiento</p>
        <h1 className="text-3xl font-bold text-primary">
          Historial de análisis
        </h1>
        <p className="text-gray-600 mt-2">
          Consulta los eventos generados por el sistema de inteligencia artificial.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-primary mb-4">Filtros</h2>

        <div className="grid grid-cols-3 gap-4">
          <input
            type="text"
            name="image"
            placeholder="Filtrar por imagen"
            value={filters.image}
            onChange={handleFilterChange}
            className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-200"
          />

          <input
            type="text"
            name="event"
            placeholder="Filtrar por evento"
            value={filters.event}
            onChange={handleFilterChange}
            className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-200"
          />

          <input
            type="text"
            name="occupancy"
            placeholder="Filtrar por ocupación"
            value={filters.occupancy}
            onChange={handleFilterChange}
            className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-200"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 overflow-x-auto border border-gray-100">
        {loading ? (
          <p className="text-gray-500">Cargando historial...</p>
        ) : filteredRecords.length === 0 ? (
          <p className="text-gray-500">No hay registros para los filtros aplicados.</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-primary">
                <th className="py-3 px-4">Fecha</th>
                <th className="py-3 px-4">Imagen</th>
                <th className="py-3 px-4">Personas</th>
                <th className="py-3 px-4">Mochilas</th>
                <th className="py-3 px-4">Ocupación</th>
                <th className="py-3 px-4">Evento</th>
                <th className="py-3 px-4">Confianza</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record, index) => (
                <tr key={index} className="border-b hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    {new Date(record.created_at).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">{record.filename}</td>
                  <td className="py-3 px-4">
                    {record.summary.persons_detected}
                  </td>
                  <td className="py-3 px-4">
                    {record.summary.backpacks_detected}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getOccupancyBadge(
                        record.summary.occupancy_estimation
                      )}`}
                    >
                      {record.summary.occupancy_estimation}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {record.summary.generated_event}
                  </td>
                  <td className="py-3 px-4">
                    {(record.summary.average_confidence * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default History;