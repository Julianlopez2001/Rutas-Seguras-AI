import CrudPage from "../components/CrudPage";

const Vehicles = () => (
  <CrudPage
    entity="vehicles"
    title="Vehículos"
    subtitle="Administra la flota escolar."
    fields={[
      { name: "plate", label: "Placa" },
      { name: "type", label: "Tipo" },
      { name: "capacity", label: "Capacidad", type: "number" },
      { name: "status", label: "Estado" },
    ]}
    columns={[
      { key: "plate", label: "Placa" },
      { key: "type", label: "Tipo" },
      { key: "capacity", label: "Capacidad" },
      { key: "status", label: "Estado" },
    ]}
    filters={[
      { name: "plateFilter", label: "Filtrar por placa", field: "plate" },
      { name: "statusFilter", label: "Filtrar por estado", field: "status" },
      { name: "typeFilter", label: "Filtrar por tipo", field: "type" },
    ]}
  />
);

export default Vehicles;