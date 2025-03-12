import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import quizzes from '../data/quizzes';

interface ResultsState {
  score: number;
  maxScore: number;
  userAnswers: Record<string, string>;
  timeLeft: number;
  quizTitle: string;
}

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId: string }>();
  
  const [results, setResults] = useState<ResultsState | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);
  
  useEffect(() => {
    // If we have state from navigation, use it
    if (location.state) {
      setResults(location.state as ResultsState);
      setTimeout(() => setShowAnimation(true), 300);
    } else {
      // Otherwise, redirect to home
      navigate('/');
    }
  }, [location.state, navigate]);
  
  const shareResult = () => {
    if (!results) return;
    
    const shareText = `I scored ${results.score}/${results.maxScore} on the ${results.quizTitle} quiz!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Quiz Result',
        text: shareText,
        url: window.location.href,
      }).catch(error => console.error('Error sharing:', error));
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      alert('Result copied to clipboard!');
    }
  };
  
  const getScorePercentage = () => {
    if (!results) return 0;
    return (results.score / results.maxScore) * 100;
  };
  
  const getPerformanceText = () => {
    const percentage = getScorePercentage();
    
    if (percentage >= 90) return "Outstanding!";
    if (percentage >= 80) return "Excellent!";
    if (percentage >= 70) return "Very Good!";
    if (percentage >= 60) return "Good Job!";
    if (percentage >= 50) return "Not Bad!";
    return "Keep Practicing!";
  };
  
  const getPerformanceColor = () => {
    const percentage = getScorePercentage();
    
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 70) return "text-blue-600";
    if (percentage >= 50) return "text-yellow-600";
    return "text-red-600";
  };
  
  if (!results) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500">Loading results...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-32 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className={`glass-card rounded-xl overflow-hidden shadow-sm transition-all duration-500 transform ${
            showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="p-8 md:p-12">
              <h1 className="text-3xl font-bold mb-6 text-center">Quiz Results</h1>
              
              <div className="flex flex-col items-center justify-center mb-8">
                <div className="relative w-40 h-40 mb-6">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      className="text-gray-200"
                      strokeWidth="10"
                      stroke="currentColor"
                      fill="transparent"
                      r="40"
                      cx="50"
                      cy="50"
                    />
                    <circle
                      className="text-primary transition-all duration-1000 ease-out"
                      strokeWidth="10"
                      strokeDasharray={showAnimation ? `${getScorePercentage() * 2.51327} 251.327` : "0 251.327"}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="40"
                      cx="50"
                      cy="50"
                      style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-4xl font-bold">{results.score}</span>
                    <span className="text-sm text-gray-500">of {results.maxScore}</span>
                  </div>
                </div>
                
                <h2 className={`text-2xl font-bold mb-1 ${getPerformanceColor()}`}>
                  {getPerformanceText()}
                </h2>
                <p className="text-gray-500">
                  You got {Math.round(getScorePercentage())}% of the questions right
                </p>
              </div>
              
              <div className="space-y-6 mb-8">
                <div className="p-4 bg-white border border-gray-200 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Time Taken</h3>
                    <p className="text-sm text-gray-500">
                      {Math.floor((quizzes.find(q => q.id === quizId)?.timeLimit || 0 - results.timeLeft) / 60)}:
                      {((quizzes.find(q => q.id === quizId)?.timeLimit || 0) - results.timeLeft) % 60 < 10 
                        ? `0${((quizzes.find(q => q.id === quizId)?.timeLimit || 0) - results.timeLeft) % 60}` 
                        : ((quizzes.find(q => q.id === quizId)?.timeLimit || 0) - results.timeLeft) % 60} minutes
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                <div className="p-4 bg-white border border-gray-200 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Quiz</h3>
                    <p className="text-sm text-gray-500">{results.quizTitle}</p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 btn-quiz btn-secondary"
                >
                  Back to Home
                </button>
                
                <button
                  onClick={() => navigate(`/quiz/${quizId}`)}
                  className="flex-1 btn-quiz btn-secondary"
                >
                  Retry Quiz
                </button>
                
                <button
                  onClick={shareResult}
                  className="flex-1 btn-quiz btn-primary"
                >
                  Share Result
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Results;
