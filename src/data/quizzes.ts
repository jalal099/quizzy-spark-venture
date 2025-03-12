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
    difficulty: 'expert',
    timeLimit: 600,
    tags: ['Formula 1', 'Racing', 'Circuits'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'This iconic circuit features a tunnel section and is considered one of the most challenging street circuits. Which track is it?',
        image: 'https://images.unsplash.com/photo-1568834471767-314f4f7b28f1?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Circuit de Monaco' },
          { id: 'b', text: 'Marina Bay Street Circuit' },
          { id: 'c', text: 'Baku City Circuit' },
          { id: 'd', text: 'Jeddah Corniche Circuit' }
        ],
        answer: 'a',
        explanation: 'The Circuit de Monaco is famous for its tunnel section after the harbor chicane. The tunnel is one of the fastest sections of the track, where cars emerge from darkness into bright sunlight at the Nouvelle Chicane.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Known as the "Temple of Speed", this circuit has the highest average speed of any F1 track. Which is it?',
        image: 'https://images.unsplash.com/photo-1504816623389-bc622fce87d4?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Silverstone' },
          { id: 'b', text: 'Spa-Francorchamps' },
          { id: 'c', text: 'Autodromo Nazionale Monza' },
          { id: 'd', text: 'Red Bull Ring' }
        ],
        answer: 'c',
        explanation: 'Monza, nicknamed the "Temple of Speed", consistently produces the highest average speeds in F1 due to its long straights and fast corners. The circuit features minimal downforce setups and maximum power requirements.'
      },
      {
        id: 'q3',
        type: 'true-false',
        text: 'The Spa-Francorchamps circuit in Belgium was originally over 14km long when it first hosted F1 races.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'The original Spa circuit was indeed 14.1km long and used public roads through the Ardennes forest. It was shortened to its current 7km layout in 1979 for safety reasons, while retaining iconic features like Eau Rouge.'
      },
      {
        id: 'q4',
        type: 'multiple-choice',
        text: 'What unique feature does the Yas Marina Circuit in Abu Dhabi have?',
        image: 'https://images.unsplash.com/photo-1670397336811-d140e89eda11?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Underground pitlane' },
          { id: 'b', text: 'Hotel straddling the track' },
          { id: 'c', text: 'Track passing under a waterfall' },
          { id: 'd', text: 'Floating grandstand' }
        ],
        answer: 'b',
        explanation: 'The Yas Marina Circuit features the iconic Yas Viceroy Hotel which straddles the track. The building\'s LED facade changes colors and creates stunning visual effects during night races.'
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        text: 'Which famous corner sequence at Suzuka Circuit forms a figure-eight layout?',
        image: 'https://images.unsplash.com/photo-1541277205782-767883f835fd?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: '130R' },
          { id: 'b', text: 'Spoon Curve' },
          { id: 'c', text: 'Degner Curve' },
          { id: 'd', text: 'S Curves' }
        ],
        answer: 'd',
        explanation: 'The S Curves (or "Esses") at Suzuka create the track\'s unique figure-eight layout, with the track passing over itself. This makes Suzuka the only F1 circuit with such a configuration.'
      }
    ]
  },
  {
    id: 'track-spotting',
    title: 'F1 Track Spotting Challenge',
    description: 'Can you identify these famous Formula 1 circuits from their distinctive features and aerial views?',
    image: 'https://images.unsplash.com/photo-1515816052701-a29e7580e544?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 450,
    tags: ['Formula 1', 'Circuits', 'Geography'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'This track section, considered one of F1\'s most challenging, features a steep uphill climb followed by a blind crest. Which circuit is it from?',
        image: 'https://images.unsplash.com/photo-1617645752028-15f5172c6819?q=80&w=2914&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Silverstone (Maggots-Becketts)' },
          { id: 'b', text: 'Spa-Francorchamps (Eau Rouge-Raidillon)' },
          { id: 'c', text: 'Suzuka (130R)' },
          { id: 'd', text: 'Interlagos (Senna S)' }
        ],
        answer: 'b',
        explanation: 'This is the famous Eau Rouge-Raidillon complex at Spa-Francorchamps. The sequence involves a 40-meter elevation change as cars climb uphill through fast, sweeping corners with compression forces up to 4G.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Famous for its banking and seaside location, which historic circuit returned to F1 in 2021 after a long absence?',
        options: [
          { id: 'a', text: 'Imola' },
          { id: 'b', text: 'Paul Ricard' },
          { id: 'c', text: 'Zandvoort' },
          { id: 'd', text: 'Portimão' }
        ],
        answer: 'c',
        explanation: 'Circuit Zandvoort in the Netherlands features unique banked corners, including the famous Tarzan corner and the newly renovated final corner with 18-degree banking, making it steeper than Indianapolis.'
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        text: 'Which circuit\'s main straight runs through what was once the Olympic Stadium?',
        options: [
          { id: 'a', text: 'Monza' },
          { id: 'b', text: 'Mexico City' },
          { id: 'c', text: 'Barcelona' },
          { id: 'd', text: 'Albert Park' }
        ],
        answer: 'b',
        explanation: 'The Autódromo Hermanos Rodríguez in Mexico City features a unique section where cars pass through the Foro Sol stadium, which was originally built for the 1968 Olympics and now serves as a baseball stadium.'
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
