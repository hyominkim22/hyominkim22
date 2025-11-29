from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from .database import Base


class Scrapbook(Base):
    """Scrapbook entry model"""
    __tablename__ = "scrapbooks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=True)  # OCR extracted text
    image_path = Column(String(500), nullable=False)
    source = Column(String(100), nullable=True)  # Newspaper name
    category = Column(String(50), nullable=True)  # Auto-classified category
    tags = Column(String(500), nullable=True)  # Comma-separated tags
    notes = Column(Text, nullable=True)  # User notes
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Category(Base):
    """Predefined categories for classification"""
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False)
    display_name = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    keywords = Column(Text, nullable=True)  # Keywords for classification hints
