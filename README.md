# 📰 신문 스크랩북

매일 읽는 신문의 좋은 내용들을 디지털로 스크랩하고, OCR과 AI를 활용하여 자동으로 분류하는 웹 애플리케이션입니다.

## ✨ 주요 기능

### 1단계 기능 (현재 구현됨)
- 📸 **이미지 업로드**: 신문 스크랩 사진을 업로드
- 🔍 **OCR 텍스트 추출**: Tesseract를 활용한 한글/영문 텍스트 자동 추출
- 🤖 **AI 자동 분류**: Claude API를 활용한 스마트 카테고리 분류
  - 0→1 제품 개발
  - 기존 제품 개선
  - Go-to-Market
  - RAG/AI 개념
  - 기술/개발
  - 비즈니스/전략
  - 일반
- 🏷️ **태그 시스템**: 자유로운 태그 추가 및 관리
- 🔎 **검색 기능**: 제목, 내용, 태그로 검색
- 📝 **메모 기능**: 각 스크랩에 개인 메모 추가
- 📱 **반응형 UI**: 모바일/데스크톱 모두 지원

### 2단계 계획 (향후 추가 예정)
- 🧠 **RAG 시스템**: 벡터 DB와 LLM을 활용한 스크랩 기반 Q&A
- 💬 **자연어 검색**: 질문으로 관련 스크랩 찾기
- 📊 **인사이트 생성**: 스크랩 데이터 기반 자동 요약 및 인사이트

## 🛠️ 기술 스택

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite
- **OCR**: Tesseract OCR
- **AI**: Anthropic Claude API
- **Storage**: 로컬 파일시스템

### Frontend
- **Framework**: React + Vite
- **HTTP Client**: Axios
- **Styling**: CSS3 (커스텀)

## 📋 사전 요구사항

### 필수
- Python 3.8+
- Node.js 16+
- pip
- npm

### 선택 (OCR 사용 시)
- Tesseract OCR

#### Tesseract 설치

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install tesseract-ocr tesseract-ocr-kor tesseract-ocr-eng
```

**macOS:**
```bash
brew install tesseract tesseract-lang
```

**Windows:**
1. [Tesseract GitHub](https://github.com/UB-Mannheim/tesseract/wiki)에서 설치 파일 다운로드
2. 설치 후 환경 변수 PATH에 추가

## 🚀 설치 및 실행

### 1. 저장소 클론
```bash
git clone <repository-url>
cd hyominkim22
```

### 2. Backend 설정

```bash
# Backend 디렉토리로 이동
cd backend

# Python 가상환경 생성 (권장)
python -m venv venv

# 가상환경 활성화
# Linux/macOS:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# 의존성 설치
pip install -r requirements.txt

# 환경 변수 설정
cp .env.example .env
# .env 파일을 열어서 필요한 설정 추가
```

#### .env 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# AI 자동 분류를 사용하려면 API 키 필요
ANTHROPIC_API_KEY=your_api_key_here

# 업로드 설정
UPLOAD_DIR=uploads
MAX_FILE_SIZE=10485760
```

