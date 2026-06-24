import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchRecords = async () => {
    try {
      const response = await axios.get("http://localhost:8002/records");
      setRecords(response.data);
    } catch (error) {
      console.error("Error cargando métricas:", error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  fetchRecords();
}, []);

  const totalAnalyses = records.length;
  const totalPersons = records.reduce(
    (acc, record) => acc + (record.summary?.persons_detected || 0),
    0
  );
  const totalBackpacks = records.reduce(
    (acc, record) => acc + (record.summary?.backpacks_detected || 0),
    0
  );

  const avgConfidence =
    records.length > 0
      ? (
          records.reduce(
            (acc, record) => acc + (record.summary?.average_confidence || 0),
            0
          ) / records.length
        ) * 100
      : 0;

  const lastEvent =
    records.length > 0
      ? records[records.length - 1].summary?.generated_event
      : "Sin eventos registrados";

  return (
    <div className="flex-1 min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">
          Dashboard Transporte Escolar
        </h1>
        <p className="text-gray-600 mt-2">
          Plataforma inteligente para la gestión y monitoreo de Ejecutivos S.A.S.
        </p>
      </div>

      {loading ? (
        <p className="text-gray-500">Cargando métricas del sistema...</p>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow p-6">
              <p className="text-sm text-gray-500">Análisis realizados</p>
              <h2 className="text-3xl font-bold text-primary mt-2">
                {totalAnalyses}
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <p className="text-sm text-gray-500">Personas detectadas</p>
              <h2 className="text-3xl font-bold text-primary mt-2">
                {totalPersons}
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <p className="text-sm text-gray-500">Mochilas detectadas</p>
              <h2 className="text-3xl font-bold text-primary mt-2">
                {totalBackpacks}
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <p className="text-sm text-gray-500">Confianza promedio</p>
              <h2 className="text-3xl font-bold text-accent mt-2">
                {avgConfidence.toFixed(1)}%
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Estado general
              </h3>
              <p className="text-gray-600">
                El sistema centraliza la operación del monitoreo escolar mediante
                análisis de imágenes, almacenamiento de eventos y visualización
                de resultados en tiempo real.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Último evento registrado
              </h3>
              <p className="text-gray-600">{lastEvent}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;