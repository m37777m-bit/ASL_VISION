import os

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException

load_dotenv()
app = FastAPI()


@app.get("/")
def root():
    return {"message": "ASL app backend running"}


@app.get("/health/db")
def check_database():
    database_url = os.getenv("DATABASE_URL")
    password = os.getenv("DB_PASSWORD")

    if not database_url or not password:
        raise HTTPException(status_code=503, detail="Database settings are missing.")

    try:
        with psycopg.connect(
            database_url, password=password, connect_timeout=5
        ) as connection:
            row = connection.execute("SELECT 1").fetchone()
    except psycopg.Error as error:
        raise HTTPException(
            status_code=503, detail="Database connection or query failed."
        ) from error

    return {"result": row[0]}