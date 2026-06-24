import time
import psycopg2
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:postgres@postgres:5432/rutasegura"
)

while True:
    try:
        conn = psycopg2.connect(DATABASE_URL)
        conn.close()
        print("PostgreSQL listo ✅")
        break
    except psycopg2.OperationalError:
        print("Esperando PostgreSQL...")
        time.sleep(2)