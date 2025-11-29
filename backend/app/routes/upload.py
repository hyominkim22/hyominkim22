from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
import os
import shutil
from datetime import datetime
from typing import Optional
from ..database import get_db
from ..models import Scrapbook
from ..schemas import ScrapbookResponse
from ..services import OCRService, ClassifierService

router = APIRouter(prefix="/upload", tags=["upload"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/", response_model=ScrapbookResponse)
async def upload_scrapbook(
    file: UploadFile = File(...),
    title: str = Form(...),
    source: Optional[str] = Form(None),
    tags: Optional[str] = Form(None),
    notes: Optional[str] = Form(None),
    auto_ocr: bool = Form(True),
    auto_classify: bool = Form(True),
    db: Session = Depends(get_db)
):
    """
    Upload a new scrapbook entry with image

    - **file**: Image file (JPG, PNG, etc.)
    - **title**: Title of the scrapbook entry
    - **source**: Source newspaper/publication name
    - **tags**: Comma-separated tags
    - **notes**: Additional notes
    - **auto_ocr**: Automatically extract text using OCR (default: True)
    - **auto_classify**: Automatically classify the entry (default: True)
    """

    # Validate file type
    allowed_extensions = {".jpg", ".jpeg", ".png", ".gif", ".bmp", ".tiff"}
    file_ext = os.path.splitext(file.filename)[1].lower()
    if file_ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed: {', '.join(allowed_extensions)}"
        )

    # Generate unique filename
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{timestamp}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    # Save file
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    # Extract text with OCR if enabled
    content = None
    if auto_ocr:
        ocr_service = OCRService()
        if ocr_service.is_tesseract_available():
            content = ocr_service.extract_text(file_path)
        else:
            print("Warning: Tesseract not available, skipping OCR")

    # Auto-classify if enabled and content exists
    category = None
    if auto_classify and content:
        classifier = ClassifierService()
        category = classifier.classify(content, title)

    # Create scrapbook entry
    scrapbook = Scrapbook(
        title=title,
        content=content,
        image_path=file_path,
        source=source,
        category=category,
        tags=tags,
        notes=notes
    )

    db.add(scrapbook)
    db.commit()
    db.refresh(scrapbook)

    return scrapbook


@router.post("/{scrapbook_id}/reocr", response_model=ScrapbookResponse)
def rerun_ocr(scrapbook_id: int, db: Session = Depends(get_db)):
    """Re-run OCR on an existing scrapbook entry"""
    scrapbook = db.query(Scrapbook).filter(Scrapbook.id == scrapbook_id).first()
    if not scrapbook:
        raise HTTPException(status_code=404, detail="Scrapbook entry not found")

    if not os.path.exists(scrapbook.image_path):
        raise HTTPException(status_code=404, detail="Image file not found")

    ocr_service = OCRService()
    if not ocr_service.is_tesseract_available():
        raise HTTPException(status_code=503, detail="OCR service not available")

    content = ocr_service.extract_text(scrapbook.image_path)
    scrapbook.content = content

    # Re-classify if content changed
    if content:
        classifier = ClassifierService()
        scrapbook.category = classifier.classify(content, scrapbook.title)

    db.commit()
    db.refresh(scrapbook)
    return scrapbook
