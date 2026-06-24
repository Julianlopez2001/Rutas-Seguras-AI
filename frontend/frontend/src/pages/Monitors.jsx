import CrudPage from "../components/CrudPage";

const Monitors = () => (
  <CrudPage
    entity="monitors"
    title="Monitoras"
    subtitle="Administra el personal de acompañamiento."
    fields={[
      { name: "name", label: "Nombre" },
      { name: "phone", label: "Teléfono" },
      { name: "shift", label: "Turno" },
      { name: "route", label: "Ruta asignada" },
    ]}
    columns={[
      { key: "name", label: "Nombre" },
      { key: "phone", label: "Teléfono" },
      { key: "shift", label: "Turno" },
      { key: "route", label: "Ruta" },
    ]}
    filters={[
      { name: "nameFilter", label: "Filtrar por nombre", field: "name" },
      { name: "routeFilter", label: "Filtrar por ruta", field: "route" },
      { name: "shiftFilter", label: "Filtrar por turno", field: "shift" },
    ]}
  />
);

export default Monitors;