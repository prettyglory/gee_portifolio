// components/Chatbot.js - Simple AI Chatbot simulation (could integrate real API like Grok API)
import React, { useState } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: 'Hello! How can I help you today?', from: 'bot' }]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, from: 'user' }]);
      // Simulate bot response (integrate AI API here)
      setMessages(prev => [...prev, { text: `Echo: ${input}`, from: 'bot' }]);
      setInput('');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 1000,
    }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{
        backgroundColor: '#64ffda',
        color: '#0a192f',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '50px',
        cursor: 'pointer',
      }}>Chat with AI Assistant</button>
      {isOpen && (
        <div style={{
          backgroundColor: '#112240',
          padding: '20px',
          borderRadius: '10px',
          width: '300px',
          height: '400px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
        }}>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {messages.map((msg, index) => (
              <p key={index} style={{ textAlign: msg.from === 'user' ? 'right' : 'left', color: msg.from === 'user' ? '#64ffda' : '#ccd6f6' }}>
                {msg.text}
              </p>
            ))}
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            style={{ backgroundColor: '#0a192f', color: '#fff', border: 'none', padding: '10px', borderRadius: '5px' }}
          />
        </div>
      )}
    </div>
  );
};

export default Chatbot;