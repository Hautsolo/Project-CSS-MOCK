import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, Card, Row, Col, Badge, Button, Tabs, Tab, Table } from 'react-bootstrap';

// Mock user profiles
const mockProfiles = {
  'demo-user': {
    id: 'demo-user',
    name: 'Demo User',
    username: 'DemoUser',
    email: 'demo@example.com',
    country: 'US',
    level: 25,
    total_score: 12450,
    quizzes_played: 89,
    quizzes_created: 12,
    friends_count: 45,
    joined_date: '2023-06-15',
    role: 'admin',
    bio: 'Quiz enthusiast and admin. Love creating challenging quizzes!',
    achievements: ['Quiz Master', 'Friend Magnet', 'Speed Demon', 'Perfect Score'],
    favorite_categories: ['Movies', 'Science', 'History']
  },
  'friend1': {
    id: 'friend1',
    name: 'Game Master',
    username: 'GameMaster2024',
    country: 'US',
    level: 32,
    total_score: 15670,
    quizzes_played: 156,
    quizzes_created: 8,
    friends_count: 78,
    joined_date: '2023-03-20',
    role: 'user',
    bio: 'Gaming and trivia expert. Always up for a challenge!',
    achievements: ['High Scorer', 'Quiz Creator', 'Social Butterfly'],
    favorite_categories: ['Gaming', 'Technology', 'Sports']
  }
};

// Mock quiz history
const mockQuizHistory = [
  { id: '1', title: 'Marvel Movies', score: 8, total: 10, date: '2024-01-20', difficulty: 'Medium' },
  { id: '2', title: 'World Geography', score: 6, total: 8, date: '2024-01-19', difficulty: 'Hard' },
  { id: '3', title: 'Pop Music 2020s', score: 10, total: 10, date: '2024-01-18', difficulty: 'Easy' },
  { id: '4', title: 'JavaScript Basics', score: 7, total: 10, date: '2024-01-17', difficulty: 'Medium' },
  { id: '5', title: 'Ancient History', score: 5, total: 8, date: '2024-01-16', difficulty: 'Hard' }
];

// Mock created quizzes
const mockCreatedQuizzes = [
  { id: '10', title: 'Space Exploration', plays: 234, likes: 45, date: '2024-01-15' },
  { id: '11', title: 'Movie Soundtracks', plays: 189, likes: 32, date: '2024-01-10' },
  { id: '12', title: 'Programming Languages', plays: 156, likes: 28, date: '2024-01-05' }
];

