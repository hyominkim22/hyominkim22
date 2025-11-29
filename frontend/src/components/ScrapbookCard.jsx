import { useState } from 'react';

const CATEGORY_LABELS = {
  '0to1_product': '0→1 제품 개발',
  'improvement': '기존 제품 개선',
  'gtm': 'Go-to-Market',
  'rag_concept': 'RAG/AI 개념',
  'tech': '기술/개발',
  'business': '비즈니스/전략',
  'general': '일반',
};

export default function ScrapbookCard({ scrapbook, onClick, onDelete }) {
  const [showFullContent, setShowFullContent] = useState(false);

  const getCategoryLabel = (category) => {
    return CATEGORY_LABELS[category] || category || '미분류';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
  };

  const truncateContent = (content, maxLength = 150) => {
    if (!content) return '';
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('정말 삭제하시겠습니까?')) {
      onDelete(scrapbook.id);
    }
  };

  return (
    <div className="scrapbook-card" onClick={onClick}>
      <div className="card-image">
        <img
          src={`http://localhost:8000/${scrapbook.image_path}`}
          alt={scrapbook.title}
        />
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3>{scrapbook.title}</h3>
          {scrapbook.category && (
            <span className={`category-badge ${scrapbook.category}`}>
              {getCategoryLabel(scrapbook.category)}
            </span>
          )}
        </div>

        {scrapbook.source && (
          <p className="source">출처: {scrapbook.source}</p>
        )}

        {scrapbook.content && (
          <p className="content-preview">
            {truncateContent(scrapbook.content)}
          </p>
        )}

        {scrapbook.tags && (
          <div className="tags">
            {scrapbook.tags.split(',').map((tag, idx) => (
              <span key={idx} className="tag">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        <div className="card-footer">
          <span className="date">{formatDate(scrapbook.created_at)}</span>
          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  );
}
