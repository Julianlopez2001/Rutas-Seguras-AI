# 🚍 Rutas Seguras AI

Plataforma inteligente para la gestión y monitoreo de rutas escolares, desarrollada con una arquitectura de microservicios. El sistema integra un módulo de análisis con visión computacional, servicios backend, base de datos PostgreSQL y una interfaz web administrativa.

## 🎯 Objetivo

Construir una solución tecnológica para apoyar el monitoreo operativo de rutas escolares, permitiendo gestionar información de vehículos, conductores, monitoras, estudiantes y registros de análisis generados por inteligencia artificial.

## 🧠 Funcionalidades principales

- Análisis de imágenes mediante YOLOv8 para detectar personas y elementos como morrales.
- Estimación básica de ocupación del vehículo a partir de detecciones visuales.
- Registro histórico de análisis en base de datos.
- Panel administrativo para gestionar rutas, vehículos, conductores, monitoras y estudiantes.
- Arquitectura modular basada en microservicios.
- Contenerización completa con Docker Compose.
- Manifiestos iniciales para despliegue en Kubernetes.

## 🏗️ Arquitectura

```text
Usuario / Navegador
        │
        ▼
Frontend React + Vite
        │
        ▼
API Gateway - FastAPI
   ┌────┴────┐
   ▼         ▼
AI Service   Data Service
YOLOv8       FastAPI + SQLAlchemy
   │         │
   └────┬────┘
        ▼
PostgreSQL
```

## 🛠️ Tecnologías utilizadas

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Python
- **IA / Visión Computacional:** YOLOv8, OpenCV, Ultralytics
- **Base de datos:** PostgreSQL, SQLAlchemy
- **DevOps:** Docker, Docker Compose
- **Cloud / Orquestación:** AWS, Kubernetes manifest files

## 📁 Estructura del proyecto

```text
rutas-seguras-ai/
├── ai-service/          # Servicio de inferencia con YOLOv8
├── api-gateway/         # Punto de entrada para el frontend
├── data-service/        # CRUD y persistencia en PostgreSQL
├── frontend/frontend/   # Interfaz web React + Vite
├── k8s/                 # Manifiestos Kubernetes
├── docker-compose.yml
└── README.md
```

## 🚀 Ejecución con Docker Compose

1. Clonar el repositorio:

```bash
git clone https://github.com/Julianlopez2001/rutas-seguras-ai.git
cd rutas-seguras-ai
```

2. Levantar los servicios:

```bash
docker compose up --build
```

3. Acceder a la aplicación:

```text
Frontend: http://localhost:5173
API Gateway: http://localhost:8000
AI Service: http://localhost:8001
Data Service: http://localhost:8002
PostgreSQL: localhost:5432
```

## 🔎 Endpoints principales

| Servicio | Endpoint | Descripción |
|---|---|---|
| API Gateway | `POST /analyze` | Envía una imagen al servicio de IA y guarda el resultado |
| AI Service | `POST /predict` | Ejecuta inferencia con YOLOv8 |
| Data Service | `/records` | Consulta y registro de análisis |
| Data Service | `/admin/routes` | Gestión de rutas |
| Data Service | `/admin/vehicles` | Gestión de vehículos |
| Data Service | `/admin/drivers` | Gestión de conductores |
| Data Service | `/admin/monitors` | Gestión de monitoras |
| Data Service | `/admin/students` | Gestión de estudiantes |

## 📊 Resultados esperados

El sistema permite cargar imágenes, procesarlas mediante un modelo YOLOv8 y generar métricas como número de personas detectadas, morrales detectados, confianza promedio y estimación de ocupación. Además, conserva los registros de análisis en PostgreSQL para consulta posterior.

## 📌 Estado del proyecto

Proyecto académico desarrollado como solución integral de IA aplicada, microservicios, base de datos, Docker y despliegue cloud.

## 👨‍💻 Autor

**Julián David López Ramos**  
Ingeniero Mecatrónico | Especialista en Inteligencia Artificial  
GitHub: [Julianlopez2001](https://github.com/Julianlopez2001)
