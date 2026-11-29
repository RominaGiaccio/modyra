from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, field_validator

ALLOWED_ITEMS = {"mood", "energy", "tiredness", "habits", "notes"}


class CheckInCreate(BaseModel):
    items: dict[str, bool]
    notes: str | None = None

    @field_validator("items")
    @classmethod
    def only_known_items(cls, value: dict[str, bool]) -> dict[str, bool]:
        unknown = set(value) - ALLOWED_ITEMS
        if unknown:
            raise ValueError(f"Unknown items: {', '.join(sorted(unknown))}")
        return value


class CheckInRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    check_in_date: date
    submitted_at: datetime
    items: dict[str, bool]
    notes: str | None
    created_at: datetime
