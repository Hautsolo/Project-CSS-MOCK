import { useState, useEffect } from 'react';
import { Container, Card, Tabs, Tab, Table, Badge } from 'react-bootstrap';

// Mock leaderboard data
const mockGlobalLeaderboard = [
  { rank: 1, username: 'QuizMaster', country: 'US', total_score: 15420, level: 45, quizzes_played: 234 },
  { rank: 2, username: 'BrainChampion', country: 'CA', total_score: 14890, level: 42, quizzes_played: 198 },
  { rank: 3, username: 'TriviaKing', country: 'UK', total_score: 14230, level: 41, quizzes_played: 187 },
  { rank: 4, username: 'SmartCookie', country: 'AU', total_score: 13560, level: 38, quizzes_played: 165 },
  { rank: 5, username: 'GameGuru', country: 'DE', total_score: 12890, level: 36, quizzes_played: 156 },
  { rank: 6, username: 'QuizNinja', country: 'FR', total_score: 12340, level: 34, quizzes_played: 143 },
  { rank: 7, username: 'BrainTeaser', country: 'JP', total_score: 11780, level: 32, quizzes_played: 134 },
  { rank: 8, username: 'TriviaExpert', country: 'BR', total_score: 11230, level: 31, quizzes_played: 128 },
  { rank: 9, username: 'QuizWhiz', country: 'IN', total_score: 10890, level: 29, quizzes_played: 121 },
  { rank: 10, username: 'MindMaster', country: 'IT', total_score: 10450, level: 28, quizzes_played: 115 }
];

const mockWeeklyLeaderboard = [
  { rank: 1, username: 'NewRising', country: 'US', weekly_score: 2340, level: 18, quizzes_played: 45 },
  { rank: 2, username: 'QuickLearner', country: 'CA', weekly_score: 2180, level: 16, quizzes_played: 38 },
  { rank: 3, username: 'FastThinker', country: 'UK', weekly_score: 1980, level: 15, quizzes_played: 34 },
  { rank: 4, username: 'SpeedQuiz', country: 'AU', weekly_score: 1820, level: 14, quizzes_played: 31 },
  { rank: 5, username: 'RapidFire', country: 'DE', weekly_score: 1650, level: 13, quizzes_played: 28 }
];

export default function LeaderboardsPage({ user, userProfile }) {
  const [activeTab, setActiveTab] = useState('global');

  const getCountryFlag = (country) => {
    const flags = {
      'US': '🇺🇸', 'CA': '🇨🇦', 'UK': '🇬🇧', 'AU': '🇦🇺', 
      'DE': '🇩🇪', 'FR': '🇫🇷', 'JP': '🇯🇵', 'BR': '🇧🇷',
      'IN': '🇮🇳', 'IT': '🇮🇹'
    };
    return flags[country] || '🌍';
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const LeaderboardTable = ({ data, scoreField }) => (
    <Table striped hover responsive>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Player</th>
          <th>Country</th>
          <th>Level</th>
          <th>Score</th>
          <th>Quizzes</th>
        </tr>
      </thead>
      <tbody>
        {data.map((player) => (
          <tr key={player.rank} style={{ 
            background: player.rank <= 3 ? 'rgba(255, 215, 0, 0.1)' : 'transparent' 
          }}>
            <td>
              <span style={{ fontSize: '1.2rem' }}>
                {getRankBadge(player.rank)}
              </span>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  {player.username.charAt(0).toUpperCase()}
                </div>
                <strong>{player.username}</strong>
              </div>
            </td>
            <td>
              <span style={{ fontSize: '1.2rem' }}>
                {getCountryFlag(player.country)}
              </span>
            </td>
            <td>
              <Badge bg="primary" pill>
                {player.level}
              </Badge>
            </td>
            <td>
              <strong>{player[scoreField]?.toLocaleString()}</strong>
            </td>
            <td>{player.quizzes_played}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  return (
    <Container className="py-4" style={{ maxWidth: '1000px' }}>
      {/* Header */}
      <div className="text-center mb-4">
        <h1 style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: '3rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          🏆 Leaderboards
        </h1>
        <p className="text-muted" style={{ fontSize: '1.2rem' }}>
          See how you stack up against the best quiz players worldwide!
        </p>
      </div>

      {/* User Stats Card */}
      {user && (
        <Card className="mb-4" style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white',
          border: 'none'
        }}>
          <Card.Body className="text-center">
            <h4>Your Stats</h4>
            <div className="d-flex justify-content-center gap-4 mt-3">
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>#{Math.floor(Math.random() * 500) + 100}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Global Rank</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{userProfile?.level || 15}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Level</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{(Math.floor(Math.random() * 10000) + 5000).toLocaleString()}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Total Score</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{Math.floor(Math.random() * 100) + 50}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Quizzes Played</div>
              </div>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Leaderboard Tabs */}
      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        <Tab eventKey="global" title="🌍 Global">
          <Card>
            <Card.Header>
              <h4 className="mb-0">🏆 Global Leaderboard</h4>
              <small className="text-muted">Top players of all time</small>
            </Card.Header>
            <Card.Body style={{ padding: 0 }}>
              <LeaderboardTable data={mockGlobalLeaderboard} scoreField="total_score" />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="weekly" title="📅 This Week">
          <Card>
            <Card.Header>
              <h4 className="mb-0">⚡ Weekly Leaderboard</h4>
              <small className="text-muted">Top performers this week</small>
            </Card.Header>
            <Card.Body style={{ padding: 0 }}>
              <LeaderboardTable data={mockWeeklyLeaderboard} scoreField="weekly_score" />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="friends" title="👥 Friends">
          <Card>
            <Card.Header>
              <h4 className="mb-0">👥 Friends Leaderboard</h4>
              <small className="text-muted">Compete with your friends</small>
            </Card.Header>
            <Card.Body className="text-center py-5">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
              <h5>Add friends to see their rankings!</h5>
              <p className="text-muted">
                Challenge your friends and see who's the ultimate quiz champion.
              </p>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </Container>
  );
}