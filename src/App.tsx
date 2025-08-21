import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

interface AboutSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

interface AboutData {
  title: string;
  content: string;
  sections: AboutSection[];
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

const App: React.FC = () => {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
  const API_TOKEN = import.meta.env.VITE_API_TOKEN || '';

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<ApiResponse<AboutData>>(
        `${API_BASE_URL}/getPublishedAbout`,
        { headers: API_TOKEN ? { Authorization: API_TOKEN } : {} }
      );
      if (response.data.success) {
        setAbout(response.data.data);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to load About information. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="policy-loading">
        <div className="policy-skeleton policy-skeleton-header"></div>
        <div className="policy-skeleton policy-skeleton-section"></div>
        <div className="policy-skeleton policy-skeleton-section"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="policy-error">
        <p>{error}</p>
        <button
          className="policy-error-button"
          onClick={fetchData}
          aria-label="Retry loading About information"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!about) {
    return (
      <div className="policy-error">
        <p>No About information available.</p>
        <button
          className="policy-error-button"
          onClick={fetchData}
          aria-label="Retry loading About information"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="policy-container">
      <div className="policy-card" role="main">
        <header className="policy-header">
          <div className="policy-brand">
            <span className="policy-brand-logo" aria-hidden="true"></span>
            <span className="policy-brand-title">CleanSwift</span>
          </div>
          <h1 className="policy-title">{about.title}</h1>
          <p className="policy-subtitle">
            Learn more about CleanSwift and our commitment to quality services.
          </p>
          <p className="policy-meta">
            <strong>Last Updated:</strong>{' '}
            <span>{about.updatedAt?.slice(0, 10) || new Date().toISOString().slice(0, 10)}</span>
          </p>
        </header>

        <main className="policy-main">
          <section className="policy-section">
            <p className="policy-text">{about.content}</p>
            {about.sections?.map((section) => (
              <div key={section.id} className="policy-subsection">
                <h2 className="policy-section-title">{section.title}</h2>
                <p className="policy-text">{section.content}</p>
              </div>
            ))}
          </section>
        </main>

        <footer className="policy-footer">
          <span className="policy-muted">
            © {new Date().getFullYear()} CleanSwift. All rights reserved.
          </span>
          <a href="#top" className="policy-btn-top" aria-label="Back to top">
            ↑ Back to top
          </a>
        </footer>
      </div>
    </div>
  );
};

export default App;