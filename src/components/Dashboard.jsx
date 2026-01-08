import React, { useMemo } from 'react';
import '../css/Dashboard.css';

const Dashboard = ({ user }) => {
  // Используем useMemo для статических данных
  const cryptoData = useMemo(() => [
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 45000, change: 2.5 },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 2500, change: 1.8 },
    { id: 3, name: 'Cardano', symbol: 'ADA', price: 0.5, change: -0.5 },
    { id: 4, name: 'Solana', symbol: 'SOL', price: 100, change: 5.2 },
  ], []);

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h1>Welcome back, {user?.username}!</h1>
        <p>Your crypto dashboard with real-time data and analytics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Wallet Balance</h3>
          <p className="stat-value">${user?.walletBalance?.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Total Portfolio</h3>
          <p className="stat-value">${(user?.walletBalance * 1.2).toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>24h Change</h3>
          <p className="stat-value positive">+2.4%</p>
        </div>
        <div className="stat-card">
          <h3>Active Investments</h3>
          <p className="stat-value">4</p>
        </div>
      </div>

      <div className="crypto-table">
        <h2>Top Cryptocurrencies</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>24h Change</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cryptoData.map(crypto => (
              <tr key={crypto.id}>
                <td>
                  <span className="crypto-name">{crypto.name}</span>
                  <span className="crypto-symbol">{crypto.symbol}</span>
                </td>
                <td>${crypto.price.toLocaleString()}</td>
                <td className={crypto.change >= 0 ? 'positive' : 'negative'}>
                  {crypto.change >= 0 ? '+' : ''}{crypto.change}%
                </td>
                <td>
                  <button className="trade-btn">Trade</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;