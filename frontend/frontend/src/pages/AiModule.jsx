import { useState } from "react";
import axios from "axios";

const AiModule = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Selecciona una imagen primero.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8000/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data.analysis);
    } catch (error) {
      console.error(error);
      alert("Error al analizar la imagen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">
          Módulo de Inteligencia Artificial
        </h1>
        <p className="text-gray-600 mt-2">
          Carga una imagen del recorrido para analizarla con YOLOv8.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-primary mb-4">
            Cargar imagen
          </h2>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mb-4"
          />

          {preview && (
            <img
              src={preview}
              alt="Vista previa"
              className="w-full h-80 object-contain rounded-xl border"
            />
          )}

          <button
            onClick={handleUpload}
            className="mt-6 bg-accent hover:bg-accentLight text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Analizando..." : "Analizar imagen"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-primary mb-4">
            Resultados del análisis
          </h2>

          {!result && !loading && (
            <p className="text-gray-500">
              Aquí aparecerán los resultados del modelo.
            </p>
          )}

          {loading && (
            <p className="text-gray-500">Procesando imagen con IA...</p>
          )}

          {result && (
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-xl p-4">
                <h3 className="font-semibold text-primary mb-3">
                  Resumen inteligente
                </h3>

                <p>
                  <strong>Personas detectadas:</strong>{" "}
                  {result.summary?.persons_detected}
                </p>

                <p>
                  <strong>Mochilas detectadas:</strong>{" "}
                  {result.summary?.backpacks_detected}
                </p>

                <p>
                  <strong>Ocupación estimada:</strong>{" "}
                  {result.summary?.occupancy_estimation}
                </p>

                <p>
                  <strong>Evento generado:</strong>{" "}
                  {result.summary?.generated_event}
                </p>

                <p>
                  <strong>Confianza promedio:</strong>{" "}
                  <span
                    className={
                      result.summary?.average_confidence > 0.7
                        ? "text-green-600 font-semibold"
                        : result.summary?.average_confidence > 0.4
                        ? "text-yellow-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {(result.summary?.average_confidence * 100).toFixed(1)}%
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AiModule;