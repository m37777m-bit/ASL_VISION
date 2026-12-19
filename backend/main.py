from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"message": "ASL app backend running"}