import { useState } from 'react';
import { useRouter } from 'next/router';

// Mock quiz data with more variety
const mockQuizzes = [
  {
    id: '1',
    title: 'Marvel Cinematic Universe',
    description: 'Test your knowledge of the MCU with these challenging questions about superheroes, villains, and epic storylines!',
    created_by_username: 'QuizMaster',
    play_count: 1250,
    follower_count: 89,
    created_at: Date.now() - 86400000,
    image_url: null,
    difficulty: 'Medium',
    category: 'Movies'
  },
  {
    id: '2', 
    title: 'JavaScript ES6 Features',
    description: 'Modern JavaScript concepts and syntax you should know. From arrow functions to async/await!',
    created_by_username: 'CodeGuru',
    play_count: 892,
    follower_count: 156,
    created_at: Date.now() - 172800000,
    image_url: null,
    difficulty: 'Hard',
    category: 'Programming'
  },
  {
    id: '3',
    title: 'World War II History',
    description: 'Important events and figures from the Second World War. Test your historical knowledge!',
    created_by_username: 'HistoryBuff',
    play_count: 2341,
    follower_count: 203,
    created_at: Date.now() - 259200000,
    image_url: null,
    difficulty: 'Medium',
    category: 'History'
  },
  {
    id: '4',
    title: 'Pop Music 2020s',
    description: 'How well do you know the biggest hits and artists of this decade?',
    created_by_username: 'MusicLover',
    play_count: 567,
    follower_count: 78,
    created_at: Date.now() - 345600000,
    image_url: null,
    difficulty: 'Easy',
    category: 'Music'
  },
  {
    id: '5',
    title: 'Space Exploration',
    description: 'From the moon landing to Mars missions - test your space knowledge!',
    created_by_username: 'AstroNerd',
    play_count: 1456,
    follower_count: 234,
    created_at: Date.now() - 432000000,
    image_url: null,
    difficulty: 'Hard',
    category: 'Science'
  },
  {
    id: '6',
    title: 'NBA Basketball Trivia',
    description: 'Think you know basketball? Test your NBA knowledge with these questions!',
    created_by_username: 'SportsFan',
    play_count: 789,
    follower_count: 123,
    created_at: Date.now() - 518400000,
    image_url: null,
    difficulty: 'Medium',
    category: 'Sports'
  }
];

function Home({ user, loading }) {
  const router = useRouter();
  const [latestQuizzes] = useState(mockQuizzes.slice(0, 3));
  const [popularQuizzes] = useState([...mockQuizzes].sort((a, b) => b.play_count - a.play_count).slice(0, 3));
  const [followedQuizzes] = useState(mockQuizzes.slice(2, 4));

  const handleQuizClick = (quiz) => {
    router.push(`/quiz/${quiz.id}`);
  };

  if (loading) {
    return (
      <div className="homepage-loading">
        <div className="text-center mt-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading quizzes...</p>
        </div>
      </div>
    );
  }

  const QuizCard = ({ quiz }) => (
    <div className="quiz-card" onClick={() => handleQuizClick(quiz)}>
      <div className="quiz-card-image">
        <div style={{
          width: '100%',
          height: '160px',
          background: `linear-gradient(135deg, ${
            quiz.category === 'Movies' ? '#667eea, #764ba2' :
            quiz.category === 'Programming' ? '#4facfe, #00f2fe' :
            quiz.category === 'History' ? '#fa709a, #fee140' :
            quiz.category === 'Music' ? '#a8edea, #fed6e3' :
            quiz.category === 'Science' ? '#ff9a9e, #fecfef' :
            '#667eea, #764ba2'
          })`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '3rem'
        }}>
          {quiz.category === 'Movies' ? '🎬' :
           quiz.category === 'Programming' ? '💻' :
           quiz.category === 'History' ? '🏛️' :
           quiz.category === 'Music' ? '🎵' :
           quiz.category === 'Science' ? '🚀' :
           quiz.category === 'Sports' ? '🏀' : '🧠'}
        </div>
      </div>
      
      <div className="quiz-card-header">
        <h5 className="quiz-card-title">{quiz.title}</h5>
        <span className="quiz-card-fire">🔥</span>
      </div>
      
      <div className="quiz-card-description">
        {quiz.description}
      </div>
      
      <div className="quiz-card-stats">
        <div className="quiz-stat">
          <span className="quiz-stat-icon">👥</span>
          <div>
            <span className="quiz-stat-count">{quiz.play_count.toLocaleString()}</span>
            <span className="quiz-stat-label"> plays</span>
          </div>
        </div>
        <div className="quiz-stat">
          <span className="quiz-stat-icon">❤️</span>
          <div>
            <span className="quiz-stat-count">{quiz.follower_count}</span>
            <span className="quiz-stat-label"> followers</span>
          </div>
        </div>
        <div className="quiz-stat">
          <span className="quiz-stat-icon">⭐</span>
          <div>
            <span className="quiz-stat-count">{quiz.difficulty}</span>
            <span className="quiz-stat-label"> level</span>
          </div>
        </div>
      </div>
      
      <div className="quiz-card-footer">
        <div className="quiz-card-creator">
          <span className="quiz-creator-label">by</span>
          <span className="quiz-creator-name">{quiz.created_by_username}</span>
        </div>
        <div className="quiz-card-date">
          {new Date(quiz.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );

  return (
    <div className="homepage">
      <div className="homepage-header">
        <h1 className="homepage-title">🧠 Quiz Hub</h1>
        <p className="homepage-subtitle">Challenge your knowledge and compete with friends!</p>
      </div>

      <div className="homepage-sections">
        {/* Latest Quizzes Section */}
        <section className="quiz-section">
          <div className="section-header">
            <h2 className="section-title">🆕 Latest Quizzes</h2>
            <p className="section-subtitle">Fresh quizzes just added</p>
          </div>
          
          <div className="quiz-grid">
            {latestQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        </section>

        {/* Most Popular Section */}
        <section className="quiz-section">
          <div className="section-header">
            <h2 className="section-title">🔥 Most Popular</h2>
            <p className="section-subtitle">Top quizzes everyone's playing</p>
          </div>
          
          <div className="quiz-grid">
            {popularQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        </section>

        {/* Followed Quizzes Section */}
        {user && (
          <section className="quiz-section">
            <div className="section-header">
              <h2 className="section-title">👥 Followed Quizzes</h2>
              <p className="section-subtitle">Quizzes you're following</p>
            </div>
            
            <div className="quiz-grid">
              {followedQuizzes.map((quiz) => (
                <QuizCard key={quiz.id} quiz={quiz} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Home;