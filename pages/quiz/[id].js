import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, Card, Button, ProgressBar, Badge, Modal } from 'react-bootstrap';

// Mock quiz data with questions
const mockQuizData = {
  '1': {
    id: '1',
    title: 'Marvel Cinematic Universe',
    description: 'Test your knowledge of the MCU with these challenging questions!',
    created_by_username: 'QuizMaster',
    questions: [
      {
        id: 1,
        text: 'Who is the first Avenger in chronological order?',
        answers: [
          { id: 'a', text: 'Iron Man', is_correct: false },
          { id: 'b', text: 'Captain America', is_correct: true },
          { id: 'c', text: 'Thor', is_correct: false },
          { id: 'd', text: 'Hulk', is_correct: false }
        ]
      },
      {
        id: 2,
        text: 'What is the name of Thor\'s hammer?',
        answers: [
          { id: 'a', text: 'Stormbreaker', is_correct: false },
          { id: 'b', text: 'Gungnir', is_correct: false },
          { id: 'c', text: 'Mjolnir', is_correct: true },
          { id: 'd', text: 'Hofund', is_correct: false }
        ]
      },
      {
        id: 3,
        text: 'Which Infinity Stone is hidden on Vormir?',
        answers: [
          { id: 'a', text: 'Power Stone', is_correct: false },
          { id: 'b', text: 'Soul Stone', is_correct: true },
          { id: 'c', text: 'Reality Stone', is_correct: false },
          { id: 'd', text: 'Time Stone', is_correct: false }
        ]
      },
      {
        id: 4,
        text: 'What is Black Widow\'s real name?',
        answers: [
          { id: 'a', text: 'Natasha Romanoff', is_correct: true },
          { id: 'b', text: 'Wanda Maximoff', is_correct: false },
          { id: 'c', text: 'Carol Danvers', is_correct: false },
          { id: 'd', text: 'Pepper Potts', is_correct: false }
        ]
      },
      {
        id: 5,
        text: 'Who said "I am inevitable"?',
        answers: [
          { id: 'a', text: 'Loki', is_correct: false },
          { id: 'b', text: 'Ultron', is_correct: false },
          { id: 'c', text: 'Thanos', is_correct: true },
          { id: 'd', text: 'Red Skull', is_correct: false }
        ]
      }
    ]
  },
  '2': {
    id: '2',
    title: 'JavaScript ES6 Features',
    description: 'Modern JavaScript concepts you should know!',
    created_by_username: 'CodeGuru',
    questions: [
      {
        id: 1,
        text: 'Which of these is NOT a JavaScript ES6 feature?',
        answers: [
          { id: 'a', text: 'Arrow Functions', is_correct: false },
          { id: 'b', text: 'Template Literals', is_correct: false },
          { id: 'c', text: 'var keyword', is_correct: true },
          { id: 'd', text: 'Destructuring', is_correct: false }
        ]
      },
      {
        id: 2,
        text: 'What does the spread operator (...) do?',
        answers: [
          { id: 'a', text: 'Creates a new array', is_correct: false },
          { id: 'b', text: 'Spreads elements of an iterable', is_correct: true },
          { id: 'c', text: 'Declares a variable', is_correct: false },
          { id: 'd', text: 'Defines a function', is_correct: false }
        ]
      }
    ]
  }
};

