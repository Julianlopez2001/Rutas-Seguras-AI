from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from sqlalchemy.orm import Session

from database import SessionLocal, engine, Base
from models import Route, Vehicle, Driver, Monitor, Student, AnalysisRecord

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class Detection(BaseModel):
    class_id: int
    label: str
    confidence: float


class Summary(BaseModel):
    persons_detected: int
    backpacks_detected: int
    occupancy_estimation: str
    generated_event: str
    average_confidence: float


class AnalysisRecordInput(BaseModel):
    filename: str
    summary: Summary
    detections: List[Detection]


class GenericItem(BaseModel):
    data: Dict[str, Any]


def seed_data(db: Session):
    if db.query(Route).count() == 0:
        db.add_all([
            Route(name="Ruta Norte 1", zone="Cali Norte", schedule="06:00 - 07:00", vehicle="KAL102", driver="Carlos Ramírez", monitor="Laura Gómez", students=18),
            Route(name="Ruta Norte 2", zone="Cali Norte", schedule="06:10 - 07:05", vehicle="KAL215", driver="Jorge Peña", monitor="María Torres", students=16),
            Route(name="Ruta Sur 1", zone="Cali Sur", schedule="06:00 - 07:10", vehicle="KAL318", driver="Andrés Lozano", monitor="Diana Ruiz", students=14),
            Route(name="Ruta Sur 2", zone="Cali Sur", schedule="06:15 - 07:20", vehicle="KAL421", driver="Miguel Castro", monitor="Paola Herrera", students=19),
            Route(name="Ruta Oriente 1", zone="Cali Oriente", schedule="06:05 - 07:00", vehicle="KAL534", driver="Luis Martínez", monitor="Sandra Rojas", students=12),
            Route(name="Ruta Oriente 2", zone="Cali Oriente", schedule="06:20 - 07:15", vehicle="KAL645", driver="Felipe Gómez", monitor="Natalia Vargas", students=15),
            Route(name="Ruta Oeste 1", zone="Cali Oeste", schedule="06:00 - 06:55", vehicle="KAL756", driver="Camilo Herrera", monitor="Valentina Pérez", students=13),
            Route(name="Ruta Oeste 2", zone="Cali Oeste", schedule="06:10 - 07:00", vehicle="KAL867", driver="Sebastián López", monitor="Juliana Díaz", students=17),
            Route(name="Ruta Centro 1", zone="Cali Centro", schedule="06:05 - 07:05", vehicle="KAL978", driver="Óscar Molina", monitor="Carolina Muñoz", students=11),
            Route(name="Ruta Jamundí 1", zone="Jamundí - Cali", schedule="05:50 - 07:10", vehicle="KAL189", driver="Daniel Patiño", monitor="Alejandra Cruz", students=20),
        ])

    if db.query(Vehicle).count() == 0:
        db.add_all([
            Vehicle(plate="KAL102", type="Bus escolar", capacity=25, status="Activo"),
            Vehicle(plate="KAL215", type="Bus escolar", capacity=24, status="Activo"),
            Vehicle(plate="KAL318", type="Van escolar", capacity=14, status="Activo"),
            Vehicle(plate="KAL421", type="Microbús", capacity=19, status="Activo"),
            Vehicle(plate="KAL534", type="Van escolar", capacity=15, status="Activo"),
            Vehicle(plate="KAL645", type="Bus escolar", capacity=25, status="Activo"),
            Vehicle(plate="KAL756", type="Microbús", capacity=19, status="Mantenimiento"),
            Vehicle(plate="KAL867", type="Bus escolar", capacity=26, status="Activo"),
            Vehicle(plate="KAL978", type="Van escolar", capacity=14, status="Activo"),
            Vehicle(plate="KAL189", type="Bus escolar", capacity=27, status="Activo"),
        ])

    if db.query(Driver).count() == 0:
        db.add_all([
            Driver(name="Carlos Ramírez", phone="3001234501", license="C2", route="Ruta Norte 1"),
            Driver(name="Jorge Peña", phone="3001234502", license="C2", route="Ruta Norte 2"),
            Driver(name="Andrés Lozano", phone="3001234503", license="C2", route="Ruta Sur 1"),
            Driver(name="Miguel Castro", phone="3001234504", license="C2", route="Ruta Sur 2"),
            Driver(name="Luis Martínez", phone="3001234505", license="C2", route="Ruta Oriente 1"),
            Driver(name="Felipe Gómez", phone="3001234506", license="C2", route="Ruta Oriente 2"),
            Driver(name="Camilo Herrera", phone="3001234507", license="C2", route="Ruta Oeste 1"),
            Driver(name="Sebastián López", phone="3001234508", license="C2", route="Ruta Oeste 2"),
            Driver(name="Óscar Molina", phone="3001234509", license="C2", route="Ruta Centro 1"),
            Driver(name="Daniel Patiño", phone="3001234510", license="C2", route="Ruta Jamundí 1"),
        ])

    if db.query(Monitor).count() == 0:
        db.add_all([
            Monitor(name="Laura Gómez", phone="3011234501", shift="Mañana", route="Ruta Norte 1"),
            Monitor(name="María Torres", phone="3011234502", shift="Mañana", route="Ruta Norte 2"),
            Monitor(name="Diana Ruiz", phone="3011234503", shift="Mañana", route="Ruta Sur 1"),
            Monitor(name="Paola Herrera", phone="3011234504", shift="Mañana", route="Ruta Sur 2"),
            Monitor(name="Sandra Rojas", phone="3011234505", shift="Mañana", route="Ruta Oriente 1"),
            Monitor(name="Natalia Vargas", phone="3011234506", shift="Mañana", route="Ruta Oriente 2"),
            Monitor(name="Valentina Pérez", phone="3011234507", shift="Mañana", route="Ruta Oeste 1"),
            Monitor(name="Juliana Díaz", phone="3011234508", shift="Mañana", route="Ruta Oeste 2"),
            Monitor(name="Carolina Muñoz", phone="3011234509", shift="Mañana", route="Ruta Centro 1"),
            Monitor(name="Alejandra Cruz", phone="3011234510", shift="Mañana", route="Ruta Jamundí 1"),
        ])

    if db.query(Student).count() == 0:
        db.add_all([
            Student(name="Sofía Martínez", school="Colegio Bolívar", guardian="Ana Martínez", route="Ruta Norte 1"),
            Student(name="Juan Esteban López", school="Colegio Bennett", guardian="Carlos López", route="Ruta Norte 2"),
            Student(name="Valentina Rojas", school="Colegio Alemán", guardian="Patricia Rojas", route="Ruta Sur 1"),
            Student(name="Samuel García", school="Colegio Bolívar", guardian="María García", route="Ruta Sur 2"),
            Student(name="Isabella Torres", school="Colegio Jefferson", guardian="Luis Torres", route="Ruta Oriente 1"),
            Student(name="Matías Herrera", school="Colegio Bennett", guardian="Diana Herrera", route="Ruta Oriente 2"),
            Student(name="Antonella Cruz", school="Colegio Alemán", guardian="Jorge Cruz", route="Ruta Oeste 1"),
            Student(name="Gabriel Patiño", school="Colegio Bolívar", guardian="Natalia Patiño", route="Ruta Oeste 2"),
            Student(name="Emma Gómez", school="Colegio Jefferson", guardian="Sandra Gómez", route="Ruta Centro 1"),
            Student(name="Tomás Díaz", school="Colegio Bennett", guardian="Paola Díaz", route="Ruta Jamundí 1"),
        ])

    db.commit()


