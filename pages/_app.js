import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import '../styles/duolingo-theme.css';
import '../styles/homepage.css';
import '../styles/moderation.css';
import NavBar from '../components/NavBar';
import ChatWidget from '../components/ChatWidget';

// Mock user data for design purposes
const mockUser = {
  uid: 'demo-user-123',
  email: 'demo@example.com',
  displayName: 'Demo User'
};

const mockUserProfile = {
  name: 'Demo User',
  role: 'admin',
  level: 15,
  country: 'US'
};

function MyApp({ Component, pageProps }) {
  const [user, setUser] = useState(mockUser);
  const [userProfile, setUserProfile] = useState(mockUserProfile);
  const [loading, setLoading] = useState(false);

  return (
    <>
      <NavBar user={user} userProfile={userProfile} loading={loading} />
      <div className="container">
        <Component {...pageProps} user={user} userProfile={userProfile} loading={loading} />
      </div>
      
      {/* Chat Widget */}
      {user && (
        <div className="chat-widget-container">
          <ChatWidget user={user} userProfile={userProfile} />
        </div>
      )}
    </>
  );
}

export default MyApp;