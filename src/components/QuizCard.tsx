
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { useInView } from '../utils/animations';
import { Quiz } from '../data/quizzes';

interface QuizCardProps {
  quiz: Quiz;
  index: number;
}

const QuizCard = ({ quiz, index }: QuizCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { threshold: 0.1 });
  
  const animationDelay = `${index * 0.1}s`;

  return (
    <div 
      ref={cardRef} 
      className={`opacity-0 transform translate-y-4 ${isInView ? 'animate-fade-in' : ''}`}
      style={{ animationDelay }}
    >
      <Link 
        to={`/quiz/${quiz.id}`} 
        className="block h-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
      >
        <div className="relative h-48 overflow-hidden">
          <img 
            src={quiz.image} 
            alt={quiz.title} 
            className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-3 left-3 right-3">
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
              quiz.difficulty === 'beginner' 
                ? 'bg-green-100 text-green-800'
                : quiz.difficulty === 'intermediate'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-red-100 text-red-800'
            }`}>
              {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
            </span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-medium text-lg mb-1 text-gray-900">{quiz.title}</h3>
          <p className="text-sm text-gray-500 mb-3 line-clamp-2">{quiz.description}</p>
          
          <div className="flex flex-wrap gap-1 mt-2">
            {quiz.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="inline-block bg-gray-100 rounded-full px-2 py-0.5 text-xs text-gray-800">
                {tag}
              </span>
            ))}
            {quiz.tags.length > 3 && (
              <span className="inline-block bg-gray-100 rounded-full px-2 py-0.5 text-xs text-gray-800">
                +{quiz.tags.length - 3}
              </span>
            )}
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center text-xs text-gray-500">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 mr-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {Math.floor(quiz.timeLimit / 60)}:{quiz.timeLimit % 60 < 10 ? `0${quiz.timeLimit % 60}` : quiz.timeLimit % 60} min
            </div>
            
            <div className="flex items-center text-xs text-gray-500">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 mr-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {quiz.questions.length} questions
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default QuizCard;