@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    seed_data(db)
    db.close()


@app.get("/")
def root():
    return {"message": "Data Service funcionando con PostgreSQL"}


@app.get("/records")
def get_records(db: Session = Depends(get_db)):
    records = db.query(AnalysisRecord).order_by(AnalysisRecord.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "filename": r.filename,
            "summary": {
                "persons_detected": r.persons_detected,
                "backpacks_detected": r.backpacks_detected,
                "occupancy_estimation": r.occupancy_estimation,
                "generated_event": r.generated_event,
                "average_confidence": r.average_confidence,
            },
            "created_at": r.created_at.isoformat(),
        }
        for r in records
    ]


@app.post("/records")
def save_record(record: AnalysisRecordInput, db: Session = Depends(get_db)):
    new_record = AnalysisRecord(
        filename=record.filename,
        persons_detected=record.summary.persons_detected,
        backpacks_detected=record.summary.backpacks_detected,
        occupancy_estimation=record.summary.occupancy_estimation,
        generated_event=record.summary.generated_event,
        average_confidence=record.summary.average_confidence,
    )
    db.add(new_record)
    db.commit()
    db.refresh(new_record)

    return {
        "message": "Registro guardado correctamente",
        "record": {
            "id": new_record.id,
            "filename": new_record.filename,
            "created_at": new_record.created_at.isoformat(),
        },
    }


MODEL_MAP = {
    "routes": Route,
    "vehicles": Vehicle,
    "drivers": Driver,
    "monitors": Monitor,
    "students": Student,
}


@app.get("/admin/{entity}")
def get_admin_items(entity: str, db: Session = Depends(get_db)):
    model = MODEL_MAP.get(entity)
    if not model:
        return []

    items = db.query(model).all()
    result = []
    for item in items:
        item_dict = item.__dict__.copy()
        item_dict.pop("_sa_instance_state", None)
        result.append({k: v for k, v in item_dict.items() if not k.startswith("_")})
    return result


@app.post("/admin/{entity}")
def add_admin_item(entity: str, item: GenericItem, db: Session = Depends(get_db)):
    model = MODEL_MAP.get(entity)
    if not model:
        return {"error": "Entidad no válida"}

    new_item = model(**item.data)
    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    item_dict = new_item.__dict__.copy()
    item_dict.pop("_sa_instance_state", None)
    return item_dict


@app.put("/admin/{entity}/{item_id}")
def update_admin_item(entity: str, item_id: int, item: GenericItem, db: Session = Depends(get_db)):
    model = MODEL_MAP.get(entity)
    if not model:
        return {"error": "Entidad no válida"}

    existing = db.query(model).filter(model.id == item_id).first()
    if not existing:
        return {"error": "Item no encontrado"}

    for key, value in item.data.items():
        setattr(existing, key, value)

    db.commit()
    db.refresh(existing)

    item_dict = existing.__dict__.copy()
    item_dict.pop("_sa_instance_state", None)
    return item_dict


@app.delete("/admin/{entity}/{item_id}")
def delete_admin_item(entity: str, item_id: int, db: Session = Depends(get_db)):
    model = MODEL_MAP.get(entity)
    if not model:
        return {"error": "Entidad no válida"}

    existing = db.query(model).filter(model.id == item_id).first()
    if not existing:
        return {"error": "Item no encontrado"}

    db.delete(existing)
    db.commit()
    return {"message": "Item eliminado correctamente"}