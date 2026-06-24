import CrudPage from "../components/CrudPage";

const Students = () => (
  <CrudPage
    entity="students"
    title="Estudiantes"
    subtitle="Administra la información de los estudiantes."
    fields={[
      { name: "name", label: "Nombre" },
      { name: "school", label: "Institución" },
      { name: "guardian", label: "Acudiente" },
      { name: "route", label: "Ruta asignada" },
    ]}
    columns={[
      { key: "name", label: "Nombre" },
      { key: "school", label: "Institución" },
      { key: "guardian", label: "Acudiente" },
      { key: "route", label: "Ruta" },
    ]}
    filters={[
      { name: "schoolFilter", label: "Filtrar por colegio", field: "school" },
      { name: "routeFilter", label: "Filtrar por ruta", field: "route" },
      { name: "nameFilter", label: "Filtrar por nombre", field: "name" },
    ]}
  />
);

export default Students;