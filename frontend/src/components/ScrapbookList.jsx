import { useState, useEffect } from 'react';
import { scrapbookAPI } from '../services/api';
import ScrapbookCard from './ScrapbookCard';
import ScrapbookDetail from './ScrapbookDetail';

export default function ScrapbookList({ refreshTrigger }) {
  const [scrapbooks, setScrapbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedScrapbook, setSelectedScrapbook] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadScrapbooks();
  }, [filters, refreshTrigger]);

  const loadCategories = async () => {
    try {
      const response = await scrapbookAPI.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const loadScrapbooks = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.search) params.search = filters.search;

      const response = await scrapbookAPI.getAll(params);
      setScrapbooks(response.data);
    } catch (error) {
      console.error('Failed to load scrapbooks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await scrapbookAPI.delete(id);
      setScrapbooks(scrapbooks.filter((s) => s.id !== id));
    } catch (error) {
      console.error('Failed to delete scrapbook:', error);
      alert('삭제 중 오류가 발생했습니다.');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  if (selectedScrapbook) {
    return (
      <ScrapbookDetail
        scrapbook={selectedScrapbook}
        onClose={() => setSelectedScrapbook(null)}
        onUpdate={(updated) => {
          setScrapbooks(
            scrapbooks.map((s) => (s.id === updated.id ? updated : s))
          );
          setSelectedScrapbook(updated);
        }}
        onDelete={() => {
          handleDelete(selectedScrapbook.id);
          setSelectedScrapbook(null);
        }}
      />
    );
  }

  return (
    <div className="scrapbook-list">
      <div className="filters">
        <input
          type="text"
          name="search"
          placeholder="검색..."
          value={filters.search}
          onChange={handleFilterChange}
          className="search-input"
        />

        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
          className="category-select"
        >
          <option value="">모든 카테고리</option>
          {categories.map((cat) => (
            <option key={cat.key} value={cat.key}>
              {cat.display_name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">로딩 중...</div>
      ) : scrapbooks.length === 0 ? (
        <div className="empty-state">
          <p>스크랩이 없습니다. 첫 스크랩을 추가해보세요!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {scrapbooks.map((scrapbook) => (
            <ScrapbookCard
              key={scrapbook.id}
              scrapbook={scrapbook}
              onClick={() => setSelectedScrapbook(scrapbook)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
