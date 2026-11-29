from datetime import date, datetime

from pydantic import BaseModel, ConfigDict


class CheckInCreate(BaseModel):
    items: dict[str, bool]
    notes: str | None = None


class CheckInRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    check_in_date: date
    submitted_at: datetime
    items: dict[str, bool]
    notes: str | None
    created_at: datetime