export default function QuizPage({ user, userProfile }) {
  const router = useRouter();
  const { id } = router.query;
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  useEffect(() => {
    if (id && mockQuizData[id]) {
      setQuiz(mockQuizData[id]);
    }
  }, [id]);

  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0 && !showResult) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && quizStarted) {
      handleNextQuestion();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, showResult]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(30);
  };

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = selectedAnswer;
    setUserAnswers(newAnswers);

    if (currentQuestion + 1 < quiz.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
    } else {
      // Quiz finished
      setShowResult(true);
      setShowResultModal(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    userAnswers.forEach((answer, index) => {
      if (answer && answer.is_correct) {
        correct++;
      }
    });
    return correct;
  };

  const getScoreMessage = (score, total) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return "🏆 Excellent! You're a quiz master!";
    if (percentage >= 60) return "👍 Good job! Keep it up!";
    if (percentage >= 40) return "📚 Not bad, but there's room for improvement!";
    return "💪 Keep practicing, you'll get better!";
  };

  if (!quiz) {
    return (
      <Container className="py-4 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading quiz...</p>
      </Container>
    );
  }

  if (!quizStarted) {
    return (
      <Container className="py-4" style={{ maxWidth: '600px' }}>
        <Card className="text-center">
          <Card.Header style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}>
            <h2>🧠 {quiz.title}</h2>
          </Card.Header>
          <Card.Body className="py-5">
            <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🎯</div>
            <h4>{quiz.description}</h4>
            <div className="my-4">
              <div className="d-flex justify-content-center gap-4 mb-3">
                <div>
                  <strong>{quiz.questions.length}</strong>
                  <div className="text-muted small">Questions</div>
                </div>
                <div>
                  <strong>30s</strong>
                  <div className="text-muted small">Per Question</div>
                </div>
                <div>
                  <strong>Multiple Choice</strong>
                  <div className="text-muted small">Format</div>
                </div>
              </div>
            </div>
            <div className="mb-4">
              <Badge bg="secondary" className="me-2">Created by {quiz.created_by_username}</Badge>
            </div>
            <Button 
              variant="success" 
              size="lg" 
              onClick={startQuiz}
              style={{ minWidth: '200px' }}
            >
              🚀 Start Quiz
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  if (showResult) {
    const score = calculateScore();
    const total = quiz.questions.length;
    
    return (
      <Container className="py-4" style={{ maxWidth: '600px' }}>
        <Card className="text-center">
          <Card.Header style={{
            background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
            color: 'white'
          }}>
            <h2>🎉 Quiz Complete!</h2>
          </Card.Header>
          <Card.Body className="py-5">
            <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>
              {score >= total * 0.8 ? '🏆' : score >= total * 0.6 ? '🥈' : score >= total * 0.4 ? '🥉' : '📚'}
            </div>
            <h3>Your Score: {score}/{total}</h3>
            <div style={{ fontSize: '2rem', margin: '1rem 0' }}>
              {Math.round((score / total) * 100)}%
            </div>
            <p className="lead">{getScoreMessage(score, total)}</p>
            
            <div className="d-flex justify-content-center gap-3 mt-4">
              <Button variant="primary" onClick={() => router.push('/')}>
                🏠 Home
              </Button>
              <Button variant="outline-primary" onClick={() => window.location.reload()}>
                🔄 Retry Quiz
              </Button>
              <Button variant="success" onClick={() => router.push('/leaderboards')}>
                🏆 Leaderboards
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  const currentQ = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <Container className="py-4" style={{ maxWidth: '700px' }}>
      {/* Progress Header */}
      <Card className="mb-3">
        <Card.Body className="py-2">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
            <div className="d-flex align-items-center gap-2">
              <span>⏱️</span>
              <Badge bg={timeLeft <= 10 ? 'danger' : 'primary'} style={{ fontSize: '1rem' }}>
                {timeLeft}s
              </Badge>
            </div>
          </div>
          <ProgressBar now={progress} variant="success" style={{ height: '8px' }} />
        </Card.Body>
      </Card>

      {/* Question Card */}
      <Card>
        <Card.Header style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white'
        }}>
          <h4 className="mb-0">❓ {currentQ.text}</h4>
        </Card.Header>
        <Card.Body className="py-4">
          <div className="d-grid gap-3">
            {currentQ.answers.map((answer) => (
              <Button
                key={answer.id}
                variant={selectedAnswer?.id === answer.id ? 'primary' : 'outline-secondary'}
                size="lg"
                onClick={() => handleAnswerSelect(answer)}
                style={{
                  textAlign: 'left',
                  padding: '1rem',
                  border: selectedAnswer?.id === answer.id ? '2px solid #007bff' : '2px solid #dee2e6'
                }}
              >
                <div className="d-flex align-items-center">
                  <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: selectedAnswer?.id === answer.id ? '#007bff' : '#f8f9fa',
                    color: selectedAnswer?.id === answer.id ? 'white' : '#6c757d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontWeight: 'bold'
                  }}>
                    {answer.id.toUpperCase()}
                  </div>
                  {answer.text}
                </div>
              </Button>
            ))}
          </div>
          
          <div className="text-center mt-4">
            <Button
              variant="success"
              size="lg"
              onClick={handleNextQuestion}
              disabled={!selectedAnswer}
              style={{ minWidth: '150px' }}
            >
              {currentQuestion + 1 === quiz.questions.length ? '🏁 Finish' : '➡️ Next'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}