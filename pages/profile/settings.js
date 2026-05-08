import { useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Card, Form, Button, Row, Col, Alert, Badge } from 'react-bootstrap';

export default function ProfileSettingsPage({ user, userProfile }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: 'Demo User',
    username: 'DemoUser',
    email: 'demo@example.com',
    bio: 'Quiz enthusiast and admin. Love creating challenging quizzes!',
    country: 'US',
    notifications: {
      email: true,
      push: true,
      friend_requests: true,
      quiz_invites: true
    },
    privacy: {
      profile_public: true,
      show_stats: true,
      show_friends: true
    }
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const countries = [
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷' }
  ];

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      // Mock save operation
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData({
      ...formData,
      [parent]: {
        ...formData[parent],
        [field]: value
      }
    });
  };

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>⚙️ Profile Settings</h2>
        <Button variant="outline-secondary" onClick={() => router.push('/profile/demo-user')}>
          ← Back to Profile
        </Button>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

      {/* Basic Information */}
      <Card className="mb-4">
        <Card.Header>
          <h4>👤 Basic Information</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Display Name</strong></Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Username</strong></Form.Label>
                <Form.Control
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                />
                <Form.Text className="text-muted">
                  This is how others will find you
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Email</strong></Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Country</strong></Form.Label>
                <Form.Select
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                >
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>
                      {country.flag} {country.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label><strong>Bio</strong></Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              placeholder="Tell others about yourself..."
            />
            <Form.Text className="text-muted">
              {formData.bio.length}/200 characters
            </Form.Text>
          </Form.Group>
        </Card.Body>
      </Card>

      {/* Notification Settings */}
      <Card className="mb-4">
        <Card.Header>
          <h4>🔔 Notification Settings</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Form.Check
                type="switch"
                id="email-notifications"
                label="Email Notifications"
                checked={formData.notifications.email}
                onChange={(e) => handleNestedChange('notifications', 'email', e.target.checked)}
                className="mb-3"
              />
              <Form.Check
                type="switch"
                id="push-notifications"
                label="Push Notifications"
                checked={formData.notifications.push}
                onChange={(e) => handleNestedChange('notifications', 'push', e.target.checked)}
                className="mb-3"
              />
            </Col>
            <Col md={6}>
              <Form.Check
                type="switch"
                id="friend-requests"
                label="Friend Request Notifications"
                checked={formData.notifications.friend_requests}
                onChange={(e) => handleNestedChange('notifications', 'friend_requests', e.target.checked)}
                className="mb-3"
              />
              <Form.Check
                type="switch"
                id="quiz-invites"
                label="Quiz Invite Notifications"
                checked={formData.notifications.quiz_invites}
                onChange={(e) => handleNestedChange('notifications', 'quiz_invites', e.target.checked)}
                className="mb-3"
              />
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Privacy Settings */}
      <Card className="mb-4">
        <Card.Header>
          <h4>🔒 Privacy Settings</h4>
        </Card.Header>
        <Card.Body>
          <Form.Check
            type="switch"
            id="profile-public"
            label="Public Profile"
            checked={formData.privacy.profile_public}
            onChange={(e) => handleNestedChange('privacy', 'profile_public', e.target.checked)}
            className="mb-3"
          />
          <Form.Text className="text-muted d-block mb-3">
            Allow others to view your profile and quiz history
          </Form.Text>

          <Form.Check
            type="switch"
            id="show-stats"
            label="Show Statistics"
            checked={formData.privacy.show_stats}
            onChange={(e) => handleNestedChange('privacy', 'show_stats', e.target.checked)}
            className="mb-3"
          />
          <Form.Text className="text-muted d-block mb-3">
            Display your quiz scores and performance stats
          </Form.Text>

          <Form.Check
            type="switch"
            id="show-friends"
            label="Show Friends List"
            checked={formData.privacy.show_friends}
            onChange={(e) => handleNestedChange('privacy', 'show_friends', e.target.checked)}
            className="mb-3"
          />
          <Form.Text className="text-muted d-block mb-3">
            Allow others to see your friends list
          </Form.Text>
        </Card.Body>
      </Card>

      {/* Account Status */}
      <Card className="mb-4">
        <Card.Header>
          <h4>📊 Account Status</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={3}>
              <div className="text-center">
                <div style={{ fontSize: '2rem', color: '#007bff' }}>👑</div>
                <strong>Admin</strong>
                <div className="text-muted small">Account Type</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <div style={{ fontSize: '2rem', color: '#28a745' }}>✅</div>
                <strong>Verified</strong>
                <div className="text-muted small">Email Status</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <div style={{ fontSize: '2rem', color: '#ffc107' }}>⭐</div>
                <strong>Level 25</strong>
                <div className="text-muted small">Current Level</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <div style={{ fontSize: '2rem', color: '#dc3545' }}>🔥</div>
                <strong>15 Day</strong>
                <div className="text-muted small">Streak</div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Save Button */}
      <div className="text-center">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSave}
          disabled={saving}
          style={{ minWidth: '200px' }}
        >
          {saving ? '💾 Saving...' : '💾 Save Changes'}
        </Button>
      </div>

      {/* Danger Zone */}
      <Card className="mt-5 border-danger">
        <Card.Header className="bg-danger text-white">
          <h5 className="mb-0">⚠️ Danger Zone</h5>
        </Card.Header>
        <Card.Body>
          <p className="text-muted">
            These actions are permanent and cannot be undone.
          </p>
          <div className="d-flex gap-2">
            <Button variant="outline-warning">
              🔄 Reset Statistics
            </Button>
            <Button variant="outline-danger">
              🗑️ Delete Account
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}