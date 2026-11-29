from datetime import date, datetime

from sqlalchemy import JSON, Date, DateTime, Integer, Text, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class DailyCheckIn(Base):
    __tablename__ = "daily_check_ins"
    # One check-in per user per day.
    __table_args__ = (UniqueConstraint("user_id", "check_in_date", name="uq_user_date"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    # Fixed to 1 until authentication is added.
    user_id: Mapped[int] = mapped_column(Integer, default=1, index=True)
    check_in_date: Mapped[date] = mapped_column(Date)
    submitted_at: Mapped[datetime] = mapped_column(DateTime)
    # Checked items, e.g. {"mood": true, "energy": false, "tiredness": true, ...}
    items: Mapped[dict[str, bool]] = mapped_column(JSON)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
