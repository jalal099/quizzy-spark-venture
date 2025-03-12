
import { useState } from 'react';
import { Question } from '../data/quizzes';

interface QuizQuestionProps {
  question: Question;
  onAnswer: (questionId: string, answerId: string) => void;
  showFeedback: boolean;
  userAnswer?: string;
}

const QuizQuestion = ({ question, onAnswer, showFeedback, userAnswer }: QuizQuestionProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(userAnswer || null);
  const isCorrect = selectedOption === question.answer;
  
  const handleOptionSelect = (optionId: string) => {
    if (!showFeedback && !userAnswer) {
      setSelectedOption(optionId);
      onAnswer(question.id, optionId);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 animate-scale-in shadow-sm">
      {question.image && (
        <div className="relative h-48 md:h-64 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl">
          <img
            src={question.image}
            alt={question.text}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
      )}
      
      <h3 className="text-xl font-medium mb-6">{question.text}</h3>
      
      <div className="space-y-3">
        {question.options.map((option) => {
          const isOptionSelected = selectedOption === option.id;
          const isCorrectOption = option.id === question.answer;
          
          let optionClass = 'border border-gray-200 p-4 rounded-lg flex items-center transition-all duration-200 cursor-pointer hover:bg-gray-50';
          
          if (showFeedback && isOptionSelected) {
            optionClass = isCorrectOption
              ? 'border-green-500 bg-green-50 p-4 rounded-lg flex items-center'
              : 'border-red-500 bg-red-50 p-4 rounded-lg flex items-center';
          } else if (showFeedback && isCorrectOption) {
            optionClass = 'border-green-500 bg-green-50 p-4 rounded-lg flex items-center';
          } else if (isOptionSelected) {
            optionClass = 'border-primary bg-primary/5 p-4 rounded-lg flex items-center';
          }
          
          return (
            <div
              key={option.id}
              className={optionClass}
              onClick={() => handleOptionSelect(option.id)}
            >
              <div className="flex-1">
                <p className="font-medium">{option.text}</p>
              </div>
              
              {showFeedback && isCorrectOption && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
              
              {showFeedback && isOptionSelected && !isCorrectOption && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
      
      {showFeedback && question.explanation && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-sm text-blue-800">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;
