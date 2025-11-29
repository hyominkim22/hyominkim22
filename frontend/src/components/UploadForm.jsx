import { useState } from 'react';
import { uploadAPI } from '../services/api';

export default function UploadForm({ onUploadSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    source: '',
    tags: '',
    notes: '',
    auto_ocr: true,
    auto_classify: true,
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    // Create preview
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !formData.title) {
      alert('제목과 이미지는 필수입니다.');
      return;
    }

    setUploading(true);

    const data = new FormData();
    data.append('file', file);
    data.append('title', formData.title);
    data.append('source', formData.source);
    data.append('tags', formData.tags);
    data.append('notes', formData.notes);
    data.append('auto_ocr', formData.auto_ocr);
    data.append('auto_classify', formData.auto_classify);

    try {
      const response = await uploadAPI.upload(data);
      alert('스크랩이 성공적으로 추가되었습니다!');

      // Reset form
      setFormData({
        title: '',
        source: '',
        tags: '',
        notes: '',
        auto_ocr: true,
        auto_classify: true,
      });
      setFile(null);
      setPreview(null);

      if (onUploadSuccess) {
        onUploadSuccess(response.data);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-form">
      <h2>새 스크랩 추가</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>이미지 *</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            required
          />
          {preview && (
            <div className="image-preview">
              <img src={preview} alt="Preview" />
            </div>
          )}
        </div>

        <div className="form-group">
          <label>제목 *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="스크랩 제목"
          />
        </div>

        <div className="form-group">
          <label>출처</label>
          <input
            type="text"
            name="source"
            value={formData.source}
            onChange={handleInputChange}
            placeholder="신문명 (예: 조선일보)"
          />
        </div>

        <div className="form-group">
          <label>태그</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            placeholder="쉼표로 구분 (예: 기술, AI, 스타트업)"
          />
        </div>

        <div className="form-group">
          <label>메모</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="추가 메모"
            rows="3"
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="auto_ocr"
              checked={formData.auto_ocr}
              onChange={handleInputChange}
            />
            OCR 자동 실행 (텍스트 추출)
          </label>
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="auto_classify"
              checked={formData.auto_classify}
              onChange={handleInputChange}
            />
            자동 분류
          </label>
        </div>

        <button type="submit" disabled={uploading} className="submit-btn">
          {uploading ? '업로드 중...' : '스크랩 추가'}
        </button>
      </form>
    </div>
  );
}
