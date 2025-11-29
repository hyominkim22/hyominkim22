import { useState } from 'react';
import { scrapbookAPI, uploadAPI } from '../services/api';

const CATEGORY_LABELS = {
  '0to1_product': '0→1 제품 개발',
  'improvement': '기존 제품 개선',
  'gtm': 'Go-to-Market',
  'rag_concept': 'RAG/AI 개념',
  'tech': '기술/개발',
  'business': '비즈니스/전략',
  'general': '일반',
};

export default function ScrapbookDetail({ scrapbook, onClose, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: scrapbook.title,
    source: scrapbook.source || '',
    tags: scrapbook.tags || '',
    notes: scrapbook.notes || '',
    category: scrapbook.category || '',
  });
  const [processing, setProcessing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdate = async () => {
    setProcessing(true);
    try {
      const response = await scrapbookAPI.update(scrapbook.id, formData);
      onUpdate(response.data);
      setEditing(false);
    } catch (error) {
      console.error('Failed to update scrapbook:', error);
      alert('수정 중 오류가 발생했습니다.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReclassify = async () => {
    if (!scrapbook.content) {
      alert('분류할 텍스트 내용이 없습니다.');
      return;
    }

    setProcessing(true);
    try {
      const response = await scrapbookAPI.reclassify(scrapbook.id);
      onUpdate(response.data);
      alert('재분류가 완료되었습니다!');
    } catch (error) {
      console.error('Failed to reclassify:', error);
      alert('재분류 중 오류가 발생했습니다.');
    } finally {
      setProcessing(false);
    }
  };

  const handleRerunOCR = async () => {
    setProcessing(true);
    try {
      const response = await uploadAPI.rerunOCR(scrapbook.id);
      onUpdate(response.data);
      alert('OCR이 완료되었습니다!');
    } catch (error) {
      console.error('Failed to rerun OCR:', error);
      alert('OCR 실행 중 오류가 발생했습니다.');
    } finally {
      setProcessing(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR');
  };

  return (
    <div className="scrapbook-detail">
      <div className="detail-header">
        <button onClick={onClose} className="back-btn">
          ← 목록으로
        </button>
        <div className="actions">
          {!editing && (
            <>
              <button onClick={() => setEditing(true)} className="edit-btn">
                수정
              </button>
              <button onClick={handleReclassify} disabled={processing} className="action-btn">
                재분류
              </button>
              <button onClick={handleRerunOCR} disabled={processing} className="action-btn">
                OCR 재실행
              </button>
              <button onClick={onDelete} className="delete-btn">
                삭제
              </button>
            </>
          )}
        </div>
      </div>

      <div className="detail-content">
        <div className="image-section">
          <img
            src={`http://localhost:8000/${scrapbook.image_path}`}
            alt={scrapbook.title}
          />
        </div>

        <div className="info-section">
          {editing ? (
            <div className="edit-form">
              <div className="form-group">
                <label>제목</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>출처</label>
                <input
                  type="text"
                  name="source"
                  value={formData.source}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>카테고리</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="">선택 안함</option>
                  {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>태그</label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>메모</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button onClick={handleUpdate} disabled={processing}>
                  저장
                </button>
                <button onClick={() => setEditing(false)}>취소</button>
              </div>
            </div>
          ) : (
            <>
              <h1>{scrapbook.title}</h1>

              {scrapbook.category && (
                <div className="category-info">
                  <span className={`category-badge ${scrapbook.category}`}>
                    {CATEGORY_LABELS[scrapbook.category] || scrapbook.category}
                  </span>
                </div>
              )}

              {scrapbook.source && (
                <p className="source">
                  <strong>출처:</strong> {scrapbook.source}
                </p>
              )}

              {scrapbook.tags && (
                <div className="tags">
                  <strong>태그:</strong>{' '}
                  {scrapbook.tags.split(',').map((tag, idx) => (
                    <span key={idx} className="tag">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}

              {scrapbook.content && (
                <div className="content-section">
                  <h3>추출된 텍스트</h3>
                  <p className="content">{scrapbook.content}</p>
                </div>
              )}

              {scrapbook.notes && (
                <div className="notes-section">
                  <h3>메모</h3>
                  <p>{scrapbook.notes}</p>
                </div>
              )}

              <div className="metadata">
                <p>
                  <strong>등록일:</strong> {formatDate(scrapbook.created_at)}
                </p>
                {scrapbook.updated_at && (
                  <p>
                    <strong>수정일:</strong> {formatDate(scrapbook.updated_at)}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
