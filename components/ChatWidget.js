import { useState } from 'react';
import { Form, Badge, ListGroup } from 'react-bootstrap';
import ChatWindow from './ChatWindow';

// Mock friends data with more variety
const mockFriends = [
  { id: '1', user_id: 'friend1', username: 'GameMaster2024', level: 25, status: 'online' },
  { id: '2', user_id: 'friend2', username: 'QuizNinja', level: 18, status: 'offline' },
  { id: '3', user_id: 'friend3', username: 'BrainTeaser', level: 32, status: 'online' },
  { id: '4', user_id: 'friend4', username: 'TriviaKing', level: 41, status: 'away' },
  { id: '5', user_id: 'friend5', username: 'SmartCookie', level: 15, status: 'online' }
];

const mockConversations = [
  { id: 'conv1', friend_id: 'friend1', friend_name: 'GameMaster2024', last_message: 'Hey, want to play a quiz?', unread: true },
  { id: 'conv2', friend_id: 'friend3', friend_name: 'BrainTeaser', last_message: 'That was a tough one!', unread: false },
  { id: 'conv3', friend_id: 'friend5', friend_name: 'SmartCookie', last_message: 'Thanks for the quiz recommendation', unread: true }
];

export default function ChatWidget({ user, userProfile }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [friends] = useState(mockFriends);
  const [conversations] = useState(mockConversations);
  const [searchTerm, setSearchTerm] = useState('');
  const [openChats, setOpenChats] = useState([]);
  const [onlineStatus] = useState({
    friend1: { online: true, status: 'online' },
    friend2: { online: false, status: 'offline' },
    friend3: { online: true, status: 'online' },
    friend4: { online: true, status: 'away' },
    friend5: { online: true, status: 'online' }
  });

  const filteredFriends = friends.filter((friend) => 
    friend.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalUnread = conversations.filter(conv => conv.unread).length;

  const handleOpenGlobalChat = () => {
    const globalChat = { id: 'global', name: 'Global Chat' };
    if (!openChats.find(chat => chat.id === 'global')) {
      setOpenChats([...openChats, globalChat]);
    }
  };

  const handleOpenFriendChat = (friend) => {
    const chatId = friend.user_id || friend.friend_id;
    const chatName = friend.username || friend.friend_name;
    const newChat = { id: chatId, name: chatName };
    
    if (!openChats.find(chat => chat.id === chatId)) {
      setOpenChats([...openChats, newChat]);
    }
  };

  const handleCloseChat = (chatId) => {
    setOpenChats(openChats.filter(chat => chat.id !== chatId));
  };

  if (!user) return null;

  return (
    <>
      {/* Open Chat Windows */}
      {openChats.map((chat) => (
        <ChatWindow
          key={chat.id}
          chatId={chat.id}
          chatName={chat.name}
          onClose={() => handleCloseChat(chat.id)}
          userProfile={userProfile}
        />
      ))}

      {/* Collapsed Widget */}
      {!isExpanded && (
        <div 
          className="chat-widget-collapsed" 
          onClick={() => setIsExpanded(true)}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: '#007bff',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1000
          }}
        >
          💬 Chat
          {totalUnread > 0 && (
            <Badge bg="danger" pill className="ms-2">
              {totalUnread}
            </Badge>
          )}
        </div>
      )}

      {/* Expanded Widget */}
      {isExpanded && (
        <div 
          className="chat-widget-expanded"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '300px',
            height: '400px',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '12px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Header */}
          <div 
            className="chat-widget-header"
            style={{
              background: '#007bff',
              color: 'white',
              padding: '12px 16px',
              borderRadius: '12px 12px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <strong>💬 Chat</strong>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => setIsExpanded(false)}
                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
              >
                −
              </button>
              <button 
                onClick={() => setIsExpanded(false)}
                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
          </div>

          {/* Search */}
          <div style={{ padding: '12px' }}>
            <Form.Control
              type="text"
              placeholder="🔍 Search friends..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="sm"
            />
          </div>

          {/* Chat List */}
          <div className="chat-widget-body" style={{ flex: 1, overflow: 'auto' }}>
            <ListGroup variant="flush">
              {/* Global Chat */}
              <ListGroup.Item
                action
                onClick={handleOpenGlobalChat}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-2">
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#28a745',
                    }} />
                    <div>
                      <strong>💭 Global Chat</strong>
                      <div><small className="text-muted">Join the community discussion</small></div>
                    </div>
                  </div>
                  <Badge bg="success" pill>
                    Join
                  </Badge>
                </div>
              </ListGroup.Item>

              {/* Recent Conversations */}
              {conversations.map((conv) => (
                <ListGroup.Item
                  key={conv.id}
                  action
                  onClick={() => handleOpenFriendChat({ username: conv.friend_name, user_id: conv.friend_id })}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <div style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: onlineStatus[conv.friend_id]?.online ? '#28a745' : '#6c757d',
                      }} />
                      <div>
                        <div style={{ fontWeight: conv.unread ? 'bold' : 'normal' }}>
                          {conv.friend_name}
                        </div>
                        <small className="text-muted">{conv.last_message}</small>
                      </div>
                    </div>
                    {conv.unread && (
                      <Badge bg="danger" pill>
                        1
                      </Badge>
                    )}
                  </div>
                </ListGroup.Item>
              ))}

              {/* Divider */}
              <ListGroup.Item style={{ background: '#f8f9fa', textAlign: 'center', padding: '8px' }}>
                <small className="text-muted">— All Friends —</small>
              </ListGroup.Item>

              {/* Friends */}
              {filteredFriends.length === 0 ? (
                <ListGroup.Item className="text-center text-muted">
                  <small>
                    {friends.length === 0 
                      ? 'No friends yet. Add some friends to chat!' 
                      : searchTerm 
                        ? 'No friends found matching search'
                        : 'No friends found'
                    }
                  </small>
                </ListGroup.Item>
              ) : (
                filteredFriends.map((friend) => {
                  const presence = onlineStatus[friend.user_id] || {};
                  const status = presence.status || 'offline';

                  return (
                    <ListGroup.Item
                      key={friend.id}
                      action
                      onClick={() => handleOpenFriendChat(friend)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <div style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            background: status === 'online' ? '#28a745' : status === 'away' ? '#ffc107' : '#6c757d',
                          }} />
                          <div>
                            <div className="d-flex align-items-center gap-2">
                              <span>{friend.username}</span>
                              <span style={{
                                background: '#007bff',
                                color: 'white',
                                padding: '1px 4px',
                                borderRadius: '8px',
                                fontSize: '10px'
                              }}>
                                {friend.level}
                              </span>
                            </div>
                            <small className="text-muted">
                              {status === 'online' ? 'Online' : status === 'away' ? 'Away' : 'Offline'}
                            </small>
                          </div>
                        </div>
                      </div>
                    </ListGroup.Item>
                  );
                })
              )}
            </ListGroup>
          </div>
        </div>
      )}
    </>
  );
}