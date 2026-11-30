from fastapi import APIRouter

from app.catalog import CATEGORIES, MOOD_SCALE
from app.schemas import Catalog

router = APIRouter(tags=["catalog"])


@router.get("/check-in-catalog", response_model=Catalog)
def get_catalog():
    return {"mood": MOOD_SCALE, "categories": CATEGORIES}
