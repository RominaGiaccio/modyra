from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.catalog import ITEM_KEYS, SCALE_KEYS, SCALE_MAX, SCALE_MIN

TEXT_MAX_LENGTH = 2000


class CheckInCreate(BaseModel):
    mood: int = Field(ge=SCALE_MIN, le=SCALE_MAX)
    scales: dict[str, int] = Field(default_factory=dict)
    items: dict[str, bool] = Field(default_factory=dict)
    good_things: str | None = Field(default=None, max_length=TEXT_MAX_LENGTH)
    bad_things: str | None = Field(default=None, max_length=TEXT_MAX_LENGTH)
    improvements: str | None = Field(default=None, max_length=TEXT_MAX_LENGTH)
    gratitude: str | None = Field(default=None, max_length=TEXT_MAX_LENGTH)
    notes: str | None = Field(default=None, max_length=TEXT_MAX_LENGTH)

    @field_validator("scales")
    @classmethod
    def only_known_scales(cls, value: dict[str, int]) -> dict[str, int]:
        unknown = set(value) - SCALE_KEYS
        if unknown:
            raise ValueError(f"Unknown scales: {', '.join(sorted(unknown))}")
        out_of_range = [k for k, v in value.items() if not SCALE_MIN <= v <= SCALE_MAX]
        if out_of_range:
            raise ValueError(
                f"Scale values must be between {SCALE_MIN} and {SCALE_MAX}: "
                f"{', '.join(sorted(out_of_range))}"
            )
        return value

    @field_validator("items")
    @classmethod
    def only_known_items(cls, value: dict[str, bool]) -> dict[str, bool]:
        unknown = set(value) - ITEM_KEYS
        if unknown:
            raise ValueError(f"Unknown items: {', '.join(sorted(unknown))}")
        return value


class CheckInRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    check_in_date: date
    submitted_at: datetime
    mood: int
    scales: dict[str, int]
    items: dict[str, bool]
    good_things: str | None
    bad_things: str | None
    improvements: str | None
    gratitude: str | None
    notes: str | None
    created_at: datetime


class CatalogItem(BaseModel):
    key: str
    label: str


class CatalogScale(BaseModel):
    key: str
    label: str
    levels: list[str]


class CatalogCategory(BaseModel):
    key: str
    label: str
    scales: list[CatalogScale]
    items: list[CatalogItem]


class Catalog(BaseModel):
    mood: CatalogScale
    categories: list[CatalogCategory]
