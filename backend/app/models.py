from datetime import date, datetime

from sqlalchemy import (
    JSON,
    CheckConstraint,
    Date,
    DateTime,
    Integer,
    Text,
    UniqueConstraint,
    func,
    text,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class DailyCheckIn(Base):
    __tablename__ = "daily_check_ins"
    __table_args__ = (
        # One check-in per user per day.
        UniqueConstraint("user_id", "check_in_date", name="uq_user_date"),
        CheckConstraint("mood BETWEEN 1 AND 5", name="ck_mood_range"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    # Fixed to 1 until authentication is added.
    user_id: Mapped[int] = mapped_column(Integer, default=1, index=True)
    check_in_date: Mapped[date] = mapped_column(Date)
    submitted_at: Mapped[datetime] = mapped_column(DateTime)
    # Mood on a 1-5 scale.
    mood: Mapped[int] = mapped_column(Integer)
    # Other 1-5 scales keyed by catalog scale, e.g. {"energy": 4, "sleep": 3}.
    scales: Mapped[dict[str, int]] = mapped_column(JSON, server_default=text("'{}'"))
    # Checklist answers keyed by catalog item, e.g. {"gym": true, "walk": false}.
    items: Mapped[dict[str, bool]] = mapped_column(JSON)
    # Reflection fields, all optional.
    good_things: Mapped[str | None] = mapped_column(Text, nullable=True)
    bad_things: Mapped[str | None] = mapped_column(Text, nullable=True)
    improvements: Mapped[str | None] = mapped_column(Text, nullable=True)
    gratitude: Mapped[str | None] = mapped_column(Text, nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
