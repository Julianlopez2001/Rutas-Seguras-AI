import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const CrudPage = ({
  entity,
  title,
  subtitle,
  fields,
  columns,
  filters = [],
}) => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(
    fields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
  );
  const [editingId, setEditingId] = useState(null);
  const [filterValues, setFilterValues] = useState(
    filters.reduce((acc, filter) => ({ ...acc, [filter.name]: "" }), {})
  );

  const emptyForm = fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {});

  const fetchItems = async () => {
    try {
      const response = await axios.get(`http://localhost:8002/admin/${entity}`);
      setItems(response.data);
    } catch (error) {
      console.error(error);
      alert(`Error al cargar ${entity}`);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [entity]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFilterChange = (e) => {
    setFilterValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`http://localhost:8002/admin/${entity}/${editingId}`, {
          data: form,
        });
        setEditingId(null);
      } else {
        await axios.post(`http://localhost:8002/admin/${entity}`, {
          data: form,
        });
      }

      setForm(emptyForm);
      fetchItems();
    } catch (error) {
      console.error(error);
      alert("Error al guardar el registro.");
    }
  };

  const handleEdit = (item) => {
    const editable = { ...item };
    delete editable.id;
    setForm(editable);
    setEditingId(item.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8002/admin/${entity}/${id}`);
      fetchItems();
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el registro.");
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      filters.every((filter) => {
        const filterValue = filterValues[filter.name]?.toLowerCase().trim();
        if (!filterValue) return true;

        const itemValue = String(item[filter.field] ?? "")
          .toLowerCase()
          .trim();

        return itemValue.includes(filterValue);
      })
    );
  }, [items, filters, filterValues]);

  return (
    <div className="flex-1 min-h-screen bg-slate-100 p-8">
      <div className="mb-8">
        <p className="text-sm text-gray-500 mb-2">Administración</p>
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        <p className="text-gray-600 mt-2">{subtitle}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {editingId ? "Editar registro" : "Agregar registro"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          {fields.map((field) => (
            <input
              key={field.name}
              type={field.type || "text"}
              name={field.name}
              placeholder={field.label}
              value={form[field.name] || ""}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
              required
            />
          ))}

          <div className="col-span-2 flex gap-3 mt-2">
            <button
              type="submit"
              className="bg-accent hover:bg-accentLight text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              {editingId ? "Guardar cambios" : "Agregar"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-primary mb-4">Filtros</h2>

        <div className="grid grid-cols-2 gap-4">
          {filters.map((filter) => (
            <input
              key={filter.name}
              type="text"
              name={filter.name}
              placeholder={filter.label}
              value={filterValues[filter.name] || ""}
              onChange={handleFilterChange}
              className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-200"
            />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-primary">
              {columns.map((col) => (
                <th key={col.key} className="py-3 px-4">
                  {col.label}
                </th>
              ))}
              <th className="py-3 px-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                {columns.map((col) => (
                  <td key={col.key} className="py-3 px-4">
                    {item[col.key]}
                  </td>
                ))}
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-4 py-2 rounded-lg bg-blue-100 text-blue-700 font-medium"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-4 py-2 rounded-lg bg-red-100 text-red-700 font-medium"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}

            {filteredItems.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="py-6 px-4 text-center text-gray-500"
                >
                  No hay resultados para los filtros aplicados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CrudPage;