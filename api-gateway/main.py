from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

AI_SERVICE_URL = "http://ai-service:8001/predict"
DATA_SERVICE_URL = "http://data-service:8002/records"

@app.get("/")
def root():
    return {"message": "API Gateway funcionando"}

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    file_bytes = await file.read()

    files = {"file": (file.filename, file_bytes, file.content_type)}
    ai_response = requests.post(AI_SERVICE_URL, files=files)
    ai_result = ai_response.json()

    payload = {
        "filename": file.filename,
        "summary": ai_result["summary"],
        "detections": ai_result["detections"]
    }

    data_response = requests.post(DATA_SERVICE_URL, json=payload)

    return {
        "analysis": ai_result,
        "saved_record": data_response.json()
    }