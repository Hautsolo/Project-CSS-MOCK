import React, { useState } from 'react';
import { useRouter } from 'next/router';
import {
  Navbar, Container, Nav, Button
} from 'react-bootstrap';

export default function NavBar({ user, userProfile, loading }) {
  const router = useRouter();

  const handleSignOut = () => {
    console.log('Sign out clicked');
  };

  const handleNavClick = (path) => {
    router.push(path);
  };

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
      <Container>
        <Navbar.Brand 
          onClick={() => handleNavClick('/')}
          style={{ cursor: 'pointer' }}
        >
          🧠 Quiz Hub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => handleNavClick('/')}>🏠 Home</Nav.Link>
            {user && (
              <Nav.Link onClick={() => handleNavClick('/friends')}>👥 Friends</Nav.Link>
            )}
            <Nav.Link onClick={() => handleNavClick('/leaderboards')}>🏆 Leaderboards</Nav.Link>
            {user && (
              <Nav.Link onClick={() => handleNavClick('/quiz/create')}>➕ Create Quiz</Nav.Link>
            )}
            {userProfile?.role && ['staff', 'admin', 'owner'].includes(userProfile.role) && (
              <Nav.Link onClick={() => handleNavClick('/moderation')}>🛡️ Moderation</Nav.Link>
            )}
          </Nav>
          <Nav>
            {user ? (
              <>
                <div className="text-light me-3 d-flex align-items-center gap-2">
                  {loading ? (
                    'Loading...'
                  ) : (
                    <>
                      <div className="d-flex align-items-center">
                        <span className="me-2">🇺🇸</span>
                        <span 
                          className="navbar-username"
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleNavClick(`/profile/demo-user`)}
                        >
                          Welcome, {userProfile?.name || 'Demo User'}!
                          {userProfile?.role && userProfile.role !== 'user' && (
                            <span style={{ 
                              marginLeft: '8px', 
                              fontSize: '12px',
                              background: userProfile.role === 'owner' ? '#FFD700' : userProfile.role === 'admin' ? '#FF6B6B' : '#4ECDC4',
                              padding: '2px 6px',
                              borderRadius: '8px',
                              color: 'white'
                            }}>
                              {userProfile.role === 'owner' ? '👑' : userProfile.role === 'admin' ? '🛡️' : '⭐'}
                            </span>
                          )}
                        </span>
                      </div>
                      <Button
                        variant="outline-light"
                        size="sm"
                        onClick={() => handleNavClick('/profile/settings')}
                      >
                        ⚙️
                      </Button>
                      <Button
                        variant="outline-light"
                        size="sm"
                        onClick={handleSignOut}
                      >
                        Sign Out
                      </Button>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="outline-light"
                  size="sm"
                  className="me-2"
                  onClick={() => console.log('Sign in clicked')}
                >
                  Sign In
                </Button>
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => console.log('Sign up clicked')}
                >
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}