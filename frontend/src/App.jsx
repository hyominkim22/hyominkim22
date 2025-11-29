import { useState } from 'react';
import UploadForm from './components/UploadForm';
import ScrapbookList from './components/ScrapbookList';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('list');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUploadSuccess = () => {
    setActiveTab('list');
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📰 신문 스크랩북</h1>
        <p>당신의 소중한 신문 스크랩을 디지털로 관리하세요</p>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'list' ? 'active' : ''}
          onClick={() => setActiveTab('list')}
        >
          스크랩 목록
        </button>
        <button
          className={activeTab === 'upload' ? 'active' : ''}
          onClick={() => setActiveTab('upload')}
        >
          새 스크랩 추가
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'list' && <ScrapbookList refreshTrigger={refreshTrigger} />}
        {activeTab === 'upload' && <UploadForm onUploadSuccess={handleUploadSuccess} />}
      </main>

      <footer className="app-footer">
        <p>Powered by FastAPI + React</p>
      </footer>
    </div>
  );
}

export default App;