**참고**:
- API 키가 없어도 기본 기능은 동작합니다 (키워드 기반 분류로 fallback)
- Anthropic API 키는 [https://console.anthropic.com/](https://console.anthropic.com/)에서 발급받을 수 있습니다

### 3. Frontend 설정

```bash
# 새 터미널 열기
cd frontend

# 의존성 설치
npm install
```

### 4. 실행

**Backend 실행** (터미널 1):
```bash
cd backend
python -m uvicorn app.main:app --reload
```
- Backend API: http://localhost:8000
- API 문서: http://localhost:8000/docs

**Frontend 실행** (터미널 2):
```bash
cd frontend
npm run dev
```
- Frontend: http://localhost:5173

## 📖 사용 방법

### 1. 스크랩 추가
1. "새 스크랩 추가" 탭 클릭
2. 신문 사진 업로드
3. 제목 입력 (필수)
4. 출처, 태그, 메모 입력 (선택)
5. OCR 자동 실행 체크박스 선택 (텍스트 추출)
6. 자동 분류 체크박스 선택 (AI 카테고리 분류)
7. "스크랩 추가" 버튼 클릭

### 2. 스크랩 검색 및 필터링
- 검색창: 제목, 내용, 태그로 검색
- 카테고리 필터: 특정 카테고리만 표시

### 3. 스크랩 상세보기
- 카드 클릭하여 상세 페이지 이동
- 추출된 텍스트 확인
- 메모 및 정보 수정
- OCR 재실행 / 재분류 가능

## 🎯 카테고리 설명

| 카테고리 | 설명 | 예시 키워드 |
|---------|------|-----------|
| **0→1 제품 개발** | 새로운 제품을 처음 만들 때 참고할 내용 | 신제품, MVP, 프로토타입, 혁신 |
| **기존 제품 개선** | 기존 제품/서비스 개선에 도움되는 내용 | 개선, 최적화, UX, 성능 |
| **Go-to-Market** | 시장 진출, 마케팅, 영업 전략 | 마케팅, 고객, 시장, 전략 |
| **RAG/AI 개념** | RAG, LLM, AI 기술 관련 개념 | RAG, LLM, AI, 벡터, 임베딩 |
| **기술/개발** | 개발, 기술, 아키텍처 관련 | 개발, 프로그래밍, 인프라 |
| **비즈니스/전략** | 비즈니스 모델, 전략, 경영 | 비즈니스, 전략, 투자 |
| **일반** | 위 카테고리에 속하지 않는 내용 | - |

## 📁 프로젝트 구조

```
hyominkim22/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI 앱
│   │   ├── database.py          # DB 설정
│   │   ├── models.py            # SQLAlchemy 모델
│   │   ├── schemas.py           # Pydantic 스키마
│   │   ├── routes/              # API 라우트
│   │   │   ├── scrapbook.py     # 스크랩북 CRUD
│   │   │   └── upload.py        # 업로드 API
│   │   └── services/            # 비즈니스 로직
│   │       ├── ocr.py           # OCR 서비스
│   │       └── classifier.py    # AI 분류 서비스
│   ├── uploads/                 # 업로드 이미지 저장
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/          # React 컴포넌트
│   │   │   ├── UploadForm.jsx
│   │   │   ├── ScrapbookList.jsx
│   │   │   ├── ScrapbookCard.jsx
│   │   │   └── ScrapbookDetail.jsx
│   │   ├── services/
│   │   │   └── api.js           # API 클라이언트
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── scrapbook.db                 # SQLite 데이터베이스
└── README.md
```

## 🔧 API 엔드포인트

### Scrapbook
- `GET /scrapbook/` - 스크랩 목록 조회 (검색, 필터링 지원)
- `GET /scrapbook/{id}` - 스크랩 상세 조회
- `PUT /scrapbook/{id}` - 스크랩 수정
- `DELETE /scrapbook/{id}` - 스크랩 삭제
- `POST /scrapbook/{id}/reclassify` - 재분류
- `GET /scrapbook/categories/list` - 카테고리 목록

### Upload
- `POST /upload/` - 스크랩 업로드 (이미지 + 메타데이터)
- `POST /upload/{id}/reocr` - OCR 재실행

### Health
- `GET /health` - 서버 상태 체크

자세한 API 문서: http://localhost:8000/docs

## 🐛 문제 해결

### OCR이 작동하지 않음
- Tesseract가 설치되어 있는지 확인
- 한글 언어팩이 설치되어 있는지 확인: `tesseract --list-langs`

### 자동 분류가 작동하지 않음
- `.env` 파일에 `ANTHROPIC_API_KEY`가 설정되어 있는지 확인
- API 키가 없으면 키워드 기반 분류로 동작 (정확도 낮음)

### CORS 오류
- Backend가 http://localhost:8000에서 실행 중인지 확인
- Frontend가 http://localhost:5173에서 실행 중인지 확인

## 🚧 향후 개발 계획

### Phase 2: RAG 시스템
- [ ] 벡터 DB 통합 (ChromaDB/Pinecone)
- [ ] 텍스트 임베딩 생성
- [ ] 자연어 질문 기반 검색
- [ ] LLM 기반 답변 생성
- [ ] 대화형 인터페이스

### Phase 3: 고급 기능
- [ ] 일정 기반 리마인더 (언제 다시 볼지 추천)
- [ ] 스크랩 간 연관성 분석
- [ ] 주제별 자동 요약
- [ ] 엑셀/PDF 내보내기
- [ ] 팀 공유 기능

## 📄 라이선스

MIT License

## 🙋 문의

프로젝트 관련 문의사항이나 제안이 있으시면 이슈를 남겨주세요!

---

**Made with ❤️ for newspaper lovers**
