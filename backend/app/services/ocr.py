import pytesseract
from PIL import Image
import os


class OCRService:
    """Service for OCR text extraction"""

    @staticmethod
    def extract_text(image_path: str, lang: str = 'kor+eng') -> str:
        """
        Extract text from image using Tesseract OCR

        Args:
            image_path: Path to the image file
            lang: Language for OCR (default: Korean + English)

        Returns:
            Extracted text as string
        """
        try:
            if not os.path.exists(image_path):
                raise FileNotFoundError(f"Image not found: {image_path}")

            # Open image
            image = Image.open(image_path)

            # Extract text
            text = pytesseract.image_to_string(image, lang=lang)

            return text.strip()

        except Exception as e:
            print(f"OCR Error: {str(e)}")
            return ""

    @staticmethod
    def is_tesseract_available() -> bool:
        """Check if Tesseract is installed"""
        try:
            pytesseract.get_tesseract_version()
            return True
        except:
            return False
