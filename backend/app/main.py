from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models  # noqa: F401  (registers the tables on Base)
from app.database import Base, engine
from app.routers import catalog, check_ins


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Create the SQLite file and tables on startup if they do not exist.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Modyra API",
    description="API for Modyra, an AI-powered personal check-in app.",
    version="0.1.0",
    lifespan=lifespan,
)

origins = [  
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(  
    CORSMiddleware,  
    allow_origins=origins,  
    allow_credentials=True, 
    allow_methods=["*"],  
    allow_headers=["*"], 
)

app.include_router(check_ins.router)
app.include_router(catalog.router)


@app.get("/")
def read_root():
    return {"message": "Welcome to Modyra API"}


@app.get("/health")
def health_check():
    return {"status": "ok"}