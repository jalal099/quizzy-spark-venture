import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import QuizQuestion from '../components/QuizQuestion';
import quizzes, { type Quiz } from '../data/quizzes';

const Quiz = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);

  // Load quiz data
  useEffect(() => {
    const loadQuiz = () => {
      setLoading(true);
      setTimeout(() => {
        const foundQuiz = quizzes.find((q) => q.id === quizId);
        
        if (foundQuiz) {
          setQuiz(foundQuiz);
          setTimeLeft(foundQuiz.timeLimit);
          setTimerActive(true);
        } else {
          // Quiz not found, redirect to home
          navigate('/');
        }
        
        setLoading(false);
      }, 800); // Simulated loading time
    };
    
    loadQuiz();
  }, [quizId, navigate]);

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (timerActive && timeLeft !== null && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (timeLeft === 0) {
      // Time's up, submit quiz automatically
      completeQuiz();
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timerActive, timeLeft]);

  // Animate question display
  useEffect(() => {
    if (!loading && quiz) {
      setTimeout(() => {
        setShowQuestion(true);
      }, 300);
    }
  }, [loading, currentQuestionIndex, quiz]);

  // Handle user answer
  const handleAnswer = (questionId: string, answerId: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  // Move to next question
  const handleNextQuestion = () => {
    if (!quiz) return;
    
    setShowQuestion(false);
    
    setTimeout(() => {
      if (currentQuestionIndex < quiz.questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        completeQuiz();
      }
    }, 300);
  };

  // Complete the quiz and calculate score
  const completeQuiz = () => {
    setQuizCompleted(true);
    setTimerActive(false);
    
    // Calculate score and redirect to results page
    if (quiz) {
      const score = calculateScore();
      navigate(`/results/${quizId}`, { 
        state: { 
          score,
          userAnswers,
          timeLeft: timeLeft ?? 0,
          maxScore: quiz.questions.length * 10,
          quizTitle: quiz.title
        } 
      });
    }
  };

  // Calculate score
  const calculateScore = () => {
    if (!quiz) return 0;
    
    return quiz.questions.reduce((score, question) => {
      const userAnswer = userAnswers[question.id];
      if (userAnswer === question.answer) {
        return score + 10; // 10 points per correct answer
      }
      return score;
    }, 0);
  };

  // Format time
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  // Get current progress
  const getProgress = () => {
    if (!quiz) return 0;
    return ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500">Loading quiz...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  if (!quiz) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Quiz Not Found</h2>
            <p className="text-gray-500 mb-6">The quiz you're looking for doesn't exist.</p>
            <button
              onClick={() => navigate('/')}
              className="btn-quiz btn-primary"
            >
              Return to Homepage
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const hasAnswer = userAnswers[currentQuestion.id] !== undefined;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-32 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{quiz.title}</h1>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className={`quiz-tag ${
                  quiz.difficulty === 'beginner' 
                    ? 'quiz-tag-beginner'
                    : quiz.difficulty === 'intermediate'
                      ? 'quiz-tag-intermediate'
                      : 'quiz-tag-expert'
                }`}>
                  {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
                </span>
                
                <span className="text-sm text-gray-500">
                  {quiz.questions.length} questions
                </span>
              </div>
              
              {timeLeft !== null && (
                <div className={`text-sm font-medium flex items-center ${
                  timeLeft < 60 ? 'text-red-500' : 'text-gray-700'
                }`}>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 mr-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Time remaining: {formatTime(timeLeft)}
                </div>
              )}
            </div>
          </div>
          
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-primary h-2.5 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${getProgress()}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
              <span>{getProgress().toFixed(0)}% completed</span>
            </div>
          </div>
          
          <div className={`transform transition-all duration-300 ${
            showQuestion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <QuizQuestion
              question={currentQuestion}
              onAnswer={handleAnswer}
              showFeedback={hasAnswer}
              userAnswer={userAnswers[currentQuestion.id]}
            />
          </div>
          
          <div className="mt-8 flex justify-between">
            <button
              onClick={() => navigate('/')}
              className="btn-quiz btn-ghost"
            >
              Quit Quiz
            </button>
            
            <button
              onClick={handleNextQuestion}
              disabled={!hasAnswer}
              className={`btn-quiz btn-primary disabled:opacity-50 ${!hasAnswer ? 'cursor-not-allowed' : ''}`}
            >
              {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Quiz;
