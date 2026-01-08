import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../css/Chat.css';

const Chat = ({ user }) => {
  const [messages, setMessages] = useState(() => {
    const savedMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    return savedMessages;
  });

  const [newMessage, setNewMessage] = useState('');
  
  const onlineUsers = [
    { id: 1, username: 'Alice', status: 'online' },
    { id: 2, username: 'Bob', status: 'online' },
    { id: 3, username: 'Charlie', status: 'away' },
    { id: 4, username: 'Diana', status: 'online' },
  ];

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback((e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      sender: user.username,
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      userId: user.id
    };

    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    localStorage.setItem('chatMessages', JSON.stringify(updatedMessages));
    setNewMessage('');
  }, [newMessage, messages, user]);

  const onlineCount = onlineUsers.filter(u => u.status === 'online').length;

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <h3>Online Users ({onlineCount})</h3>
        <div className="users-list">
          {onlineUsers.map(user => (
            <div key={user.id} className="user-item">
              <span className={`status-dot ${user.status}`}></span>
              <span>{user.username}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-main">
        <div className="messages-container">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`message ${msg.userId === user.id ? 'sent' : 'received'}`}
            >
              <div className="message-sender">{msg.sender}</div>
              <div className="message-text">{msg.text}</div>
              <div className="message-time">{msg.timestamp}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="message-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Chat;