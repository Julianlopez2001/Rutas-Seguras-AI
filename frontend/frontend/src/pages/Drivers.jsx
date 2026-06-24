import CrudPage from "../components/CrudPage";

const Drivers = () => (
  <CrudPage
    entity="drivers"
    title="Conductores"
    subtitle="Administra los conductores asignados."
    fields={[
      { name: "name", label: "Nombre" },
      { name: "phone", label: "Teléfono" },
      { name: "license", label: "Licencia" },
      { name: "route", label: "Ruta asignada" },
    ]}
    columns={[
      { key: "name", label: "Nombre" },
      { key: "phone", label: "Teléfono" },
      { key: "license", label: "Licencia" },
      { key: "route", label: "Ruta" },
    ]}
    filters={[
      { name: "nameFilter", label: "Filtrar por nombre", field: "name" },
      { name: "routeFilter", label: "Filtrar por ruta", field: "route" },
      { name: "licenseFilter", label: "Filtrar por licencia", field: "license" },
    ]}
  />
);

export default Drivers;