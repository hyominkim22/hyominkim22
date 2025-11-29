import os
from typing import Optional
from anthropic import Anthropic


class ClassifierService:
    """Service for auto-classifying scrapbook entries using LLM"""

    # Predefined categories
    CATEGORIES = {
        "0to1_product": {
            "display": "0→1 제품 개발",
            "description": "새로운 제품을 처음 만들 때 참고할 내용",
            "keywords": ["신제품", "아이디어", "혁신", "창업", "스타트업", "MVP", "프로토타입"]
        },
        "improvement": {
            "display": "기존 제품 개선",
            "description": "기존 제품이나 서비스를 개선하는데 도움되는 내용",
            "keywords": ["개선", "최적화", "업그레이드", "리뉴얼", "UX", "성능", "효율"]
        },
        "gtm": {
            "display": "Go-to-Market",
            "description": "시장 진출, 마케팅, 영업 전략 관련 내용",
            "keywords": ["마케팅", "영업", "고객", "시장", "전략", "포지셔닝", "브랜딩", "홍보"]
        },
        "rag_concept": {
            "display": "RAG/AI 개념",
            "description": "RAG, LLM, AI 기술 관련 개념과 구현",
            "keywords": ["RAG", "LLM", "AI", "인공지능", "머신러닝", "벡터", "임베딩", "검색"]
        },
        "tech": {
            "display": "기술/개발",
            "description": "개발, 기술, 아키텍처 관련 내용",
            "keywords": ["개발", "프로그래밍", "아키텍처", "인프라", "데이터베이스", "API"]
        },
        "business": {
            "display": "비즈니스/전략",
            "description": "비즈니스 모델, 전략, 경영 관련 내용",
            "keywords": ["비즈니스", "전략", "경영", "매출", "수익", "투자", "경쟁"]
        },
        "general": {
            "display": "일반",
            "description": "특정 카테고리에 속하지 않는 일반적인 내용",
            "keywords": []
        }
    }

    def __init__(self):
        self.api_key = os.getenv("ANTHROPIC_API_KEY")
        self.client = Anthropic(api_key=self.api_key) if self.api_key else None

    def classify(self, content: str, title: Optional[str] = None) -> str:
        """
        Classify scrapbook content into categories

        Args:
            content: The text content to classify
            title: Optional title for additional context

        Returns:
            Category name (key from CATEGORIES)
        """
        # If no API key, fallback to keyword matching
        if not self.client:
            return self._classify_by_keywords(content, title)

        try:
            # Use Claude for classification
            return self._classify_with_llm(content, title)
        except Exception as e:
            print(f"LLM Classification error: {str(e)}")
            # Fallback to keyword matching
            return self._classify_by_keywords(content, title)

    def _classify_with_llm(self, content: str, title: Optional[str] = None) -> str:
        """Classify using Claude LLM"""

        # Build category description for prompt
        categories_desc = "\n".join([
            f"- {key}: {info['display']} - {info['description']}"
            for key, info in self.CATEGORIES.items()
        ])

        prompt = f"""다음 신문 스크랩 내용을 분석하여 가장 적절한 카테고리 하나를 선택해주세요.

제목: {title or '없음'}

내용:
{content[:1000]}  # Limit content length

카테고리 목록:
{categories_desc}

응답은 반드시 카테고리 키(key)만 반환해주세요. 예: 0to1_product, improvement, gtm, rag_concept, tech, business, general 중 하나"""

        message = self.client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=50,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        result = message.content[0].text.strip().lower()

        # Validate result is a valid category
        if result in self.CATEGORIES:
            return result

        # Fallback
        return self._classify_by_keywords(content, title)

    def _classify_by_keywords(self, content: str, title: Optional[str] = None) -> str:
        """Fallback classification using keyword matching"""

        text = f"{title or ''} {content}".lower()

        # Score each category
        scores = {}
        for cat_key, cat_info in self.CATEGORIES.items():
            if cat_key == "general":
                continue

            score = sum(1 for keyword in cat_info["keywords"] if keyword in text)
            if score > 0:
                scores[cat_key] = score

        # Return category with highest score, or 'general' if none match
        if scores:
            return max(scores, key=scores.get)

        return "general"

    @classmethod
    def get_category_info(cls, category_key: str) -> dict:
        """Get category information"""
        return cls.CATEGORIES.get(category_key, cls.CATEGORIES["general"])
