import CrudPage from "../components/CrudPage";

const RoutesPage = () => (
  <CrudPage
    entity="routes"
    title="Gestión de rutas"
    subtitle="Administra las rutas escolares de Ejecutivos S.A.S."
    fields={[
      { name: "name", label: "Nombre de la ruta" },
      { name: "zone", label: "Zona" },
      { name: "schedule", label: "Horario" },
      { name: "vehicle", label: "Vehículo" },
      { name: "driver", label: "Conductor" },
      { name: "monitor", label: "Monitora" },
      { name: "students", label: "Cantidad de estudiantes", type: "number" },
    ]}
    columns={[
      { key: "name", label: "Ruta" },
      { key: "zone", label: "Zona" },
      { key: "schedule", label: "Horario" },
      { key: "vehicle", label: "Vehículo" },
      { key: "driver", label: "Conductor" },
      { key: "monitor", label: "Monitora" },
      { key: "students", label: "Estudiantes" },
    ]}
    filters={[
      { name: "routeFilter", label: "Filtrar por ruta", field: "name" },
      { name: "zoneFilter", label: "Filtrar por zona", field: "zone" },
      { name: "vehicleFilter", label: "Filtrar por vehículo", field: "vehicle" },
    ]}
  />
);

export default RoutesPage;