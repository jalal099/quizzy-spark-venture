
export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false';
  text: string;
  image?: string;
  options: Option[];
  answer: string;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  timeLimit: number; // in seconds
  tags: string[];
  questions: Question[];
}

const quizzes: Quiz[] = [
  {
    id: 'f1-2025',
    title: '2025 F1 Circuits Quiz',
    description: 'Test your knowledge about the upcoming 2025 Formula 1 circuits and their characteristics.',
    image: 'https://images.unsplash.com/photo-1567502669551-8d73f50a874f?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'intermediate',
    timeLimit: 300,
    tags: ['Formula 1', 'Racing', 'Sports'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which circuit hosts the Monaco Grand Prix?',
        image: 'https://images.unsplash.com/photo-1568834471767-314f4f7b28f1?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Circuit de Monaco' },
          { id: 'b', text: 'Silverstone' },
          { id: 'c', text: 'Yas Marina Circuit' },
          { id: 'd', text: 'Red Bull Ring' }
        ],
        answer: 'a',
        explanation: 'The Circuit de Monaco is a street circuit laid out on the city streets of Monte Carlo and La Condamine around the harbor of the principality of Monaco.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which of these tracks is known for its high-speed nature and long straights?',
        options: [
          { id: 'a', text: 'Monaco' },
          { id: 'b', text: 'Singapore' },
          { id: 'c', text: 'Monza' },
          { id: 'd', text: 'Hungary' }
        ],
        answer: 'c',
        explanation: 'Monza, often called the "Temple of Speed," is known for its long straights and high-speed nature, requiring minimum downforce and maximum power.'
      },
      {
        id: 'q3',
        type: 'true-false',
        text: 'The Brazilian Grand Prix is held at Interlagos Circuit.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'The Brazilian Grand Prix is indeed held at the Interlagos Circuit, officially named Autódromo José Carlos Pace.'
      },
      {
        id: 'q4',
        type: 'multiple-choice',
        text: 'Which F1 circuit is located in the Netherlands?',
        options: [
          { id: 'a', text: 'Spa-Francorchamps' },
          { id: 'b', text: 'Circuit Zandvoort' },
          { id: 'c', text: 'Nürburgring' },
          { id: 'd', text: 'Hockenheimring' }
        ],
        answer: 'b',
        explanation: 'Circuit Zandvoort is located in the Netherlands and returned to the F1 calendar in 2021 after a long absence.'
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        text: 'Which circuit features the famous "Eau Rouge" corner?',
        image: 'https://images.unsplash.com/photo-1617645752028-15f5172c6819?q=80&w=2914&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Silverstone' },
          { id: 'b', text: 'Spa-Francorchamps' },
          { id: 'c', text: 'Suzuka' },
          { id: 'd', text: 'Monaco' }
        ],
        answer: 'b',
        explanation: 'Eau Rouge is a famous uphill, fast, sweeping corner at the Circuit de Spa-Francorchamps in Belgium.'
      }
    ]
  },
  {
    id: 'history-world-war',
    title: 'World War II History',
    description: 'Explore the major events, figures, and impacts of the Second World War.',
    image: 'https://images.unsplash.com/photo-1597074866212-b4b8383e8cfa?q=80&w=2940&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 450,
    tags: ['History', 'War', 'Politics'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'When did World War II begin?',
        options: [
          { id: 'a', text: 'September 1, 1939' },
          { id: 'b', text: 'June 28, 1914' },
          { id: 'c', text: 'December 7, 1941' },
          { id: 'd', text: 'August 6, 1945' }
        ],
        answer: 'a',
        explanation: 'World War II began on September 1, 1939, when Nazi Germany invaded Poland, leading Britain and France to declare war on Germany two days later.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which battle is considered the turning point of World War II in the Pacific?',
        options: [
          { id: 'a', text: 'Battle of Midway' },
          { id: 'b', text: 'Battle of the Bulge' },
          { id: 'c', text: 'Battle of Britain' },
          { id: 'd', text: 'Battle of Stalingrad' }
        ],
        answer: 'a',
        explanation: 'The Battle of Midway in June 1942 is widely regarded as the turning point in the Pacific War, as it halted Japanese expansion and shifted the momentum in favor of the United States.'
      },
      {
        id: 'q3',
        type: 'true-false',
        text: 'The United States entered World War II after the bombing of Pearl Harbor.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'The United States declared war on Japan the day after the Pearl Harbor attack on December 7, 1941, officially entering World War II.'
      }
    ]
  },
  {
    id: 'technology-basics',
    title: 'Technology Fundamentals',
    description: 'Test your knowledge about basic technology concepts and innovations.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2940&auto=format&fit=crop',
    difficulty: 'beginner',
    timeLimit: 180,
    tags: ['Technology', 'Computers', 'Innovation'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'What does CPU stand for?',
        options: [
          { id: 'a', text: 'Central Processing Unit' },
          { id: 'b', text: 'Computer Processing Unit' },
          { id: 'c', text: 'Central Program Utility' },
          { id: 'd', text: 'Computer Program Utility' }
        ],
        answer: 'a',
        explanation: 'CPU stands for Central Processing Unit, which is the primary component of a computer that performs most of the processing and calculations.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which of these is not a programming language?',
        options: [
          { id: 'a', text: 'Python' },
          { id: 'b', text: 'Java' },
          { id: 'c', text: 'Microsoft' },
          { id: 'd', text: 'C++' }
        ],
        answer: 'c',
        explanation: 'Microsoft is a technology company, not a programming language. Python, Java, and C++ are all programming languages.'
      }
    ]
  }
];

export default quizzes;
