import { createContext, useContext, useEffect, useState } from "react";

const AdminContext = createContext();

const initialData = {
  routes: [
    { id: 1, name: "Ruta Norte 1", zone: "Cali Norte", schedule: "06:00 - 07:00", vehicle: "KAL102", driver: "Carlos Ramírez", monitor: "Laura Gómez", students: 18 },
    { id: 2, name: "Ruta Norte 2", zone: "Cali Norte", schedule: "06:10 - 07:05", vehicle: "KAL215", driver: "Jorge Peña", monitor: "María Torres", students: 16 },
    { id: 3, name: "Ruta Sur 1", zone: "Cali Sur", schedule: "06:00 - 07:10", vehicle: "KAL318", driver: "Andrés Lozano", monitor: "Diana Ruiz", students: 14 },
    { id: 4, name: "Ruta Sur 2", zone: "Cali Sur", schedule: "06:15 - 07:20", vehicle: "KAL421", driver: "Miguel Castro", monitor: "Paola Herrera", students: 19 },
    { id: 5, name: "Ruta Oriente 1", zone: "Cali Oriente", schedule: "06:05 - 07:00", vehicle: "KAL534", driver: "Luis Martínez", monitor: "Sandra Rojas", students: 12 },
    { id: 6, name: "Ruta Oriente 2", zone: "Cali Oriente", schedule: "06:20 - 07:15", vehicle: "KAL645", driver: "Felipe Gómez", monitor: "Natalia Vargas", students: 15 },
    { id: 7, name: "Ruta Oeste 1", zone: "Cali Oeste", schedule: "06:00 - 06:55", vehicle: "KAL756", driver: "Camilo Herrera", monitor: "Valentina Pérez", students: 13 },
    { id: 8, name: "Ruta Oeste 2", zone: "Cali Oeste", schedule: "06:10 - 07:00", vehicle: "KAL867", driver: "Sebastián López", monitor: "Juliana Díaz", students: 17 },
    { id: 9, name: "Ruta Centro 1", zone: "Cali Centro", schedule: "06:05 - 07:05", vehicle: "KAL978", driver: "Óscar Molina", monitor: "Carolina Muñoz", students: 11 },
    { id: 10, name: "Ruta Jamundí 1", zone: "Jamundí - Cali", schedule: "05:50 - 07:10", vehicle: "KAL189", driver: "Daniel Patiño", monitor: "Alejandra Cruz", students: 20 },
  ],
  vehicles: [
    { id: 1, plate: "KAL102", type: "Bus escolar", capacity: 25, status: "Activo" },
    { id: 2, plate: "KAL215", type: "Bus escolar", capacity: 24, status: "Activo" },
    { id: 3, plate: "KAL318", type: "Van escolar", capacity: 14, status: "Activo" },
    { id: 4, plate: "KAL421", type: "Microbús", capacity: 19, status: "Activo" },
    { id: 5, plate: "KAL534", type: "Van escolar", capacity: 15, status: "Activo" },
    { id: 6, plate: "KAL645", type: "Bus escolar", capacity: 25, status: "Activo" },
    { id: 7, plate: "KAL756", type: "Microbús", capacity: 19, status: "Mantenimiento" },
    { id: 8, plate: "KAL867", type: "Bus escolar", capacity: 26, status: "Activo" },
    { id: 9, plate: "KAL978", type: "Van escolar", capacity: 14, status: "Activo" },
    { id: 10, plate: "KAL189", type: "Bus escolar", capacity: 27, status: "Activo" },
  ],
  drivers: [
    { id: 1, name: "Carlos Ramírez", phone: "3001234501", license: "C2", route: "Ruta Norte 1" },
    { id: 2, name: "Jorge Peña", phone: "3001234502", license: "C2", route: "Ruta Norte 2" },
    { id: 3, name: "Andrés Lozano", phone: "3001234503", license: "C2", route: "Ruta Sur 1" },
    { id: 4, name: "Miguel Castro", phone: "3001234504", license: "C2", route: "Ruta Sur 2" },
    { id: 5, name: "Luis Martínez", phone: "3001234505", license: "C2", route: "Ruta Oriente 1" },
    { id: 6, name: "Felipe Gómez", phone: "3001234506", license: "C2", route: "Ruta Oriente 2" },
    { id: 7, name: "Camilo Herrera", phone: "3001234507", license: "C2", route: "Ruta Oeste 1" },
    { id: 8, name: "Sebastián López", phone: "3001234508", license: "C2", route: "Ruta Oeste 2" },
    { id: 9, name: "Óscar Molina", phone: "3001234509", license: "C2", route: "Ruta Centro 1" },
    { id: 10, name: "Daniel Patiño", phone: "3001234510", license: "C2", route: "Ruta Jamundí 1" },
  ],
  monitors: [
    { id: 1, name: "Laura Gómez", phone: "3011234501", shift: "Mañana", route: "Ruta Norte 1" },
    { id: 2, name: "María Torres", phone: "3011234502", shift: "Mañana", route: "Ruta Norte 2" },
    { id: 3, name: "Diana Ruiz", phone: "3011234503", shift: "Mañana", route: "Ruta Sur 1" },
    { id: 4, name: "Paola Herrera", phone: "3011234504", shift: "Mañana", route: "Ruta Sur 2" },
    { id: 5, name: "Sandra Rojas", phone: "3011234505", shift: "Mañana", route: "Ruta Oriente 1" },
    { id: 6, name: "Natalia Vargas", phone: "3011234506", shift: "Mañana", route: "Ruta Oriente 2" },
    { id: 7, name: "Valentina Pérez", phone: "3011234507", shift: "Mañana", route: "Ruta Oeste 1" },
    { id: 8, name: "Juliana Díaz", phone: "3011234508", shift: "Mañana", route: "Ruta Oeste 2" },
    { id: 9, name: "Carolina Muñoz", phone: "3011234509", shift: "Mañana", route: "Ruta Centro 1" },
    { id: 10, name: "Alejandra Cruz", phone: "3011234510", shift: "Mañana", route: "Ruta Jamundí 1" },
  ],
  students: [
    { id: 1, name: "Sofía Martínez", school: "Colegio Bolívar", guardian: "Ana Martínez", route: "Ruta Norte 1" },
    { id: 2, name: "Juan Esteban López", school: "Colegio Bennett", guardian: "Carlos López", route: "Ruta Norte 2" },
    { id: 3, name: "Valentina Rojas", school: "Colegio Alemán", guardian: "Patricia Rojas", route: "Ruta Sur 1" },
    { id: 4, name: "Samuel García", school: "Colegio Bolívar", guardian: "María García", route: "Ruta Sur 2" },
    { id: 5, name: "Isabella Torres", school: "Colegio Jefferson", guardian: "Luis Torres", route: "Ruta Oriente 1" },
    { id: 6, name: "Matías Herrera", school: "Colegio Bennett", guardian: "Diana Herrera", route: "Ruta Oriente 2" },
    { id: 7, name: "Antonella Cruz", school: "Colegio Alemán", guardian: "Jorge Cruz", route: "Ruta Oeste 1" },
    { id: 8, name: "Gabriel Patiño", school: "Colegio Bolívar", guardian: "Natalia Patiño", route: "Ruta Oeste 2" },
    { id: 9, name: "Emma Gómez", school: "Colegio Jefferson", guardian: "Sandra Gómez", route: "Ruta Centro 1" },
    { id: 10, name: "Tomás Díaz", school: "Colegio Bennett", guardian: "Paola Díaz", route: "Ruta Jamundí 1" },
  ],
};

export const AdminProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("rutas-seguras-admin-data");
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem("rutas-seguras-admin-data", JSON.stringify(data));
  }, [data]);

  const addItem = (entity, item) => {
    setData((prev) => ({
      ...prev,
      [entity]: [...prev[entity], { ...item, id: Date.now() }],
    }));
  };

  const updateItem = (entity, id, updatedItem) => {
    setData((prev) => ({
      ...prev,
      [entity]: prev[entity].map((item) =>
        item.id === id ? { ...item, ...updatedItem } : item
      ),
    }));
  };

  const deleteItem = (entity, id) => {
    setData((prev) => ({
      ...prev,
      [entity]: prev[entity].filter((item) => item.id !== id),
    }));
  };

  return (
    <AdminContext.Provider value={{ data, addItem, updateItem, deleteItem }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);