import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Container, Card, Tabs, Tab, Button, Form, Badge, Alert,
} from 'react-bootstrap';

// Mock friends data with more variety
const mockFriends = [
  {
    id: '1',
    user_id: 'friend1',
    username: 'GameMaster2024',
    added_at: Date.now() - 86400000,
    level: 25,
    country: 'US',
    status: 'online',
    last_seen: Date.now() - 300000
  },
  {
    id: '2', 
    user_id: 'friend2',
    username: 'QuizNinja',
    added_at: Date.now() - 172800000,
    level: 18,
    country: 'CA',
    status: 'offline',
    last_seen: Date.now() - 3600000
  },
  {
    id: '3',
    user_id: 'friend3', 
    username: 'BrainTeaser',
    added_at: Date.now() - 259200000,
    level: 32,
    country: 'UK',
    status: 'online',
    last_seen: Date.now() - 120000
  },
  {
    id: '4',
    user_id: 'friend4',
    username: 'TriviaKing',
    added_at: Date.now() - 345600000,
    level: 41,
    country: 'AU',
    status: 'away',
    last_seen: Date.now() - 1800000
  },
  {
    id: '5',
    user_id: 'friend5',
    username: 'SmartCookie',
    added_at: Date.now() - 432000000,
    level: 15,
    country: 'DE',
    status: 'online',
    last_seen: Date.now() - 60000
  }
];

const mockRequests = [
  {
    id: '1',
    from_user_id: 'user1',
    from_username: 'NewPlayer123',
    created_at: Date.now() - 3600000,
    level: 8,
    country: 'FR'
  },
  {
    id: '2',
    from_user_id: 'user2',
    from_username: 'QuizEnthusiast',
    created_at: Date.now() - 7200000,
    level: 12,
    country: 'JP'
  },
  {
    id: '3',
    from_user_id: 'user3',
    from_username: 'BrainChallenger',
    created_at: Date.now() - 10800000,
    level: 22,
    country: 'BR'
  }
];

export default function FriendsPage({ user, userProfile }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('friends');
  const [friends, setFriends] = useState(mockFriends);
  const [requests, setRequests] = useState(mockRequests);
  const [searchResults, setSearchResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError('');
    
    // Mock search results with more variety
    setTimeout(() => {
      setSearchResults([
        {
          id: 'search1',
          name: 'SearchResult1',
          level: 12,
          country: 'US',
          quizzes_created: 5,
          total_score: 2450
        },
        {
          id: 'search2', 
          name: 'SearchResult2',
          level: 8,
          country: 'CA',
          quizzes_created: 2,
          total_score: 1230
        },
        {
          id: 'search3',
          name: 'QuizMaster99',
          level: 28,
          country: 'UK',
          quizzes_created: 15,
          total_score: 5670
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const UserCard = ({ userData, type = 'friend', requestId = null }) => {
    const getCountryFlag = (country) => {
      const flags = {
        'US': '🇺🇸', 'CA': '🇨🇦', 'UK': '🇬🇧', 'AU': '🇦🇺', 
        'DE': '🇩🇪', 'FR': '🇫🇷', 'JP': '🇯🇵', 'BR': '🇧🇷'
      };
      return flags[country] || '🌍';
    };

    const getStatusColor = (status) => {
      switch(status) {
        case 'online': return '#28a745';
        case 'away': return '#ffc107';
        case 'offline': return '#6c757d';
        default: return '#6c757d';
      }
    };

    return (
      <div 
        className="d-flex justify-content-between align-items-center p-3 mb-2"
        style={{ 
          background: '#f8f9fa',
          borderRadius: '12px',
          border: '1px solid #e9ecef'
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            position: 'relative'
          }}>
            {(userData.username || userData.name)?.charAt(0).toUpperCase() || '?'}
            {type === 'friend' && userData.status && (
              <div style={{
                position: 'absolute',
                bottom: '2px',
                right: '2px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: getStatusColor(userData.status),
                border: '2px solid white'
              }} />
            )}
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {userData.username || userData.name}
              {userData.country && <span>{getCountryFlag(userData.country)}</span>}
              <span style={{
                background: '#007bff',
                color: 'white',
                padding: '2px 6px',
                borderRadius: '10px',
                fontSize: '12px'
              }}>
                Lvl {userData.level || 1}
              </span>
            </div>
            <div className="text-muted small">
              {type === 'friend' && `Added ${new Date(userData.added_at).toLocaleDateString()}`}
              {type === 'request' && `Sent ${new Date(userData.created_at).toLocaleDateString()}`}
              {type === 'search' && (
                <span>
                  {userData.quizzes_created} quizzes • {userData.total_score} points
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="d-flex gap-2">
          {type === 'friend' && (
            <>
              <Button variant="primary" size="sm">
                💬 Message
              </Button>
              <Button variant="outline-primary" size="sm">
                👤 Profile
              </Button>
              <Button variant="outline-danger" size="sm">
                ❌ Remove
              </Button>
            </>
          )}
          {type === 'request' && (
            <>
              <Button variant="success" size="sm">
                ✓ Accept
              </Button>
              <Button variant="outline-secondary" size="sm">
                ✕ Decline
              </Button>
            </>
          )}
          {type === 'search' && (
            <Button variant="primary" size="sm" style={{ minWidth: '120px' }}>
              + Add Friend
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      {/* Header with Stats */}
      <Card className="mb-4" style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none'
      }}>
        <Card.Body className="text-center py-4">
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>
            <div style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.3)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              border: '4px solid white'
            }}>
              👤
            </div>
          </div>
          <h2 className="mb-2">{userProfile?.name || 'User'}</h2>
          <div className="d-flex justify-content-center gap-5 mt-4">
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{friends.length}</div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>FRIENDS</div>
            </div>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{requests.length}</div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>REQUESTS</div>
            </div>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>LVL {userProfile?.level || 1}</div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>LEVEL</div>
            </div>
          </div>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        <Tab eventKey="friends" title={`Friends (${friends.length})`}>
          <Card>
            <Card.Body>
              {friends.length === 0 ? (
                <div className="text-center text-muted py-5">
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                  <p>No friends yet. Search for users to add!</p>
                </div>
              ) : (
                friends.map((friend) => (
                  <UserCard key={friend.id} userData={friend} type="friend" />
                ))
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab
          eventKey="requests"
          title={
            <>
              Requests
              {requests.length > 0 && (
                <Badge bg="danger" className="ms-2">{requests.length}</Badge>
              )}
            </>
          }
        >
          <Card>
            <Card.Body>
              {requests.length === 0 ? (
                <div className="text-center text-muted py-5">
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📬</div>
                  <p>No pending friend requests</p>
                </div>
              ) : (
                requests.map((request) => (
                  <UserCard 
                    key={request.id} 
                    userData={request} 
                    type="request" 
                    requestId={request.id}
                  />
                ))
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="search" title="🔍 Add Friends">
          <Card>
            <Card.Body>
              <Form onSubmit={handleSearch} className="mb-4">
                <div className="d-flex gap-2">
                  <Form.Control
                    type="text"
                    placeholder="🔍 Search users by username..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ fontSize: '16px' }}
                  />
                  <Button type="submit" disabled={loading} style={{ minWidth: '100px' }}>
                    {loading ? 'Searching...' : 'Search'}
                  </Button>
                </div>
              </Form>

              {searchResults.length > 0 ? (
                searchResults.map((result) => (
                  <UserCard key={result.id} userData={result} type="search" />
                ))
              ) : searchTerm && !loading ? (
                <div className="text-center text-muted py-5">
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                  <p>No users found</p>
                </div>
              ) : null}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </Container>
  );
}