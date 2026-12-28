import os
from typing import Annotated

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, StringConstraints

from dictionary import build_dictionary
from starter_vocabulary import STARTER_TOPICS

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


@app.get("/dictionary")
def get_dictionary(q: str = "", topic: str = ""):
    try:
        with connect_to_database() as connection:
            rows = connection.execute(
                "SELECT to_jsonb(signs) FROM public.signs ORDER BY id"
            ).fetchall()
    except psycopg.Error as error:
        raise HTTPException(status_code=503, detail="Could not load dictionary.") from error

    return build_dictionary((sign for (sign,) in rows), q, topic)


@app.get("/dictionary/topics")
def get_dictionary_topics():
    return list(STARTER_TOPICS)


class VocabularySuggestion(BaseModel):
    suggestion: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
    notes: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] = ""


@app.post("/dictionary/suggestions", status_code=201)
def submit_vocabulary_suggestion(request: VocabularySuggestion):
    try:
        with connect_to_database() as connection:
            connection.execute(
                "INSERT INTO public.vocabulary_suggestions (suggestion, notes) VALUES (%s, %s)",
                (request.suggestion, request.notes),
            )
    except psycopg.Error as error:
        raise HTTPException(status_code=503, detail="Could not save the suggestion.") from error

    return {"message": "Suggestion received."}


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
