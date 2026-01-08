import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginRegister from './components/LoginRegister';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import Articles from './components/Articles';
import Wallet from './components/Wallet';
import './css/App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = localStorage.getItem('currentUser');
        if (user) {
          setTimeout(() => {
            setCurrentUser(JSON.parse(user));
            setIsLoading(false);
          }, 0);
        } else {
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  const updateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    const users = JSON.parse(localStorage.getItem('cryptoUsers') || '[]');
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem('cryptoUsers', JSON.stringify(users));
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        {currentUser && <Navbar user={currentUser} onLogout={handleLogout} />}
        <div className={currentUser ? 'main-content' : ''}>
          <Routes>
            <Route path="/login" element={
              currentUser ? <Navigate to="/dashboard" /> : 
              <LoginRegister onLogin={handleLogin} />
            } />
            <Route path="/dashboard" element={
              currentUser ? <Dashboard user={currentUser} /> : 
              <Navigate to="/login" />
            } />
            <Route path="/chat" element={
              currentUser ? <Chat user={currentUser} /> : 
              <Navigate to="/login" />
            } />
            <Route path="/articles" element={
              currentUser ? <Articles /> : 
              <Navigate to="/login" />
            } />
            <Route path="/rates" element={
              currentUser ? <Dashboard user={currentUser} /> : 
              <Navigate to="/login" />
            } />
            <Route path="/wallet" element={
              currentUser ? 
              <Wallet user={currentUser} updateUser={updateUser} /> : 
              <Navigate to="/login" />
            } />
            <Route path="/" element={
              <Navigate to={currentUser ? "/dashboard" : "/login"} />
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;