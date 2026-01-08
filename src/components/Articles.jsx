import React, { useState, useMemo } from 'react';
import '../css/Articles.css';

const Articles = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = useMemo(() => [
    {
      id: 1,
      title: 'Bitcoin ETF Approval: What It Means for Investors',
      content: 'The recent approval of Bitcoin ETFs marks a significant milestone for cryptocurrency adoption. This article explores the implications for retail and institutional investors...',
      author: 'Crypto Analyst',
      date: '2024-01-15',
      readTime: '5 min',
      category: 'Analysis'
    },
    {
      id: 2,
      title: 'Ethereum 2.0: The Future of Smart Contracts',
      content: 'With the complete transition to proof-of-stake, Ethereum 2.0 promises faster transactions and lower fees. Learn how this upgrade will impact DeFi and NFTs...',
      author: 'Blockchain Dev',
      date: '2024-01-14',
      readTime: '8 min',
      category: 'Technology'
    },
    {
      id: 3,
      title: 'Regulatory Outlook for Crypto in 2024',
      content: 'As governments worldwide develop crypto regulations, understanding the legal landscape is crucial for investors and developers alike...',
      author: 'Legal Expert',
      date: '2024-01-13',
      readTime: '6 min',
      category: 'Regulation'
    },
    {
      id: 4,
      title: 'How to Secure Your Crypto Wallet',
      content: 'Essential security practices every cryptocurrency holder should implement to protect their digital assets from hackers and scams...',
      author: 'Security Specialist',
      date: '2024-01-12',
      readTime: '4 min',
      category: 'Security'
    },
  ], []);

  return (
    <div className="articles-container">
      <div className="articles-list">
        <h1>Crypto Articles</h1>
        <div className="articles-grid">
          {articles.map(article => (
            <div
              key={article.id}
              className="article-card"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="article-category">{article.category}</div>
              <h3>{article.title}</h3>
              <p className="article-excerpt">{article.content.substring(0, 100)}...</p>
              <div className="article-meta">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime} read</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedArticle && (
        <div className="article-detail">
          <button className="back-btn" onClick={() => setSelectedArticle(null)}>← Back</button>
          <div className="article-header">
            <h1>{selectedArticle.title}</h1>
            <div className="article-meta-detail">
              <span>By {selectedArticle.author}</span>
              <span>•</span>
              <span>{selectedArticle.date}</span>
              <span>•</span>
              <span>{selectedArticle.readTime} read</span>
            </div>
          </div>
          <div className="article-content">
            <p>{selectedArticle.content}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Articles;