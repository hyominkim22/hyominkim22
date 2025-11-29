from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class ScrapbookBase(BaseModel):
    title: str
    content: Optional[str] = None
    source: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[str] = None
    notes: Optional[str] = None


class ScrapbookCreate(ScrapbookBase):
    image_path: str


class ScrapbookUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    source: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[str] = None
    notes: Optional[str] = None


class ScrapbookResponse(ScrapbookBase):
    id: int
    image_path: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class CategoryBase(BaseModel):
    name: str
    display_name: str
    description: Optional[str] = None
    keywords: Optional[str] = None


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(CategoryBase):
    id: int

    model_config = ConfigDict(from_attributes=True)


class OCRRequest(BaseModel):
    image_path: str


class ClassifyRequest(BaseModel):
    content: str
    title: Optional[str] = None
