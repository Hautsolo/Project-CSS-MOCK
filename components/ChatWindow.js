import { useState, useEffect } from 'react';
import { Form, Button, Badge } from 'react-bootstrap';

// Mock chat messages
const mockMessages = {
  'friend1': [
    { id: 1, sender: 'GameMaster2024', message: 'Hey! Want to play a quiz together?', timestamp: Date.now() - 300000, isOwn: false },
    { id: 2, sender: 'You', message: 'Sure! Which one?', timestamp: Date.now() - 240000, isOwn: true },
    { id: 3, sender: 'GameMaster2024', message: 'How about the Marvel one? I heard it\'s really good!', timestamp: Date.now() - 180000, isOwn: false },
    { id: 4, sender: 'You', message: 'Perfect! Let\'s do it 🎯', timestamp: Date.now() - 120000, isOwn: true },
    { id: 5, sender: 'GameMaster2024', message: 'Great! Starting now...', timestamp: Date.now() - 60000, isOwn: false }
  ],
  'friend3': [
    { id: 1, sender: 'BrainTeaser', message: 'That JavaScript quiz was tough!', timestamp: Date.now() - 600000, isOwn: false },
    { id: 2, sender: 'You', message: 'I know right! Got 7/10', timestamp: Date.now() - 540000, isOwn: true },
    { id: 3, sender: 'BrainTeaser', message: 'Nice! I only got 6/10 😅', timestamp: Date.now() - 480000, isOwn: false },
    { id: 4, sender: 'You', message: 'Still good! Want to try another one?', timestamp: Date.now() - 420000, isOwn: true }
  ],
  'global': [
    { id: 1, sender: 'QuizMaster', message: 'Welcome to global chat everyone! 🎉', timestamp: Date.now() - 1800000, isOwn: false },
    { id: 2, sender: 'TriviaKing', message: 'Just finished the Space quiz - amazing!', timestamp: Date.now() - 1200000, isOwn: false },
    { id: 3, sender: 'SmartCookie', message: 'Anyone want to challenge me? 😎', timestamp: Date.now() - 900000, isOwn: false },
    { id: 4, sender: 'GameGuru', message: 'New quiz about Ancient History is live!', timestamp: Date.now() - 600000, isOwn: false },
    { id: 5, sender: 'You', message: 'Hey everyone! 👋', timestamp: Date.now() - 300000, isOwn: true },
    { id: 6, sender: 'BrainChampion', message: 'Welcome! How\'s everyone doing?', timestamp: Date.now() - 180000, isOwn: false }
  ]
};

export default function ChatWindow({ chatId, chatName, onClose, userProfile }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (chatId && mockMessages[chatId]) {
      setMessages(mockMessages[chatId]);
    }
  }, [chatId]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: messages.length + 1,
      sender: 'You',
      message: newMessage,
      timestamp: Date.now(),
      isOwn: true
    };

    setMessages([...messages, message]);
    setNewMessage('');

    // Simulate typing indicator and response
    if (chatId !== 'global') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const responses = [
          'That sounds great!',
          'I agree! 👍',
          'Interesting point!',
          'Let\'s do another quiz!',
          'Good game! 🎯',
          'Nice score!',
          'Want to try a harder one?'
        ];
        const response = {
          id: messages.length + 2,
          sender: chatName,
          message: responses[Math.floor(Math.random() * responses.length)],
          timestamp: Date.now(),
          isOwn: false
        };
        setMessages(prev => [...prev, response]);
      }, 2000);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isGlobalChat = chatId === 'global';

  return (
    <div 
      className="chat-window"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '340px',
        width: '350px',
        height: '500px',
        background: 'white',
        border: '1px solid #ddd',
        borderRadius: '12px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        zIndex: 1001,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header */}
      <div 
        className="chat-window-header"
        style={{
          background: isGlobalChat ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' : 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
          color: 'white',
          padding: '12px 16px',
          borderRadius: '12px 12px 0 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div className="d-flex align-items-center gap-2">
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: isGlobalChat ? '#fff' : '#28a745',
          }} />
          <strong>{isGlobalChat ? '💭 Global Chat' : `💬 ${chatName}`}</strong>
        </div>
        <button 
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '18px' }}
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div 
        className="chat-messages"
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.isOwn ? 'flex-end' : 'flex-start'
            }}
          >
            <div
              style={{
                maxWidth: '80%',
                padding: '8px 12px',
                borderRadius: '18px',
                background: msg.isOwn 
                  ? 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)'
                  : '#f8f9fa',
                color: msg.isOwn ? 'white' : '#333',
                border: msg.isOwn ? 'none' : '1px solid #e9ecef'
              }}
            >
              {!msg.isOwn && !isGlobalChat && (
                <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '4px', opacity: 0.8 }}>
                  {msg.sender}
                </div>
              )}
              {!msg.isOwn && isGlobalChat && (
                <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '4px', color: '#007bff' }}>
                  {msg.sender}
                </div>
              )}
              <div>{msg.message}</div>
            </div>
            <div style={{ fontSize: '11px', color: '#6c757d', marginTop: '2px' }}>
              {formatTime(msg.timestamp)}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              padding: '8px 12px',
              borderRadius: '18px',
              background: '#f8f9fa',
              border: '1px solid #e9ecef'
            }}>
              <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>
                {chatName} is typing...
              </div>
              <div style={{ display: 'flex', gap: '2px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6c757d', animation: 'pulse 1.5s infinite' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6c757d', animation: 'pulse 1.5s infinite 0.5s' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6c757d', animation: 'pulse 1.5s infinite 1s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ padding: '16px', borderTop: '1px solid #e9ecef' }}>
        <Form onSubmit={handleSendMessage}>
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              placeholder={`Message ${isGlobalChat ? 'everyone' : chatName}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              style={{ borderRadius: '20px' }}
            />
            <Button 
              type="submit" 
              disabled={!newMessage.trim()}
              style={{ 
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0
              }}
            >
              📤
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}