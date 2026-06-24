from fastapi import FastAPI, UploadFile, File
from ultralytics import YOLO
import numpy as np
import cv2

app = FastAPI()

model = YOLO("yolov8n.pt")

CLASS_NAMES = {
    0: "person",
    24: "backpack",
    28: "suitcase",
}

@app.get("/")
def root():
    return {"message": "AI Service funcionando"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()

    npimg = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(npimg, cv2.IMREAD_COLOR)

    results = model(img)

    detections = []
    person_count = 0
    backpack_count = 0
    confidences = []

    for r in results:
        for box in r.boxes:
            class_id = int(box.cls)
            confidence = float(box.conf)

            label = CLASS_NAMES.get(class_id, f"class_{class_id}")

            detections.append({
                "class_id": class_id,
                "label": label,
                "confidence": round(confidence, 3)
            })

            confidences.append(confidence)

            if class_id == 0:
                person_count += 1
            if class_id == 24:
                backpack_count += 1

    if person_count == 0:
        occupancy = "vacío o sin ocupantes visibles"
        event = "vehículo aparentemente sin pasajeros"
    elif person_count <= 3:
        occupancy = "baja"
        event = "ocupación baja detectada"
    elif person_count <= 6:
        occupancy = "media"
        event = "ocupación media detectada"
    else:
        occupancy = "alta"
        event = "ocupación alta detectada"

    avg_confidence = round(sum(confidences) / len(confidences), 3) if confidences else 0.0

    return {
        "summary": {
            "persons_detected": person_count,
            "backpacks_detected": backpack_count,
            "occupancy_estimation": occupancy,
            "generated_event": event,
            "average_confidence": avg_confidence
        },
        "detections": detections
    }