import React, { useState, useCallback } from 'react';
import '../css/Wallet.css';

const Wallet = ({ user, updateUser }) => {
  const TRANSACTIONS = [
    { id: 1, type: 'buy', crypto: 'BTC', amount: 0.5, price: 45000, date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'sell', crypto: 'ETH', amount: 2, price: 2500, date: '2024-01-14', status: 'completed' },
    { id: 3, type: 'receive', crypto: 'USDT', amount: 1000, from: 'Exchange', date: '2024-01-13', status: 'completed' },
  ];

  const CRYPTO_HOLDINGS = [
    { symbol: 'BTC', amount: 0.5, value: 22500, change: 2.5 },
    { symbol: 'ETH', amount: 5, value: 12500, change: 1.8 },
    { symbol: 'ADA', amount: 1000, value: 500, change: -0.5 },
    { symbol: 'SOL', amount: 20, value: 2000, change: 5.2 },
  ];

  const [sendForm, setSendForm] = useState({
    toAddress: '',
    amount: '',
    crypto: 'BTC'
  });

  const totalPortfolio = CRYPTO_HOLDINGS.reduce((sum, holding) => sum + holding.value, 0);

  const handleSend = useCallback((e) => {
    e.preventDefault();
    const amount = parseFloat(sendForm.amount);
    
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    
    if (amount > user.walletBalance) {
      alert('Insufficient funds');
      return;
    }

    updateUser({
      ...user,
      walletBalance: user.walletBalance - amount
    });

    setSendForm({ toAddress: '', amount: '', crypto: 'BTC' });
    
    alert(`Transaction submitted! ${amount} ${sendForm.crypto} sent to ${sendForm.toAddress}`);
  }, [sendForm, user, updateUser]);

  const handleFormChange = useCallback((field, value) => {
    setSendForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  return (
    <div className="wallet-container">
      <div className="wallet-header">
        <h1>My Crypto Wallet</h1>
        <div className="wallet-balance">
          <h2>${user.walletBalance.toFixed(2)}</h2>
          <p>Available Balance</p>
        </div>
      </div>

      <div className="wallet-grid">
        <div className="holdings-section">
          <h3>My Holdings</h3>
          <div className="holdings-list">
            {CRYPTO_HOLDINGS.map(holding => (
              <div key={holding.symbol} className="holding-item">
                <div className="holding-info">
                  <span className="holding-symbol">{holding.symbol}</span>
                  <span className="holding-amount">{holding.amount}</span>
                </div>
                <div className="holding-value">
                  <span>${holding.value.toFixed(2)}</span>
                  <span className={holding.change >= 0 ? 'positive' : 'negative'}>
                    {holding.change >= 0 ? '+' : ''}{holding.change}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-total">
            <span>Total Portfolio Value</span>
            <span>${(user.walletBalance + totalPortfolio).toFixed(2)}</span>
          </div>
        </div>

        <div className="send-section">
          <h3>Send Crypto</h3>
          <form onSubmit={handleSend} className="send-form">
            <div className="form-group">
              <label>Currency</label>
              <select
                value={sendForm.crypto}
                onChange={(e) => handleFormChange('crypto', e.target.value)}
              >
                <option value="BTC">Bitcoin (BTC)</option>
                <option value="ETH">Ethereum (ETH)</option>
                <option value="USDT">Tether (USDT)</option>
                <option value="ADA">Cardano (ADA)</option>
              </select>
            </div>
            <div className="form-group">
              <label>To Address</label>
              <input
                type="text"
                value={sendForm.toAddress}
                onChange={(e) => handleFormChange('toAddress', e.target.value)}
                placeholder="Enter wallet address"
                required
              />
            </div>
            <div className="form-group">
              <label>Amount</label>
              <input
                type="number"
                value={sendForm.amount}
                onChange={(e) => handleFormChange('amount', e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                required
              />
            </div>
            <button type="submit" className="send-btn">Send Now</button>
          </form>
        </div>
      </div>

      <div className="transactions-section">
        <h3>Recent Transactions</h3>
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Crypto</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {TRANSACTIONS.map(tx => (
              <tr key={tx.id}>
                <td>
                  <span className={`tx-type ${tx.type}`}>
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                  </span>
                </td>
                <td>{tx.crypto}</td>
                <td>{tx.amount} {tx.crypto}</td>
                <td>{tx.date}</td>
                <td>
                  <span className={`status-badge ${tx.status}`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Wallet;