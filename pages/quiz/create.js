import { useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Card, Form, Button, Row, Col, Alert, Badge } from 'react-bootstrap';

export default function CreateQuizPage({ user, userProfile }) {
  const router = useRouter();
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'Medium',
    questions: [
      {
        text: '',
        answers: [
          { text: '', is_correct: false },
          { text: '', is_correct: false },
          { text: '', is_correct: false },
          { text: '', is_correct: false }
        ]
      }
    ]
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const categories = [
    'Movies & TV', 'Music', 'Sports', 'Science', 'History', 
    'Geography', 'Technology', 'Gaming', 'Literature', 'Art'
  ];

  const addQuestion = () => {
    setQuizData({
      ...quizData,
      questions: [
        ...quizData.questions,
        {
          text: '',
          answers: [
            { text: '', is_correct: false },
            { text: '', is_correct: false },
            { text: '', is_correct: false },
            { text: '', is_correct: false }
          ]
        }
      ]
    });
  };

  const removeQuestion = (index) => {
    if (quizData.questions.length > 1) {
      const newQuestions = quizData.questions.filter((_, i) => i !== index);
      setQuizData({ ...quizData, questions: newQuestions });
    }
  };

  const updateQuestion = (questionIndex, field, value) => {
    const newQuestions = [...quizData.questions];
    newQuestions[questionIndex][field] = value;
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const updateAnswer = (questionIndex, answerIndex, field, value) => {
    const newQuestions = [...quizData.questions];
    newQuestions[questionIndex].answers[answerIndex][field] = value;
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const setCorrectAnswer = (questionIndex, answerIndex) => {
    const newQuestions = [...quizData.questions];
    newQuestions[questionIndex].answers.forEach((answer, index) => {
      answer.is_correct = index === answerIndex;
    });
    setQuizData({ ...quizData, questions: newQuestions });
  };

  const validateQuiz = () => {
    if (!quizData.title.trim()) return 'Quiz title is required';
    if (!quizData.description.trim()) return 'Quiz description is required';
    if (!quizData.category) return 'Please select a category';
    
    for (let i = 0; i < quizData.questions.length; i++) {
      const question = quizData.questions[i];
      if (!question.text.trim()) return `Question ${i + 1} text is required`;
      
      const filledAnswers = question.answers.filter(a => a.text.trim());
      if (filledAnswers.length < 2) return `Question ${i + 1} needs at least 2 answers`;
      
      const correctAnswers = question.answers.filter(a => a.is_correct && a.text.trim());
      if (correctAnswers.length !== 1) return `Question ${i + 1} must have exactly one correct answer`;
    }
    
    return null;
  };

  const handleSave = async () => {
    const validationError = validateQuiz();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError('');

    try {
      // Mock save operation
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSuccess('Quiz created successfully!');
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (err) {
      setError('Failed to create quiz. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📝 Create New Quiz</h2>
        <Button variant="outline-secondary" onClick={() => router.push('/')}>
          ← Back to Home
        </Button>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Card className="mb-4">
        <Card.Header>
          <h4>🎯 Quiz Details</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Quiz Title</strong></Form.Label>
                <Form.Control
                  type="text"
                  placeholder="e.g., Marvel Cinematic Universe Quiz"
                  value={quizData.title}
                  onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Difficulty</strong></Form.Label>
                <Form.Select
                  value={quizData.difficulty}
                  onChange={(e) => setQuizData({ ...quizData, difficulty: e.target.value })}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Description</strong></Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Describe what your quiz is about..."
                  value={quizData.description}
                  onChange={(e) => setQuizData({ ...quizData, description: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><strong>Category</strong></Form.Label>
                <Form.Select
                  value={quizData.category}
                  onChange={(e) => setQuizData({ ...quizData, category: e.target.value })}
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Questions */}
      <Card className="mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h4>❓ Questions ({quizData.questions.length})</h4>
          <Button variant="success" onClick={addQuestion}>
            ➕ Add Question
          </Button>
        </Card.Header>
        <Card.Body>
          {quizData.questions.map((question, qIndex) => (
            <Card key={qIndex} className="mb-4 border-light">
              <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                <strong>Question {qIndex + 1}</strong>
                {quizData.questions.length > 1 && (
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => removeQuestion(qIndex)}
                  >
                    🗑️ Remove
                  </Button>
                )}
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3">
                  <Form.Label>Question Text</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your question..."
                    value={question.text}
                    onChange={(e) => updateQuestion(qIndex, 'text', e.target.value)}
                  />
                </Form.Group>

                <Form.Label>Answers (click to mark as correct)</Form.Label>
                <Row>
                  {question.answers.map((answer, aIndex) => (
                    <Col md={6} key={aIndex} className="mb-2">
                      <div className="d-flex align-items-center">
                        <Button
                          variant={answer.is_correct ? 'success' : 'outline-secondary'}
                          size="sm"
                          className="me-2"
                          onClick={() => setCorrectAnswer(qIndex, aIndex)}
                          style={{ minWidth: '40px' }}
                        >
                          {answer.is_correct ? '✓' : String.fromCharCode(65 + aIndex)}
                        </Button>
                        <Form.Control
                          type="text"
                          placeholder={`Answer ${String.fromCharCode(65 + aIndex)}`}
                          value={answer.text}
                          onChange={(e) => updateAnswer(qIndex, aIndex, 'text', e.target.value)}
                          className={answer.is_correct ? 'border-success' : ''}
                        />
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          ))}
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
          {saving ? '💾 Creating Quiz...' : '🚀 Create Quiz'}
        </Button>
      </div>
    </Container>
  );
}