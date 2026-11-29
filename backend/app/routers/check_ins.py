from datetime import date, datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import DailyCheckIn
from app.schemas import CheckInCreate, CheckInRead

router = APIRouter(prefix="/daily-check-ins", tags=["daily check-ins"])

# Fixed until authentication is added; replace with the logged-in user then.
CURRENT_USER_ID = 1

ALREADY_SUBMITTED = "A check-in for today has already been submitted."


def _get_today(db: Session) -> DailyCheckIn | None:
    return db.scalar(
        select(DailyCheckIn).where(
            DailyCheckIn.user_id == CURRENT_USER_ID,
            DailyCheckIn.check_in_date == date.today(),
        )
    )


@router.post("", response_model=CheckInRead, status_code=status.HTTP_201_CREATED)
def create_check_in(payload: CheckInCreate, db: Session = Depends(get_db)):
    if _get_today(db) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, ALREADY_SUBMITTED)

    check_in = DailyCheckIn(
        user_id=CURRENT_USER_ID,
        check_in_date=date.today(),
        submitted_at=datetime.now(),
        items=payload.items,
        notes=payload.notes,
    )
    db.add(check_in)
    try:
        db.commit()
    except IntegrityError:
        # Two simultaneous requests: the unique constraint caught the duplicate.
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, ALREADY_SUBMITTED)
    db.refresh(check_in)
    return check_in


# Declared before any route with a path parameter so "today" is not parsed as an id.
@router.get("/today", response_model=CheckInRead)
def get_today_check_in(db: Session = Depends(get_db)):
    check_in = _get_today(db)
    if check_in is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No check-in submitted today.")
    return check_in


@router.get("", response_model=list[CheckInRead])
def list_check_ins(db: Session = Depends(get_db)):
    return db.scalars(
        select(DailyCheckIn)
        .where(DailyCheckIn.user_id == CURRENT_USER_ID)
        .order_by(DailyCheckIn.check_in_date.desc())
    ).all()
