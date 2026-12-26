import os

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "ASL app backend running"}


def connect_to_database():
    database_url = os.getenv("DATABASE_URL")
    password = os.getenv("DB_PASSWORD")

    if not database_url or not password:
        raise HTTPException(status_code=503, detail="Database settings are missing.")

    return psycopg.connect(database_url, password=password, connect_timeout=5)


@app.get("/health/db")
def check_database():
    try:
        with connect_to_database() as connection:
            row = connection.execute("SELECT current_database()").fetchone()
    except psycopg.Error as error:
        raise HTTPException(
            status_code=503, detail="Database connection or query failed."
        ) from error

    return {"database": row[0]}

@app.get("/signs")
def get_signs():
    try:
        with connect_to_database() as connection:
            rows = connection.execute(
                """
                SELECT id, label, video_source_url, video_creator, video_license_url
                FROM signs
                ORDER BY id
                """
            ).fetchall()
    except psycopg.Error as error:
        raise HTTPException(status_code=503, detail="Could not load signs.") from error

    signs = []

    for sign_id, label, video_url, creator, license_url in rows:
        signs.append({
            "id": sign_id,
            "label": label,
            "video_source_url": video_url,
            "video_creator": creator,
            "video_license_url": license_url,
        })

    return signs


@app.get("/signs/search")
def search_signs(q: str = Query(min_length=1)):
    try:
        with connect_to_database() as connection:
            rows = connection.execute(
                """
                SELECT id, label, video_source_url, video_creator, video_license_url
                FROM signs
                WHERE label ILIKE %s
                ORDER BY label
                """,
                (f"%{q}%",),
            ).fetchall()
    except psycopg.Error as error:
        raise HTTPException(status_code=503, detail="Search failed.") from error

    signs = []

    for sign_id, label, video_url, creator, license_url in rows:
        signs.append({
            "id": sign_id,
            "label": label,
            "video_source_url": video_url,
            "video_creator": creator,
            "video_license_url": license_url,
        })

    return signs