export default function ProfilePage({ user, userProfile }) {
  const router = useRouter();
  const { id } = router.query;
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  useEffect(() => {
    if (id) {
      const profileData = mockProfiles[id] || mockProfiles['demo-user'];
      setProfile(profileData);
      setIsOwnProfile(id === user?.uid || id === 'demo-user');
    }
  }, [id, user]);

  const getCountryFlag = (country) => {
    const flags = {
      'US': '🇺🇸', 'CA': '🇨🇦', 'UK': '🇬🇧', 'AU': '🇦🇺', 
      'DE': '🇩🇪', 'FR': '🇫🇷', 'JP': '🇯🇵', 'BR': '🇧🇷'
    };
    return flags[country] || '🌍';
  };

  const getRoleBadge = (role) => {
    const roles = {
      'owner': { icon: '👑', color: '#FFD700', text: 'Owner' },
      'admin': { icon: '🛡️', color: '#FF6B6B', text: 'Admin' },
      'staff': { icon: '⭐', color: '#4ECDC4', text: 'Staff' },
      'user': { icon: '👤', color: '#6c757d', text: 'User' }
    };
    return roles[role] || roles['user'];
  };

  if (!profile) {
    return (
      <Container className="py-4 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading profile...</p>
      </Container>
    );
  }

  const roleBadge = getRoleBadge(profile.role);

  return (
    <Container className="py-4" style={{ maxWidth: '1000px' }}>
      {/* Profile Header */}
      <Card className="mb-4" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none'
      }}>
        <Card.Body className="py-5">
          <Row className="align-items-center">
            <Col md={3} className="text-center">
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                border: '4px solid white',
                marginBottom: '1rem'
              }}>
                {profile.name.charAt(0).toUpperCase()}
              </div>
            </Col>
            <Col md={6}>
              <div className="d-flex align-items-center gap-2 mb-2">
                <h2 className="mb-0">{profile.name}</h2>
                <span>{getCountryFlag(profile.country)}</span>
                <Badge 
                  style={{ 
                    background: roleBadge.color,
                    color: 'white',
                    fontSize: '0.8rem'
                  }}
                >
                  {roleBadge.icon} {roleBadge.text}
                </Badge>
              </div>
              <p className="mb-2">@{profile.username}</p>
              <p className="mb-3" style={{ opacity: 0.9 }}>{profile.bio}</p>
              <div className="d-flex gap-3">
                <div>
                  <strong>Level {profile.level}</strong>
                </div>
                <div>
                  <strong>{profile.total_score.toLocaleString()}</strong> points
                </div>
                <div>
                  Joined {new Date(profile.joined_date).toLocaleDateString()}
                </div>
              </div>
            </Col>
            <Col md={3} className="text-center">
              {!isOwnProfile && (
                <div className="d-grid gap-2">
                  <Button variant="light" size="lg">
                    👥 Add Friend
                  </Button>
                  <Button variant="outline-light">
                    💬 Message
                  </Button>
                </div>
              )}
              {isOwnProfile && (
                <Button variant="light" size="lg" onClick={() => router.push('/profile/settings')}>
                  ⚙️ Edit Profile
                </Button>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div style={{ fontSize: '2.5rem', color: '#007bff' }}>🎯</div>
              <h4>{profile.quizzes_played}</h4>
              <p className="text-muted mb-0">Quizzes Played</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div style={{ fontSize: '2.5rem', color: '#28a745' }}>📝</div>
              <h4>{profile.quizzes_created}</h4>
              <p className="text-muted mb-0">Quizzes Created</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div style={{ fontSize: '2.5rem', color: '#ffc107' }}>👥</div>
              <h4>{profile.friends_count}</h4>
              <p className="text-muted mb-0">Friends</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div style={{ fontSize: '2.5rem', color: '#dc3545' }}>⭐</div>
              <h4>{Math.round((profile.total_score / profile.quizzes_played) * 10) / 10}</h4>
              <p className="text-muted mb-0">Avg Score</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Profile Tabs */}
      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        <Tab eventKey="overview" title="📊 Overview">
          <Row>
            <Col md={6}>
              <Card className="mb-4">
                <Card.Header>
                  <h5 className="mb-0">🏆 Achievements</h5>
                </Card.Header>
                <Card.Body>
                  <div className="d-flex flex-wrap gap-2">
                    {profile.achievements.map((achievement, index) => (
                      <Badge key={index} bg="success" className="p-2">
                        🏅 {achievement}
                      </Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>

              <Card>
                <Card.Header>
                  <h5 className="mb-0">❤️ Favorite Categories</h5>
                </Card.Header>
                <Card.Body>
                  <div className="d-flex flex-wrap gap-2">
                    {profile.favorite_categories.map((category, index) => (
                      <Badge key={index} bg="primary" className="p-2">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5 className="mb-0">📈 Recent Activity</h5>
                </Card.Header>
                <Card.Body>
                  {mockQuizHistory.slice(0, 5).map((quiz, index) => (
                    <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <div>
                        <strong>{quiz.title}</strong>
                        <div className="text-muted small">{new Date(quiz.date).toLocaleDateString()}</div>
                      </div>
                      <div className="text-end">
                        <Badge bg={quiz.score === quiz.total ? 'success' : quiz.score >= quiz.total * 0.7 ? 'warning' : 'secondary'}>
                          {quiz.score}/{quiz.total}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Tab>

        <Tab eventKey="history" title="📚 Quiz History">
          <Card>
            <Card.Header>
              <h5 className="mb-0">🎯 Quiz Performance History</h5>
            </Card.Header>
            <Card.Body>
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Quiz</th>
                    <th>Score</th>
                    <th>Difficulty</th>
                    <th>Date</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {mockQuizHistory.map((quiz, index) => {
                    const percentage = (quiz.score / quiz.total) * 100;
                    return (
                      <tr key={index}>
                        <td><strong>{quiz.title}</strong></td>
                        <td>{quiz.score}/{quiz.total}</td>
                        <td>
                          <Badge bg={quiz.difficulty === 'Easy' ? 'success' : quiz.difficulty === 'Medium' ? 'warning' : 'danger'}>
                            {quiz.difficulty}
                          </Badge>
                        </td>
                        <td>{new Date(quiz.date).toLocaleDateString()}</td>
                        <td>
                          <Badge bg={percentage === 100 ? 'success' : percentage >= 70 ? 'warning' : 'secondary'}>
                            {Math.round(percentage)}%
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>

        {(isOwnProfile || profile.quizzes_created > 0) && (
          <Tab eventKey="created" title="📝 Created Quizzes">
            <Card>
              <Card.Header>
                <h5 className="mb-0">🎨 My Quiz Creations</h5>
              </Card.Header>
              <Card.Body>
                {mockCreatedQuizzes.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                    <p>No quizzes created yet</p>
                    {isOwnProfile && (
                      <Button variant="primary" onClick={() => router.push('/quiz/create')}>
                        ➕ Create Your First Quiz
                      </Button>
                    )}
                  </div>
                ) : (
                  <Row>
                    {mockCreatedQuizzes.map((quiz) => (
                      <Col md={6} key={quiz.id} className="mb-3">
                        <Card className="h-100">
                          <Card.Body>
                            <h6>{quiz.title}</h6>
                            <div className="d-flex justify-content-between text-muted small">
                              <span>👥 {quiz.plays} plays</span>
                              <span>❤️ {quiz.likes} likes</span>
                            </div>
                            <div className="text-muted small mt-1">
                              Created {new Date(quiz.date).toLocaleDateString()}
                            </div>
                            <div className="mt-2">
                              <Button size="sm" variant="outline-primary" onClick={() => router.push(`/quiz/${quiz.id}`)}>
                                ▶️ Play
                              </Button>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                )}
              </Card.Body>
            </Card>
          </Tab>
        )}
      </Tabs>
    </Container>
  );
}