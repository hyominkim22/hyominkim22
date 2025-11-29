from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models import Scrapbook, Category
from ..schemas import ScrapbookResponse, ScrapbookUpdate, CategoryResponse
from ..services import ClassifierService

router = APIRouter(prefix="/scrapbook", tags=["scrapbook"])


@router.get("/", response_model=List[ScrapbookResponse])
def get_scrapbooks(
    skip: int = 0,
    limit: int = 100,
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get all scrapbook entries with optional filtering"""
    query = db.query(Scrapbook)

    # Filter by category
    if category:
        query = query.filter(Scrapbook.category == category)

    # Search in title, content, tags
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Scrapbook.title.like(search_term)) |
            (Scrapbook.content.like(search_term)) |
            (Scrapbook.tags.like(search_term)) |
            (Scrapbook.notes.like(search_term))
        )

    # Order by most recent first
    query = query.order_by(Scrapbook.created_at.desc())

    return query.offset(skip).limit(limit).all()


@router.get("/{scrapbook_id}", response_model=ScrapbookResponse)
def get_scrapbook(scrapbook_id: int, db: Session = Depends(get_db)):
    """Get a single scrapbook entry"""
    scrapbook = db.query(Scrapbook).filter(Scrapbook.id == scrapbook_id).first()
    if not scrapbook:
        raise HTTPException(status_code=404, detail="Scrapbook entry not found")
    return scrapbook


@router.put("/{scrapbook_id}", response_model=ScrapbookResponse)
def update_scrapbook(
    scrapbook_id: int,
    scrapbook_update: ScrapbookUpdate,
    db: Session = Depends(get_db)
):
    """Update a scrapbook entry"""
    scrapbook = db.query(Scrapbook).filter(Scrapbook.id == scrapbook_id).first()
    if not scrapbook:
        raise HTTPException(status_code=404, detail="Scrapbook entry not found")

    # Update only provided fields
    update_data = scrapbook_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(scrapbook, field, value)

    db.commit()
    db.refresh(scrapbook)
    return scrapbook


@router.delete("/{scrapbook_id}")
def delete_scrapbook(scrapbook_id: int, db: Session = Depends(get_db)):
    """Delete a scrapbook entry"""
    scrapbook = db.query(Scrapbook).filter(Scrapbook.id == scrapbook_id).first()
    if not scrapbook:
        raise HTTPException(status_code=404, detail="Scrapbook entry not found")

    db.delete(scrapbook)
    db.commit()
    return {"message": "Scrapbook entry deleted successfully"}


@router.get("/categories/list", response_model=List[dict])
def get_categories():
    """Get all available categories"""
    classifier = ClassifierService()
    return [
        {
            "key": key,
            "display_name": info["display"],
            "description": info["description"]
        }
        for key, info in classifier.CATEGORIES.items()
    ]


@router.post("/{scrapbook_id}/reclassify", response_model=ScrapbookResponse)
def reclassify_scrapbook(scrapbook_id: int, db: Session = Depends(get_db)):
    """Re-run auto-classification on a scrapbook entry"""
    scrapbook = db.query(Scrapbook).filter(Scrapbook.id == scrapbook_id).first()
    if not scrapbook:
        raise HTTPException(status_code=404, detail="Scrapbook entry not found")

    if not scrapbook.content:
        raise HTTPException(status_code=400, detail="No content to classify")

    classifier = ClassifierService()
    category = classifier.classify(scrapbook.content, scrapbook.title)
    scrapbook.category = category

    db.commit()
    db.refresh(scrapbook)
    return scrapbook
