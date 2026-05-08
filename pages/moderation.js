import { useState } from 'react';
import { useRouter } from 'next/router';
import {
  Container, Card, Tabs, Tab, Button, Alert, Row, Col, Table, Badge
} from 'react-bootstrap';

export default function ModerationPage({ user, userProfile }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('quiz-management');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mock data for moderation
  const mockReports = [
    { id: 1, type: 'Quiz', title: 'Inappropriate Quiz Content', reporter: 'User123', date: '2024-01-20', status: 'pending' },
    { id: 2, type: 'User', title: 'Spam Behavior', reporter: 'QuizMaster', date: '2024-01-19', status: 'resolved' },
    { id: 3, type: 'Comment', title: 'Offensive Language', reporter: 'SafeUser', date: '2024-01-18', status: 'pending' }
  ];

  const mockUsers = [
    { id: 1, username: 'TestUser1', email: 'test1@example.com', role: 'user', status: 'active', joined: '2024-01-15' },
    { id: 2, username: 'TestUser2', email: 'test2@example.com', role: 'user', status: 'suspended', joined: '2024-01-10' },
    { id: 3, username: 'ModeratorUser', email: 'mod@example.com', role: 'staff', status: 'active', joined: '2024-01-05' }
  ];

  return (
    <Container className="py-4" style={{ maxWidth: '1200px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🛡️ Admin Moderation Panel</h2>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" onClick={() => router.push('/')}>
            ← Back to Home
          </Button>
        </div>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        <Tab eventKey="quiz-management" title="📊 Quiz Management">
          <Card>
            <Card.Header>
              <h4>📈 Quiz Analytics & Management</h4>
            </Card.Header>
            <Card.Body>
              <Row className="mb-4">
                <Col md={3}>
                  <Card className="text-center border-primary">
                    <Card.Body>
                      <h3 className="text-primary">🎯</h3>
                      <h4>Total Quizzes</h4>
                      <p className="text-muted">156</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="text-center border-success">
                    <Card.Body>
                      <h3 className="text-success">👥</h3>
                      <h4>Total Players</h4>
                      <p className="text-muted">12,847</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="text-center border-warning">
                    <Card.Body>
                      <h3 className="text-warning">🔥</h3>
                      <h4>Most Popular</h4>
                      <p className="text-muted">Marvel Quiz</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="text-center border-info">
                    <Card.Body>
                      <h3 className="text-info">⭐</h3>
                      <h4>Avg Rating</h4>
                      <p className="text-muted">4.8/5</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="reports" title="🚨 Reports">
          <Card>
            <Card.Header>
              <h4>🚨 User Reports</h4>
            </Card.Header>
            <Card.Body>
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Reporter</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReports.map((report) => (
                    <tr key={report.id}>
                      <td>
                        <Badge bg="secondary">{report.type}</Badge>
                      </td>
                      <td>{report.title}</td>
                      <td>{report.reporter}</td>
                      <td>{new Date(report.date).toLocaleDateString()}</td>
                      <td>
                        <Badge bg={report.status === 'pending' ? 'warning' : 'success'}>
                          {report.status}
                        </Badge>
                      </td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-1">
                          👁️ View
                        </Button>
                        <Button size="sm" variant="outline-success">
                          ✅ Resolve
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="users" title="👥 User Management">
          <Card>
            <Card.Header>
              <h4>👥 User Management</h4>
            </Card.Header>
            <Card.Body>
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((user) => (
                    <tr key={user.id}>
                      <td><strong>{user.username}</strong></td>
                      <td>{user.email}</td>
                      <td>
                        <Badge bg={user.role === 'staff' ? 'info' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={user.status === 'active' ? 'success' : 'danger'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td>{new Date(user.joined).toLocaleDateString()}</td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-1">
                          👁️ View
                        </Button>
                        <Button size="sm" variant="outline-warning" className="me-1">
                          ⚠️ Warn
                        </Button>
                        <Button size="sm" variant="outline-danger">
                          🚫 Suspend
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </Container>
  );
}